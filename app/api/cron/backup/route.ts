import { NextResponse } from "next/server";
import { put, list, del } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { encryptBackup } from "@/lib/backup-crypto";

// Scheduled via vercel.json's `crons` entry. Vercel signs every cron
// invocation with this header - checking it stops this (otherwise
// unauthenticated) route from being triggered by anyone who finds the URL
// and pulling a full data export (admin password hashes included).
function isAuthorizedCronRequest(request: Request): boolean {
  const auth = request.headers.get("authorization");
  return auth === `Bearer ${process.env.CRON_SECRET}`;
}

// ~12 monthly backups kept, now that the cron only runs once a month -
// 30 days would have pruned every backup down to just the latest one.
const RETENTION_DAYS = 365;

export async function GET(request: Request) {
  if (!process.env.CRON_SECRET || !isAuthorizedCronRequest(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const [users, contactSubmissions, posts, pages, pageOverrides] = await Promise.all([
    prisma.user.findMany(),
    prisma.contactSubmission.findMany(),
    prisma.post.findMany(),
    prisma.page.findMany(),
    prisma.pageOverride.findMany(),
  ]);

  const backup = {
    takenAt: new Date().toISOString(),
    users,
    contactSubmissions,
    posts,
    pages,
    pageOverrides,
  };

  const filename = `backups/db-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.enc`;
  // The project's blob store is public-access only - see lib/backup-crypto.ts
  // for why the content (password hashes, contact-form PII) is encrypted
  // before it ever gets uploaded.
  const encrypted = encryptBackup(JSON.stringify(backup));
  const blob = await put(filename, encrypted, { access: "public", contentType: "application/octet-stream" });

  const deleted = await pruneOldBackups();

  return NextResponse.json({ ok: true, file: blob.pathname, deleted });
}

async function pruneOldBackups(): Promise<string[]> {
  const cutoff = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const { blobs } = await list({ prefix: "backups/" });
  const stale = blobs.filter((b) => new Date(b.uploadedAt).getTime() < cutoff);
  if (stale.length > 0) {
    await del(stale.map((b) => b.url));
  }
  return stale.map((b) => b.pathname);
}
