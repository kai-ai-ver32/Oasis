/**
 * One-time (re-runnable) setup for photo uploads:
 *   npm run db:setup-storage
 *
 * Creates the private Supabase Storage bucket "garden-photos" and the
 * row-level-security policies that let ONLY the two shared Oasis accounts
 * (ADMIN_USER_ID and VOLUNTEER_USER_ID in .env.local) use it:
 *   - both accounts can upload and view photos
 *   - only the admin account can delete photos
 *
 * The bucket is private because photos may show students. The app shows
 * them through short-lived signed links (src/lib/data/photos.ts).
 *
 * Needs DIRECT_URL (or DATABASE_URL) in .env.local, the same as Prisma.
 * Run it again whenever the account IDs change.
 */
import { config } from "dotenv";
import pg from "pg";

config({ path: ".env.local", quiet: true });

const BUCKET = "garden-photos"; // keep in sync with src/lib/photo-paths.ts
const MAX_BYTES = 5 * 1024 * 1024; // the app shrinks photos to well under this

const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const admin = process.env.ADMIN_USER_ID?.trim().toLowerCase();
const volunteer = process.env.VOLUNTEER_USER_ID?.trim().toLowerCase();

if (!url) throw new Error("Set DIRECT_URL or DATABASE_URL in .env.local.");
if (!admin || !uuid.test(admin) || !volunteer || !uuid.test(volunteer)) {
  throw new Error("ADMIN_USER_ID and VOLUNTEER_USER_ID in .env.local must be Supabase user UUIDs.");
}

// Policies are DDL, which can't take bind parameters. The IDs were checked
// against the UUID pattern above, so inlining them is safe.
const members = `array['${admin}', '${volunteer}']::uuid[]`;
const inBucket = `bucket_id = '${BUCKET}'`;

const policies = [
  ["oasis members can view garden photos", "select", "using", `${inBucket} and auth.uid() = any (${members})`],
  ["oasis members can upload garden photos", "insert", "with check", `${inBucket} and auth.uid() = any (${members})`],
  ["oasis admin can delete garden photos", "delete", "using", `${inBucket} and auth.uid() = '${admin}'::uuid`],
];

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query("begin");
  await client.query(
    `insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
     values ($1, $1, false, $2, array['image/jpeg'])
     on conflict (id) do update
       set public = false,
           file_size_limit = excluded.file_size_limit,
           allowed_mime_types = excluded.allowed_mime_types`,
    [BUCKET, MAX_BYTES],
  );
  for (const [name, command, clause, expr] of policies) {
    await client.query(`drop policy if exists "${name}" on storage.objects`);
    await client.query(
      `create policy "${name}" on storage.objects for ${command} to authenticated ${clause} (${expr})`,
    );
  }
  await client.query("commit");
  console.log(`Bucket "${BUCKET}" is ready (private, JPEG only, ${MAX_BYTES / 1024 / 1024} MB max).`);
  console.log(`Created ${policies.length} storage policies for the admin and volunteer accounts.`);
} catch (error) {
  await client.query("rollback").catch(() => {});
  console.error("Storage setup failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
