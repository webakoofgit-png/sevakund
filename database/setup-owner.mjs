import { randomBytes, scryptSync } from "node:crypto";
import { writeFileSync } from "node:fs";

const password = process.env.SEVAKUND_OWNER_SETUP_PASSWORD;
if (!password || password.length < 12 || password.length > 200) {
  console.error("Choose a password between 12 and 200 characters.");
  process.exit(1);
}
const salt = randomBytes(24).toString("hex");
writeFileSync(
  ".env.owner.local",
  `SEVAKUND_OWNER_PASSWORD_HASH=${salt}:${scryptSync(password, salt, 64).toString("hex")}\n`,
  { flag: "wx", mode: 0o600 },
);
console.log("Owner password configured.");
