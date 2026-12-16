import { createHash } from "node:crypto";

export const imageLimit = 5 * 1024 * 1024;
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

export function isImageReference(value) {
  return (
    /^\/photos\/[a-z0-9_/-]+\.(webp|png|jpe?g)$/i.test(value) ||
    /^\/sevakund-api\/media\/[a-f0-9]{64}$/.test(value)
  );
}

function mimeOf(bytes) {
  if (
    bytes.length >= 33 &&
    bytes.subarray(0, 8).equals(pngSignature) &&
    bytes.toString("ascii", 12, 16) === "IHDR"
  )
    return "image/png";
  if (
    bytes.length >= 12 &&
    bytes[0] === 255 &&
    bytes[1] === 216 &&
    bytes[2] === 255 &&
    bytes[bytes.length - 2] === 255 &&
    bytes[bytes.length - 1] === 217
  )
    return "image/jpeg";
  if (
    bytes.length >= 20 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP" &&
    bytes.readUInt32LE(4) + 8 === bytes.length
  )
    return "image/webp";
  return undefined;
}

export async function saveImage(pool, request) {
  if (Number(request.headers["content-length"]) > imageLimit)
    return { status: 413, error: "Choose an image up to 5 MB." };
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > imageLimit) return { status: 413, error: "Choose an image up to 5 MB." };
    chunks.push(chunk);
  }
  const bytes = Buffer.concat(chunks);
  const mime = mimeOf(bytes);
  if (!mime || request.headers["content-type"] !== mime)
    return { status: 415, error: "Choose a valid JPEG, PNG or WebP image." };
  const id = createHash("sha256").update(bytes).digest("hex");
  await pool.execute(
    "INSERT INTO website_media (id, mime_type, image_bytes) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
    [id, mime, bytes],
  );
  return { status: 201, url: `/sevakund-api/media/${id}` };
}

export async function getImage(pool, id, owner) {
  const url = `/sevakund-api/media/${id}`;
  if (!owner) {
    const [[reference]] = await pool.execute(
      `SELECT EXISTS(SELECT 1 FROM website_content
        WHERE published->>'$.image'=? OR published->>'$.desktopImage'=?)
        OR EXISTS(SELECT 1 FROM activities WHERE published_at IS NOT NULL AND published->>'$.image'=?) AS visible`,
      [url, url, url],
    );
    if (!reference.visible) return undefined;
  }
  const [[image]] = await pool.execute(
    "SELECT mime_type AS mime, image_bytes AS bytes FROM website_media WHERE id=?",
    [id],
  );
  return image;
}
