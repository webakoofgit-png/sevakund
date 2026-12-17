import { createHmac, timingSafeEqual, randomUUID } from "node:crypto";
import { receiptPdf, emailReceipt } from "./receipt.mjs";

const monthlyAmount = 9900;
const validId = /^(order|sub)_[a-zA-Z0-9]+$/;
export const sign = (secret, data) => createHmac("sha256", secret).update(data).digest("hex");
export function matches(secret, data, signature) {
  return (
    typeof signature === "string" &&
    /^[a-f0-9]{64}$/.test(signature) &&
    timingSafeEqual(Buffer.from(sign(secret, data)), Buffer.from(signature))
  );
}
export function registration(input) {
  const name = String(input?.name ?? "")
    .trim()
    .replace(/ +/g, " ");
  const email = String(input?.email ?? "")
    .trim()
    .toLowerCase();
  const monthly = input?.mode === "monthly";
  if (
    !/^[A-Za-z\u0900-\u097f][A-Za-z\u0900-\u097f\u200c\u200d .'-]{1,119}$/u.test(name) ||
    !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
    email.length > 254 ||
    (!monthly && input?.mode !== "once") ||
    input?.consent !== true
  )
    return null;
  const amount = monthly ? monthlyAmount : input.rupees * 100;
  if (!monthly && (!Number.isSafeInteger(input.rupees) || amount < 100 || amount > 10000000))
    return null;
  return { name, email, amount, monthly };
}

async function gateway(env, path, body) {
  const auth = Buffer.from(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET).toString("base64");
  const response = await fetch("https://api.razorpay.com/v1/" + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Basic " + auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Gateway unavailable");
  return response.json();
}

async function createCheckout(env, donor) {
  const { name, email, amount, monthly } = donor;
  const notes = { site: "sevakund-v1", name, email };
  if (monthly) {
    const plan = await gateway(env, "plans/" + env.RAZORPAY_PLAN_ID);
    if (
      plan.period !== "monthly" ||
      plan.interval !== 1 ||
      plan.item?.amount !== monthlyAmount ||
      plan.item.currency !== "INR"
    )
      throw new Error("Incorrect membership plan");
  }
  const item = monthly
    ? await gateway(env, "subscriptions", {
        plan_id: env.RAZORPAY_PLAN_ID,
        total_count: Number(env.RAZORPAY_CYCLES),
        quantity: 1,
        customer_notify: 1,
        notes,
      })
    : await gateway(env, "orders", { amount, currency: "INR", receipt: randomUUID(), notes });
  if (!validId.test(item.id)) throw new Error("Missing checkout");
  return {
    id: item.id,
    key: env.RAZORPAY_KEY_ID,
    amount,
    proof: sign(env.RAZORPAY_KEY_SECRET, "checkout:" + item.id),
  };
}

export async function recordPayment(pool, d, subscription) {
  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    const [donor] = await db.execute(
      "INSERT INTO donation_donors(name,email) VALUES (?,?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)",
      [d.name, d.email],
    );
    let subId = null;
    if (subscription) {
      const [sub] = await db.execute(
        `INSERT INTO donation_subscriptions
        (donor_id,gateway_subscription_id,amount_paise,status,next_billing_at)
        VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id),status=?,next_billing_at=?`,
        [
          donor.insertId,
          subscription.id,
          monthlyAmount,
          ...subscriptionFields(subscription),
          ...subscriptionFields(subscription),
        ],
      );
      subId = sub.insertId;
    }
    const [payment] = await db.execute(
      `INSERT INTO donation_payments
      (donor_id,subscription_id,gateway_payment_id,amount_paise,status,gateway_occurred_at,verified_at)
      VALUES (?,?,?,?,'captured',?,CURRENT_TIMESTAMP(3)) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)`,
      [donor.insertId, subId, d.id, d.amount, utc(d.created_at)],
    );
    await db.commit();
    return payment.insertId;
  } catch (e) {
    await db.rollback();
    throw e;
  } finally {
    db.release();
  }
}
const utc = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 23).replace("T", " ");
const subscriptionFields = (s) => [s.status, s.charge_at ? utc(s.charge_at) : null];

// Serialize callback and webhook delivery. An unissued receipt remains retryable.
async function deliver(pool, env, paymentId, d, pdf) {
  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    await db.execute("SELECT id FROM donation_payments WHERE id=? FOR UPDATE", [paymentId]);
    const [rows] = await db.execute("SELECT payment_id FROM donation_receipts WHERE payment_id=?", [
      paymentId,
    ]);
    if (!rows.length) {
      await emailReceipt(env, d, pdf);
      await db.execute("INSERT INTO donation_receipts(payment_id,receipt_number) VALUES (?,?)", [
        paymentId,
        "SK-" + d.id,
      ]);
    }
    await db.commit();
  } catch (e) {
    await db.rollback();
    throw e;
  } finally {
    db.release();
  }
}

export function paymentRoutes(pool, json, env = process.env) {
  const ready = Boolean(
    /^rzp_(test|live)_\w+$/.test(env.RAZORPAY_KEY_ID) &&
    env.RAZORPAY_KEY_SECRET &&
    env.RAZORPAY_WEBHOOK_SECRET &&
    env.RESEND_API_KEY &&
    env.RECEIPT_FROM,
  );
  const cycles =
    ready && /^plan_\w+$/.test(env.RAZORPAY_PLAN_ID) && /^[1-9]\d{0,2}$/.test(env.RAZORPAY_CYCLES)
      ? Number(env.RAZORPAY_CYCLES)
      : 0;
  let limit = 0,
    reset = 0;
  return async function handle(req, res, action, account) {
    const reply = (status, error) => json(res, status, { error });
    const invalid = () => reply(400, "Invalid payment request.");
    const pending = () =>
      reply(
        409,
        "Payment not confirmed yet. Please check your email before trying another payment.",
      );
    if (action === "config" && req.method === "GET")
      return json(res, 200, { ready, cycles, test: env.RAZORPAY_KEY_ID?.startsWith("rzp_test_") });
    if (!ready) return reply(503, "Online donations are not configured.");
    if (req.method !== "POST" || !req.headers["content-type"]?.startsWith("application/json"))
      return invalid();
    const webhook = action === "webhook";
    const secret = env.RAZORPAY_KEY_SECRET;
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > (webhook ? 262144 : 4096)) return invalid();
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks);
    if (webhook && !matches(env.RAZORPAY_WEBHOOK_SECRET, raw, req.headers["x-razorpay-signature"]))
      return invalid();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return invalid();
    }
    if (!data) return invalid();
    try {
      if (action === "checkout") {
        if (
          (!account?.id && !account?.verifiedOwner) ||
          account.email !== data.email?.trim?.().toLowerCase()
        )
          return reply(401, "Please sign in again before donating.");
        const donor = registration({
          ...data,
          name: account.verifiedOwner ? data.name : account.name,
          email: account.email,
        });
        if (!donor || (donor.monthly && !cycles)) return invalid();
        if (reset < Date.now()) {
          reset = Date.now() + 60000;
          limit = 0;
        }
        if (++limit > 60) return reply(429, "Please try again in a minute.");
        return json(res, 200, await createCheckout(env, donor));
      }
      const ack = () => json(res, 200, { received: true });
      let { id, payment, signature, proof } = data;
      if (webhook) {
        const sub = data.payload?.subscription?.entity;
        const p = data.payload?.payment?.entity;
        if (data.event?.startsWith("subscription.") && /^sub_[a-zA-Z0-9]+$/.test(sub?.id)) {
          id = sub.id;
          if (data.event !== "subscription.charged") {
            const current = await gateway(env, "subscriptions/" + id);
            await pool.execute(
              "UPDATE donation_subscriptions SET status=?,next_billing_at=? WHERE gateway_subscription_id=?",
              [...subscriptionFields(current), id],
            );
            return ack();
          }
        } else if (data.event === "payment.captured" && p?.order_id && !p.invoice_id)
          id = p.order_id;
        else return ack();
        payment = p?.id;
      } else if (
        action !== "verify" ||
        !matches(secret, "checkout:" + id, proof) ||
        !matches(
          secret,
          String(id).startsWith("sub_") ? payment + "|" + id : id + "|" + payment,
          signature,
        )
      )
        return invalid();
      if (
        typeof id !== "string" ||
        typeof payment !== "string" ||
        !validId.test(id) ||
        !/^pay_[a-zA-Z0-9]+$/.test(payment)
      )
        return invalid();
      const monthly = id.startsWith("sub_");
      const item = await gateway(env, (monthly ? "subscriptions/" : "orders/") + id);
      if (item.id !== id || item.notes?.site !== "sevakund-v1") return webhook ? ack() : invalid();
      const donor = registration({
        name: item.notes.name,
        email: item.notes.email,
        mode: monthly ? "monthly" : "once",
        rupees: item.amount / 100,
        consent: true,
      });
      if (!donor || (monthly && item.plan_id !== env.RAZORPAY_PLAN_ID)) return invalid();
      const p = await gateway(env, "payments/" + payment);
      if (
        p.id !== payment ||
        (!monthly && p.order_id !== id) ||
        p.currency !== "INR" ||
        p.amount !== donor.amount ||
        p.status !== "captured" ||
        !p.captured ||
        p.amount_refunded
      )
        return pending();
      const d = { ...donor, id: payment, created_at: p.created_at };
      const paymentId = await recordPayment(pool, d, monthly ? item : null);
      const pdf = await receiptPdf(d, env.RAZORPAY_KEY_ID.startsWith("rzp_test_"));
      // Webhooks retry independently when email delivery is temporarily unavailable.
      if (webhook) {
        await deliver(pool, env, paymentId, d, pdf);
        return ack();
      }
      res.writeHead(200, {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=SK-" + payment + ".pdf",
        "Cache-Control": "no-store",
      });
      res.end(pdf);
      deliver(pool, env, paymentId, d, pdf).catch(() =>
        console.error("Receipt delivery pending", payment),
      );
    } catch {
      return reply(
        503,
        action === "checkout"
          ? "Could not start checkout. Please try later."
          : "Confirmation pending. Check your email before paying again.",
      );
    }
  };
}
