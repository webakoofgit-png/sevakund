import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";
import { activities } from "../src/lib/sevakund-content.ts";
import { cmsSections } from "../src/lib/site-cms.ts";

async function run() {
  const databaseUrl = process.env.MYSQL_DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("Set MYSQL_DATABASE_URL in .env.local before running this command.");
  }
  const url = new URL(databaseUrl);
  if (url.protocol !== "mysql:" || url.pathname.length <= 1 || !url.username) {
    throw new Error("MYSQL_DATABASE_URL must be a mysql:// URL with a user and database name.");
  }

  // Permit the initial RSA exchange only over a literal local loopback connection.
  const connection = await mysql.createConnection({
    uri: databaseUrl,
    connectTimeout: 5000,
    allowPublicKeyRetrieval: url.hostname === "127.0.0.1",
  });
  try {
    if (process.argv.includes("--check")) {
      const [[row]] = await connection.query(
        "SELECT COUNT(*) AS total, COUNT(published_at) AS published FROM activities",
      );
      console.log(
        `MySQL connection verified. Activities: ${row.total}, published: ${row.published}.`,
      );
      return;
    }

    const schema = await readFile(new URL("./001-activities.sql", import.meta.url), "utf8");
    await connection.query(schema);
    await connection.query(await readFile(new URL("./003-inquiries.sql", import.meta.url), "utf8"));
    await connection.query(
      await readFile(new URL("./004-website-content.sql", import.meta.url), "utf8"),
    );
    await connection.query(await readFile(new URL("./005-media.sql", import.meta.url), "utf8"));
    const donations = await readFile(new URL("./002-donations.sql", import.meta.url), "utf8");
    for (const statement of donations
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)) {
      await connection.query(statement);
    }
    await connection.beginTransaction();
    try {
      for (const [section, entries] of Object.entries(cmsSections)) {
        for (const [index, entry] of entries.entries()) {
          const content = JSON.stringify(entry.fields);
          await connection.execute(
            "INSERT INTO website_content (section, record_key, sort_order, draft, published) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE record_key = record_key",
            [section, entry.key, index, content, content],
          );
        }
      }
      for (const [index, activity] of activities.entries()) {
        const slug = activity.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        const content = JSON.stringify(activity);
        await connection.execute(
          `INSERT INTO activities (slug, sort_order, draft, published, published_at)
           VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP(3))
           ON DUPLICATE KEY UPDATE id = id`,
          [slug, index, content, content],
        );
      }
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    }
    console.log(`Activities schema initialized; ${activities.length} source activities checked.`);
  } finally {
    await connection.end();
  }
}

try {
  await run();
} catch (error) {
  // Avoid printing server errors that can contain connection usernames or data.
  const detail =
    error?.code ??
    (error instanceof SyntaxError || error instanceof TypeError
      ? "Invalid configuration."
      : error?.message);
  console.error(`MySQL setup failed: ${detail}`);
  process.exitCode = 1;
}
