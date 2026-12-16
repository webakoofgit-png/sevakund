import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import mysql from "mysql2/promise";

async function bootstrap() {
  const password = process.env.SEVAKUND_MYSQL_BOOTSTRAP_PASSWORD;
  delete process.env.SEVAKUND_MYSQL_BOOTSTRAP_PASSWORD;
  if (!password) throw new Error("ROOT_PASSWORD_REQUIRED");
  const root = await mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password,
    connectTimeout: 5000,
    allowPublicKeyRetrieval: true,
  });
  const user = `sevakund_${randomBytes(6).toString("hex")}`;
  const appPassword = randomBytes(32).toString("base64url");
  const databaseUrl = `mysql://${user}:${appPassword}@127.0.0.1:3306/sevakund`;
  let created = false;
  try {
    await root.query("CREATE DATABASE IF NOT EXISTS sevakund CHARACTER SET utf8mb4");
    await root.query("CREATE USER ?@'localhost' IDENTIFIED BY ?", [user, appPassword]);
    created = true;
    await root.query(
      "GRANT SELECT, INSERT, UPDATE, CREATE, REFERENCES ON sevakund.* TO ?@'localhost'",
      [user],
    );
    const result = spawnSync(process.execPath, ["database/init.mjs"], {
      env: { ...process.env, MYSQL_DATABASE_URL: databaseUrl },
      stdio: "inherit",
    });
    if (result.status !== 0) throw new Error("INITIALIZATION_FAILED");
    await writeFile(".env.local", `MYSQL_DATABASE_URL=${databaseUrl}\n`, {
      flag: "wx",
      mode: 0o600,
    });
    console.log("Sevakund MySQL setup complete. Local application credentials saved.");
  } catch (error) {
    if (created) await root.query("DROP USER ?@'localhost'", [user]);
    throw error;
  } finally {
    await root.end();
  }
}

try {
  await bootstrap();
} catch (error) {
  console.error(`Local MySQL setup failed: ${error.code ?? error.message}`);
  process.exitCode = 1;
}
