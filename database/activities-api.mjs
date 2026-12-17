import { createServer } from "node:http";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { parseEnv } from "node:util";
import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";
import { donationRecords } from "./donation-records.mjs";
import { paymentRoutes } from "./payments.mjs";
import { donorAuth } from "./donors.mjs";
import { getImage, isImageReference, saveImage } from "./image-media.mjs";
import { cmsLinks, cmsSections, newHeroBanner } from "../src/lib/site-cms.ts";

const derive = promisify(scrypt);
const ownerEmail = "sevakund01@gmail.com";
const adminOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
]);
const url = new URL(process.env.MYSQL_DATABASE_URL);
const pool = mysql.createPool({
  uri: url.href,
  allowPublicKeyRetrieval: url.hostname === "127.0.0.1",
  connectionLimit: 5,
  connectTimeout: 5000,
});
async function ownerHash() {
  if (process.env.SEVAKUND_OWNER_PASSWORD_HASH) return process.env.SEVAKUND_OWNER_PASSWORD_HASH;
  try {
    const file = await readFile(new URL("../.env.owner.local", import.meta.url), "utf8");
    return parseEnv(file).SEVAKUND_OWNER_PASSWORD_HASH;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return undefined;
  }
}
const sessions = new Map();
const lockout = { count: 0, until: 0 };
let inquiryLimit = { count: 0, until: 0 };
const inquiryStatuses = new Set(["new", "in_progress", "follow_up", "resolved", "closed", "spam"]);
const hour = 60 * 60 * 1000;

function json(response, status, value, headers = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    ...headers,
  });
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  if (!request.headers["content-type"]?.startsWith("application/json"))
    throw new TypeError("Expected JSON");
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > 16000) throw new TypeError("Request too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function content(input) {
  const limits = { title: 180, description: 5000, image: 250, alt: 200 };
  const value = Object.fromEntries(
    Object.entries(limits).map(([field, max]) => {
      const text = typeof input?.[field] === "string" ? input[field].trim() : "";
      if (!text || text.length > max) throw new TypeError("Check the activity fields.");
      return [field, text];
    }),
  );
  if (!isImageReference(value.image)) throw new TypeError("Select an image.");
  return value;
}

function websiteFields(defaults, input) {
  return Object.fromEntries(
    Object.keys(defaults).map((key) => {
      const value = typeof input?.[key] === "string" ? input[key].trim() : "";
      if (!value || value.length > 5000) throw new TypeError();
      if ((key === "image" || key === "desktopImage") && !isImageReference(value))
        throw new TypeError();
      if (key === "link" && !cmsLinks.includes(value)) throw new TypeError();
      if (["directions", "whatsapp", "website"].includes(key)) {
        const target = new URL(value);
        if (target.protocol !== "https:" || target.username || target.password)
          throw new TypeError();
        if (key === "whatsapp" && target.hostname !== "wa.me") throw new TypeError();
      }
      if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new TypeError();
      if (["phone", "alternatePhone"].includes(key) && !/^\d{10}$/.test(value))
        throw new TypeError();
      return [key, value];
    }),
  );
}

const payments = paymentRoutes(pool, json);
const donors = donorAuth(pool, json, readJson);
const server = createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url ?? "/", "http://127.0.0.1");
    const path = requestUrl.pathname;
    const method = request.method;
    const token = request.headers.cookie?.match(
      /(?:^|;\s*)sevakund_owner=([a-f0-9]{64})(?:;|$)/,
    )?.[1];
    const owner = sessions.get(token);
    const signedIn = Boolean(owner && owner.expires > Date.now());
    const donorOwner = signedIn && !owner.donorSignedOut ? owner : null;
    if (path.startsWith("/sevakund-api/donor/"))
      return await donors.route(
        request,
        response,
        path.slice("/sevakund-api/donor/".length),
        donorOwner,
      );
    if (path.startsWith("/sevakund-api/payments/"))
      return payments(
        request,
        response,
        path.slice("/sevakund-api/payments/".length),
        path.endsWith("/checkout") ? await donors.account(request, donorOwner) : null,
      ).catch(() => {
        if (!response.headersSent) json(response, 500, { error: "Payment service unavailable." });
      });
    const imageId = path.match(/^\/sevakund-api\/media\/([a-f0-9]{64})$/)?.[1];
    if (imageId && (method === "GET" || method === "HEAD")) {
      const image = await getImage(pool, imageId, signedIn);
      if (!image) return json(response, 404, { error: "Image not found." });
      response.writeHead(200, {
        "Content-Type": image.mime,
        "Content-Length": image.bytes.length,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      });
      return response.end(method === "HEAD" ? undefined : image.bytes);
    }
    const section = requestUrl.searchParams.get("section");
    const cmsEntries = Object.hasOwn(cmsSections, section) ? cmsSections[section] : undefined;
    if (path === "/sevakund-api/website-content" && method === "GET") {
      if (!cmsEntries) return json(response, 404, { error: "Website section not found." });
      const [rows] = await pool.execute(
        "SELECT record_key AS `key`, published AS fields FROM website_content WHERE section=? AND JSON_LENGTH(published)>0 ORDER BY sort_order, record_key",
        [section],
      );
      return json(response, 200, rows);
    }
    if (path === "/sevakund-api/activities" && method === "GET") {
      const [rows] = await pool.query(
        "SELECT slug, published AS content FROM activities WHERE published_at IS NOT NULL AND published IS NOT NULL ORDER BY sort_order, id",
      );
      return json(response, 200, rows);
    }

    if (method !== "GET" && method !== "HEAD") {
      const origin = request.headers.origin;
      if (!adminOrigins.has(origin))
        return json(response, 403, { error: "Request origin rejected." });
    }

    if (path === "/sevakund-api/contact-inquiries" && method === "POST") {
      const now = Date.now();
      if (inquiryLimit.until <= now) inquiryLimit = { count: 0, until: now + 60000 };
      if (inquiryLimit.count >= 10)
        return json(response, 429, { error: "Please try again in a minute." });
      inquiryLimit.count++;
      const input = await readJson(request);
      const fields = [
        ["name", 180],
        ["email", 254],
        ["phone", 35],
        ["subject", 200],
        ["message", 5000],
      ].map(([key, limit]) => {
        const value = typeof input?.[key] === "string" ? input[key].trim() : "";
        if ((key !== "phone" && !value) || value.length > limit) throw new TypeError();
        return value;
      });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields[1])) throw new TypeError();
      const [result] = await pool.execute(
        "INSERT INTO website_inquiries (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)",
        fields,
      );
      return json(response, 201, { reference: result.insertId });
    }

    if (path === "/sevakund-api/login" && method === "POST") {
      const hash = await ownerHash();
      if (!hash) return json(response, 503, { error: "Owner password setup is pending." });
      const now = Date.now();
      if (lockout.until <= now) Object.assign(lockout, { until: now + 15 * 60000, count: 0 });
      if (lockout.count >= 5)
        return json(response, 429, { error: "Too many attempts. Try again in 15 minutes." });
      lockout.count++;
      const input = await readJson(request);
      const [salt, expected] = hash.split(":");
      const password =
        typeof input?.password === "string" && input.password.length <= 200 ? input.password : "";
      const match = timingSafeEqual(Buffer.from(expected, "hex"), await derive(password, salt, 64));
      const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
      if (!match || email !== ownerEmail)
        return json(response, 401, { error: "Check your email and password." });
      lockout.count = 0;
      for (const [token, session] of sessions) if (session.expires <= now) sessions.delete(token);
      const token = randomBytes(32).toString("hex");
      sessions.set(token, { expires: now + hour, email: ownerEmail });
      return json(
        response,
        200,
        { email: ownerEmail },
        {
          "Set-Cookie": `sevakund_owner=${token}; HttpOnly; SameSite=Strict; Path=/sevakund-api; Max-Age=3600`,
        },
      );
    }

    if (!signedIn) return json(response, 401, { error: "Sign in to manage activities." });

    if (path === "/sevakund-api/admin/media" && method === "POST") {
      const { status, ...result } = await saveImage(pool, request);
      return json(response, status, result);
    }
    if (path === "/sevakund-api/logout" && method === "POST") {
      sessions.delete(token);
      return json(
        response,
        200,
        {},
        {
          "Set-Cookie": "sevakund_owner=; HttpOnly; SameSite=Strict; Path=/sevakund-api; Max-Age=0",
        },
      );
    }
    if (path === "/sevakund-api/admin/activities" && method === "GET") {
      const [rows] = await pool.query(
        "SELECT id, slug, draft AS content FROM activities ORDER BY sort_order, id",
      );
      return json(response, 200, rows);
    }
    const donationView = path.match(/^\/sevakund-api\/admin\/donations\/([a-z-]+)$/)?.[1];
    if (donationView && method === "GET") {
      const result = await donationRecords(pool, donationView, requestUrl.searchParams);
      if (!result) return json(response, 404, { error: "Donation view not found." });
      return json(response, 200, result);
    }
    if (path === "/sevakund-api/admin/inquiries" && method === "GET") {
      const page = Number(requestUrl.searchParams.get("page") ?? "1");
      if (!Number.isSafeInteger(page) || page < 1 || page > 100000) throw new TypeError();
      const [rows] = await pool.execute(
        "SELECT id, name, email, phone, subject, message, status, created_at AS createdAt FROM website_inquiries ORDER BY created_at DESC, id DESC LIMIT 51 OFFSET ?",
        [(page - 1) * 50],
      );
      return json(response, 200, { records: rows.slice(0, 50), hasMore: rows.length > 50 });
    }
    const inquiryId = path.match(/^\/sevakund-api\/admin\/inquiries\/([1-9]\d{0,14})$/)?.[1];
    if (inquiryId && method === "PUT") {
      const input = await readJson(request);
      if (!inquiryStatuses.has(input?.status)) throw new TypeError();
      const [result] = await pool.execute("UPDATE website_inquiries SET status=? WHERE id=?", [
        input.status,
        inquiryId,
      ]);
      return json(
        response,
        result.affectedRows ? 200 : 404,
        result.affectedRows ? {} : { error: "Inquiry not found." },
      );
    }
    if (path === "/sevakund-api/admin/website-content") {
      if (!cmsEntries) return json(response, 404, { error: "Website section not found." });
      if (method === "GET") {
        const [rows] = await pool.execute(
          "SELECT record_key AS `key`, draft AS fields, NOT (draft = published) AS hasDraft FROM website_content WHERE section=? AND NOT JSON_CONTAINS_PATH(draft, 'one', '$.deleted') ORDER BY sort_order, record_key",
          [section],
        );
        return json(response, 200, rows);
      }
      const hero = section === "Hero Banners";
      if (hero && method === "POST") {
        const input = await readJson(request);
        if (!["draft", "publish"].includes(input?.action)) throw new TypeError();
        const fields = JSON.stringify(
          websiteFields(newHeroBanner, {
            ...input.fields,
            desktopImage: input.fields?.desktopImage || input.fields?.image,
          }),
        );
        const key = "banner-" + randomBytes(12).toString("hex");
        await pool.execute(
          `INSERT INTO website_content (section, record_key, sort_order, draft, published)
           SELECT ?, ?, COALESCE(MAX(sort_order) + 1, 0), ?, ?
           FROM website_content WHERE section=?`,
          [section, key, fields, input.action === "publish" ? fields : "{}", section],
        );
        return json(response, 201, { key });
      }
      if (hero && method === "DELETE") {
        const input = await readJson(request);
        if (typeof input?.key !== "string") throw new TypeError();
        // Keep the record key so initialization does not recreate deleted default banners.
        const [result] = await pool.execute(
          `UPDATE website_content SET draft=JSON_OBJECT('deleted', TRUE), published=JSON_OBJECT()
           WHERE section=? AND record_key=? AND NOT JSON_CONTAINS_PATH(draft, 'one', '$.deleted')`,
          [section, input.key],
        );
        return json(
          response,
          result.affectedRows ? 200 : 404,
          result.affectedRows ? {} : { error: "Banner not found." },
        );
      }
      if (method === "PUT") {
        const input = await readJson(request);
        const entry = cmsEntries.find(({ key }) => key === input?.key);
        const defaults = hero && typeof input?.key === "string" ? newHeroBanner : entry?.fields;
        if (!defaults || !["draft", "publish"].includes(input?.action)) throw new TypeError();
        const values = hero
          ? { ...input.fields, desktopImage: input.fields?.desktopImage || input.fields?.image }
          : input.fields;
        const fields = JSON.stringify(websiteFields(defaults, values));
        const [result] =
          input.action === "publish"
            ? await pool.execute(
                "UPDATE website_content SET draft=?, published=? WHERE section=? AND record_key=? AND NOT JSON_CONTAINS_PATH(draft, 'one', '$.deleted')",
                [fields, fields, section, input.key],
              )
            : await pool.execute(
                "UPDATE website_content SET draft=? WHERE section=? AND record_key=? AND NOT JSON_CONTAINS_PATH(draft, 'one', '$.deleted')",
                [fields, section, input.key],
              );
        return json(
          response,
          result.affectedRows ? 200 : 404,
          result.affectedRows ? {} : { error: "Website record not found." },
        );
      }
    }
    const id = path?.match(/^\/sevakund-api\/admin\/activities\/([1-9]\d{0,14})$/)?.[1];
    if (id && method === "PUT") {
      const input = await readJson(request);
      const value = JSON.stringify(content(input?.content));
      if (!["draft", "publish"].includes(input?.action))
        throw new TypeError("Choose save or publish.");
      const [result] =
        input.action === "publish"
          ? await pool.execute(
              "UPDATE activities SET draft=?, published=?, published_at=CURRENT_TIMESTAMP(3) WHERE id=?",
              [value, value, id],
            )
          : await pool.execute("UPDATE activities SET draft=? WHERE id=?", [value, id]);
      return json(
        response,
        result.affectedRows ? 200 : 404,
        result.affectedRows ? {} : { error: "Activity not found." },
      );
    }

    return json(response, 404, { error: "Page not found." });
  } catch (error) {
    if (error instanceof TypeError || error instanceof SyntaxError)
      return json(response, 400, { error: "Invalid request. Check the submitted fields." });
    if (error.code === "ER_NO_SUCH_TABLE") {
      return json(response, 503, {
        error: "The database table for this section has not been initialized.",
      });
    }
    console.error("Activities API error:", error.code ?? error.name);
    return json(response, 500, { error: "The database is unavailable." });
  }
});

server.listen(5181, "127.0.0.1", () =>
  console.log("Sevakund Activities API listening on 127.0.0.1:5181"),
);
