import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { randomBytes } from "node:crypto";
import { paymentRoutes, registration, sign } from "./payments.mjs";
const env = {
  RAZORPAY_KEY_ID: "rzp_test_example",
  RAZORPAY_KEY_SECRET: randomBytes(32),
  RAZORPAY_WEBHOOK_SECRET: randomBytes(32),
  RAZORPAY_PLAN_ID: "plan_Test",
  RAZORPAY_CYCLES: "12",
  RESEND_API_KEY: "mock",
  RECEIPT_FROM: "test@example.com",
};
const donor = { name: "अमोल पाटील", email: "donor@example.com", mode: "monthly", consent: true };
test("registration requires valid contact and explicit consent, and pins monthly price", () => {
  assert.equal(registration({ ...donor, rupees: 1 }).amount, 9900);
  for (const invalid of [
    { email: "bad" },
    { name: "" },
    { consent: false },
    { mode: "once", rupees: -1 },
  ])
    assert.equal(registration({ ...donor, ...invalid }), null);
});
function fixture(t) {
  const state = { mails: [], issued: false, writes: 0, amount: 9900, fail: false };
  const db = {
    beginTransaction: async () => {},
    commit: async () => {},
    rollback: async () => {},
    release() {},
    async execute(sql) {
      if (sql.startsWith("SELECT payment_id")) return [state.issued ? [{}] : []];
      if (sql.startsWith("INSERT INTO donation_receipts")) state.issued = true;
      if (sql.startsWith("INSERT")) state.writes++;
      return [{ insertId: 1 }];
    },
  };
  t.mock.method(globalThis, "fetch", async (url, options) => {
    if (url.endsWith("/emails")) {
      if (state.fail) return new Response("", { status: 503 });
      state.mails.push(JSON.parse(options.body));
      return Response.json({ id: "sent" });
    }
    if (url.includes("/plans/"))
      return Response.json({
        period: "monthly",
        interval: 1,
        item: { amount: state.amount, currency: "INR" },
      });
    if (url.includes("/payments/"))
      return Response.json({
        id: "pay_Test",
        order_id: "order_Test",
        status: "captured",
        captured: true,
        amount: state.amount,
        currency: "INR",
        created_at: 1760000000,
      });
    if (options.body)
      state.order = {
        ...JSON.parse(options.body),
        id: url.endsWith("/orders") ? "order_Test" : "sub_Test",
        status: "active",
      };
    return Response.json(state.order);
  });
  const handle = paymentRoutes(
    { getConnection: async () => db },
    (res, status, data) => Object.assign(res, { status, data }),
    env,
  );
  state.call = async (action, body, bad = false) => {
    const raw = Buffer.from(JSON.stringify(body));
    const req = Readable.from([raw]);
    req.method = "POST";
    req.headers = {
      "content-type": "application/json",
      "x-razorpay-signature": bad ? "bad" : sign(env.RAZORPAY_WEBHOOK_SECRET, raw),
    };
    const res = {
      writeHead(status) {
        this.status = status;
      },
      end(data) {
        this.data = data;
      },
    };
    await handle(req, res, action, { id: 1, ...donor });
    return res;
  };
  return state;
}
const event = {
  event: "subscription.charged",
  payload: {
    subscription: { entity: { id: "sub_Test" } },
    payment: { entity: { id: "pay_Test" } },
  },
};
test("signed recurring charge retries email, ignores duplicates and rejects invalid events", async (t) => {
  const f = fixture(t);
  f.amount = 100;
  assert.equal((await f.call("checkout", donor)).status, 503);
  f.amount = 9900;
  assert.equal((await f.call("checkout", donor)).status, 200);
  assert.equal((await f.call("webhook", event, true)).status, 400);
  f.amount = 1;
  assert.equal((await f.call("webhook", event)).status, 409);
  assert.equal(f.writes, 0);
  f.amount = 9900;
  f.fail = true;
  assert.equal((await f.call("webhook", event)).status, 503);
  assert.equal(f.issued, false);
  f.fail = false;
  for (let i = 0; i < 2; i++) assert.equal((await f.call("webhook", event)).status, 200);
  assert.equal(f.mails.length, 1);
  assert.equal(f.mails[0].to[0], donor.email);
  assert.equal(
    Buffer.from(f.mails[0].attachments[0].content, "base64").subarray(0, 4).toString(),
    "%PDF",
  );
});
for (const mode of ["once", "monthly"])
  test(mode + " checkout requires signed confirmation for PDF", async (t) => {
    const f = fixture(t);
    const {
      data: { id, proof },
    } = await f.call("checkout", { ...donor, mode, rupees: 99 });
    const data = { id, proof, payment: "pay_Test" };
    assert.equal((await f.call("verify", data)).status, 400);
    const signature = sign(
      env.RAZORPAY_KEY_SECRET,
      mode === "once" ? id + "|pay_Test" : "pay_Test|" + id,
    );
    const res = await f.call("verify", { ...data, signature });
    assert.equal(res.status, 200);
    assert.equal(res.data.subarray(0, 4).toString(), "%PDF");
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(f.mails.length, 1);
  });
