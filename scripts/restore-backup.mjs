// Downloads and decrypts a database backup produced by
// app/api/cron/backup/route.ts, writing the plain JSON next to it.
//
// Usage: node --env-file=.env scripts/restore-backup.mjs <blob-url> [out-file]
import { createDecipheriv } from "node:crypto";
import { writeFileSync } from "node:fs";

const [, , url, outFile = "backup-restored.json"] = process.argv;
if (!url) {
  console.error("Usage: node --env-file=.env scripts/restore-backup.mjs <blob-url> [out-file]");
  process.exit(1);
}

const key = Buffer.from(process.env.BACKUP_ENCRYPTION_KEY, "hex");
if (key.length !== 32) {
  console.error("BACKUP_ENCRYPTION_KEY must be a 32-byte hex string (64 hex chars)");
  process.exit(1);
}

const res = await fetch(url);
if (!res.ok) {
  console.error("Failed to download backup:", res.status, res.statusText);
  process.exit(1);
}
const data = Buffer.from(await res.arrayBuffer());

const iv = data.subarray(0, 12);
const authTag = data.subarray(12, 28);
const ciphertext = data.subarray(28);
const decipher = createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(authTag);
const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");

writeFileSync(outFile, plaintext, "utf8");
const parsed = JSON.parse(plaintext);
console.log(`Decrypted backup from ${parsed.takenAt} -> ${outFile}`);
console.log(
  `  users: ${parsed.users.length}, posts: ${parsed.posts.length}, pages: ${parsed.pages.length}, ` +
    `pageOverrides: ${parsed.pageOverrides.length}, contactSubmissions: ${parsed.contactSubmissions.length}`
);
