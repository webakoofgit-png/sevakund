import test from "node:test";
import assert from "node:assert/strict";
import { donorAuth } from "./donors.mjs";
import { passwordStore } from "./donor-passwords.mjs";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
const password = randomBytes(24).toString("hex");

function fixture(existing) {
  const email = "test@example.org";
  let row = existing ? { id: 9, name: "Test Donor", email } : undefined;
  let code,
    cookie = "";
  const db = {
    async execute(sql, args) {
      if (sql.startsWith("SELECT id,name,email")) {
        assert.equal(args[0], email);
        return [[row]];
      }
      if (sql.startsWith("INSERT")) {
        row = { id: 9, name: args[0], email: args[1] };
        return [{}];
      }
      assert.deepEqual(args, [9]);
      return [[{ reference: "owned" }]];
    },
  };
  const auth = donorAuth(
    db,
    (_res, status, data, headers) => {
      if (headers) cookie = headers["Set-Cookie"].split(";")[0];
      return { status, data };
    },
    (req) => req.body,
    async (to, c) => {
      assert.equal(to, email);
      code = c;
    },
    passwordStore(mkdtempSync(join(tmpdir(), "donor-test-"))),
  );
  const call = (action, body = {}, key = cookie, owner) =>
    auth.route(
      {
        method: action === "dashboard" ? "GET" : "POST",
        headers: { host: "localhost", cookie: key },
        body,
      },
      {},
      action,
      owner,
    );
  return {
    call,
    get cookie() {
      return cookie;
    },
    async challenge() {
      const { data } = await call("request", { email });
      return { challenge: data.challenge, code, password };
    },
  };
}
test("new donor verifies once, registers and can sign out", async () => {
  const f = fixture(false);
  assert.equal((await f.call("register", { name: "Test" })).status, 401);
  const proof = await f.challenge();
  assert.equal((await f.call("verify", { ...proof, code: "000000" })).status, 400);
  assert.equal((await f.call("verify", proof)).status, 200);
  assert.equal((await f.call("verify", proof)).status, 400);
  assert.equal((await f.call("dashboard")).data.register, true);
  const old = f.cookie;
  await f.call("register", { name: "नवीन नाव", email: "wrong@example.org", password });
  assert.equal((await f.call("dashboard", {}, old)).data.account, null);
  const dashboard = (await f.call("dashboard")).data;
  assert.equal(dashboard.account.email, "test@example.org");
  assert.equal(dashboard.payments[0].reference, "owned");
  const key = f.cookie;
  await f.call("logout");
  assert.equal((await f.call("dashboard", {}, key)).data.account, null);
  assert.equal((await f.call("login", { email: "test@example.org", password })).status, 200);
});
test("legacy donor sets password once and logs in without email verification", async () => {
  const f = fixture(true);
  const credentials = { email: "test@example.org", password };
  assert.equal((await f.call("login", credentials)).status, 401);
  assert.equal((await f.call("verify", await f.challenge())).status, 200);
  await f.call("logout");
  assert.equal((await f.call("login", { ...credentials, password: password + "!" })).status, 401);
  assert.equal((await f.call("login", credentials)).status, 200);
  assert.equal((await f.call("dashboard")).data.account.name, "Test Donor");
});
test("verified owner enters directly with only their own records and can exit", async () => {
  for (const existing of [false, true]) {
    const f = fixture(existing);
    const owner = { email: "test@example.org" };
    const dashboard = () => f.call("dashboard", {}, "", owner);
    const { data } = await dashboard();
    assert.equal(data.account.email, owner.email);
    assert.equal(data.payments.length, existing ? 1 : 0);
    assert.equal((await f.call("dashboard", owner)).data.account, null);
    await f.call("logout", {}, "", owner);
    assert.equal((await dashboard()).data.account, null);
  }
});
test("existing donor goes straight to their own history", async () => {
  const f = fixture(true);
  await f.call("verify", await f.challenge());
  for (let i = 0; i < 2; i++)
    assert.equal((await f.call("dashboard", { id: 1 })).data.account.name, "Test Donor");
  assert.equal((await f.call("dashboard", {}, "")).data.account, null);
});
test("too many attempts invalidate the OTP", async () => {
  const f = fixture(true);
  const proof = await f.challenge();
  for (let i = 0; i < 5; i++) await f.call("verify", { ...proof, code: "000000" });
  assert.equal((await f.call("verify", proof)).status, 400);
});
