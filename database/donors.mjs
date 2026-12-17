import { randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { registration } from "./payments.mjs";
import { passwordStore } from "./donor-passwords.mjs";

const minute = 60_000;
const token = () => randomBytes(32).toString("hex");
const cookieName = "sevakund_donor";
const sessionAge = 7 * 24 * 60 * 60;
async function sendCode(email, code) {
  if (!process.env.RESEND_API_KEY || !process.env.RECEIPT_FROM) throw new Error("No sender");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RECEIPT_FROM,
      to: [email],
      subject: "Set your Sevakund donor password",
      text:
        "Your code to set or reset your Sevakund password is " +
        code +
        ". It expires in 10 minutes. Do not share it. If you did not request this, ignore this message.",
    }),
  });
  if (!r.ok) throw new Error("Email not accepted");
}
export function donorAuth(pool, json, readJson, send = sendCode, passwords = passwordStore()) {
  let working = 0;
  const challenges = new Map(),
    sessions = new Map(),
    limits = new Map();
  const cookie = (req) =>
    req.headers.cookie?.match(/(?:^|;\s*)sevakund_donor=([a-f0-9]{64})(?:;|$)/)?.[1];
  function current(req) {
    const session = sessions.get(cookie(req));
    return session?.expires > Date.now() ? session : null;
  }
  async function account(req, owner) {
    const donor = current(req);
    if (donor || !owner || owner.donorSignedOut) return donor;
    const [[row]] = await pool.execute("SELECT id,name,email FROM donation_donors WHERE email=?", [
      owner.email,
    ]);
    return row ?? { verifiedOwner: true, email: owner.email, name: "" };
  }
  async function route(req, res, action, owner) {
    const now = Date.now();
    const fail = (status, error) => json(res, status, { error });
    const session = current(req);
    if (action === "dashboard" && req.method === "GET") {
      const profile = await account(req, owner);
      if (profile?.verifiedOwner)
        return json(res, 200, {
          account: { name: "", email: profile.email },
          payments: [],
          subscriptions: [],
        });
      if (!profile?.id)
        return json(res, 200, {
          account: null,
          register: Boolean(session),
          email: session?.email,
          emailReady:
            send !== sendCode || Boolean(process.env.RESEND_API_KEY && process.env.RECEIPT_FROM),
        });
      const [payments] = await pool.execute(
        `SELECT p.gateway_payment_id AS reference,p.amount_paise AS amount,
        p.status,DATE_FORMAT(p.gateway_occurred_at,'%Y-%m-%dT%H:%i:%sZ') AS paidAt,
        p.subscription_id IS NOT NULL AS monthly,r.receipt_number AS receipt
        FROM donation_payments p LEFT JOIN donation_receipts r ON r.payment_id=p.id
        WHERE p.donor_id=? AND p.verified_at IS NOT NULL ORDER BY p.gateway_occurred_at DESC,p.id DESC`,
        [profile.id],
      );
      const [subscriptions] = await pool.execute(
        `SELECT gateway_subscription_id AS reference,status,amount_paise AS amount,
        DATE_FORMAT(next_billing_at,'%Y-%m-%dT%H:%i:%sZ') AS nextDate FROM donation_subscriptions
        WHERE donor_id=? ORDER BY id DESC`,
        [profile.id],
      );
      return json(res, 200, {
        account: { name: profile.name, email: profile.email },
        payments,
        subscriptions,
      });
    }
    if (req.method !== "POST" || req.headers["sec-fetch-site"] === "cross-site")
      return fail(403, "Request denied.");
    const input = await readJson(req);
    const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host);
    const setCookie = (key, age) => ({
      "Set-Cookie":
        cookieName +
        "=" +
        key +
        "; Path=/sevakund-api; HttpOnly; SameSite=Lax; Max-Age=" +
        age +
        (local && process.env.NODE_ENV !== "production" ? "" : "; Secure"),
    });
    if (action === "logout") {
      if (owner) owner.donorSignedOut = true;
      sessions.delete(cookie(req));
      return json(res, 200, {}, setCookie("", 0));
    }
    function login(account) {
      sessions.delete(cookie(req));
      const key = token(),
        age = account.id ? sessionAge : 600;
      sessions.set(key, { ...account, expires: now + age * 1000 });
      return json(res, 200, {}, setCookie(key, age));
    }
    const password = input?.password;
    const validPassword =
      typeof password === "string" && password.length >= 12 && password.length <= 200;
    if (action === "login") {
      const email = String(input?.email ?? "")
        .trim()
        .toLowerCase();
      const denied = () =>
        fail(
          401,
          "Email or password incorrect. If you previously signed in by email code, set a password first.",
        );
      if (!email || email.length > 254 || !validPassword) return denied();
      for (const [key, limit] of limits) if (limit.expires <= now) limits.delete(key);
      const key = "login:" + email;
      const limit = limits.get(key) ?? { count: 0, expires: now + 10 * minute };
      if (limit.count >= 8 || working >= 3) return fail(429, "Please try again later.");
      limits.set(key, { ...limit, count: limit.count + 1 });
      working++;
      try {
        const [[row]] = await pool.execute(
          "SELECT id,name,email FROM donation_donors WHERE email=?",
          [email],
        );
        if (!(await passwords.check(row, password))) return denied();
        limits.delete(key);
        return login(row);
      } finally {
        working--;
      }
    }
    async function setPassword(row) {
      await passwords.save(row, password);
      for (const [key, active] of sessions) if (active.email === row.email) sessions.delete(key);
      limits.delete("login:" + row.email.toLowerCase());
      return login(row);
    }
    if (action === "register") {
      if (!session || session.id) return fail(401, "Verify your email again.");
      if (!validPassword) return fail(400, "Use 12 to 200 characters for your password.");
      const donor = registration({
        email: session.email,
        name: input?.name,
        mode: "monthly",
        consent: true,
      });
      if (!donor) return fail(400, "Enter your full name in English or Marathi.");
      await pool.execute(
        "INSERT INTO donation_donors (name,email) VALUES (?,?) ON DUPLICATE KEY UPDATE id=id",
        [donor.name, session.email],
      );
      const [[row]] = await pool.execute(
        "SELECT id,name,email FROM donation_donors WHERE email=?",
        [session.email],
      );
      return setPassword(row);
    }
    if (action === "request") {
      for (const map of [sessions, limits, challenges])
        for (const [key, value] of map) if (value.expires <= now) map.delete(key);
      const email = registration({
        name: "OK",
        email: input?.email,
        mode: "monthly",
        consent: true,
      })?.email;
      if (!email) return fail(400, "Enter a valid email address.");
      const limit = limits.get(email) ?? { expires: now + 30 * minute, count: 0 };
      if (limit.next > now || limit.count >= 5 || challenges.size >= 300)
        return fail(429, "Please wait before requesting another code.");
      limits.set(email, { ...limit, next: now + minute, count: limit.count + 1 });
      const key = token(),
        code = String(randomInt(100000, 1000000));
      try {
        await send(email, code);
      } catch {
        return fail(
          503,
          "Email sign-in is unavailable. Please try later or use the bank details below.",
        );
      }
      for (const [k, c] of challenges) if (c.email === email) challenges.delete(k);
      challenges.set(key, { email, code, attempts: 0, expires: now + 10 * minute });
      return json(res, 200, { challenge: key });
    }
    if (action === "verify") {
      if (!validPassword) return fail(400, "Use 12 to 200 characters for your password.");
      const c = challenges.get(input?.challenge);
      if (
        !c ||
        c.expires <= now ||
        ++c.attempts > 5 ||
        typeof input.code !== "string" ||
        !/^\d{6}$/.test(input.code) ||
        !timingSafeEqual(Buffer.from(c.code), Buffer.from(input.code))
      )
        return fail(400, "Code invalid or expired. Check your email or request a new code.");
      challenges.delete(input.challenge);
      const [[row]] = await pool.execute(
        "SELECT id,name,email FROM donation_donors WHERE email=?",
        [c.email],
      );
      return row ? setPassword(row) : login({ email: c.email });
    }
    return fail(404, "Unknown request.");
  }
  return { route, account };
}
