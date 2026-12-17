import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const derive = promisify(scrypt);
const digest = (password, salt) =>
  derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
export function passwordStore(directory = join(homedir(), ".sevakund", "donor-passwords")) {
  const path = (row) =>
    join(
      directory,
      createHash("sha256")
        .update(JSON.stringify([row.id, row.email.toLowerCase()]))
        .digest("hex"),
    );
  return {
    async save(row, password) {
      const salt = randomBytes(24);
      const hash = await digest(password, salt);
      await mkdir(directory, { recursive: true, mode: 0o700 });
      const tmp = path(row) + "." + randomBytes(12).toString("hex");
      await writeFile(tmp, Buffer.concat([salt, hash]), { mode: 0o600, flag: "wx" });
      await rename(tmp, path(row));
    },
    async check(row, password) {
      let stored;
      if (row)
        try {
          stored = await readFile(path(row));
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
        }
      const hash = await digest(password, stored?.subarray(0, 24) ?? randomBytes(24));
      return stored?.length === 88 && timingSafeEqual(hash, stored.subarray(24));
    },
  };
}
