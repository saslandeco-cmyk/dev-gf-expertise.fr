import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

// The project's only Vercel Blob store is "public" access (it has to be -
// admin-uploaded cover images need to be viewable), and a store can't mix
// public and private objects. Backups contain password hashes and contact
// form PII, so instead of a second store, the content itself is encrypted
// (AES-256-GCM) before upload - the blob URL being guessable no longer
// matters without BACKUP_ENCRYPTION_KEY.
const ALGORITHM = "aes-256-gcm";

function getKey(): Buffer {
  const key = process.env.BACKUP_ENCRYPTION_KEY;
  if (!key) throw new Error("BACKUP_ENCRYPTION_KEY is not set");
  const buf = Buffer.from(key, "hex");
  if (buf.length !== 32) throw new Error("BACKUP_ENCRYPTION_KEY must be a 32-byte hex string (64 hex chars)");
  return buf;
}

// Output layout: [12-byte IV][16-byte auth tag][ciphertext]
export function encryptBackup(plaintext: string): Buffer {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, getKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]);
}

export function decryptBackup(data: Buffer): string {
  const iv = data.subarray(0, 12);
  const authTag = data.subarray(12, 28);
  const ciphertext = data.subarray(28);
  const decipher = createDecipheriv(ALGORITHM, getKey(), iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
}
