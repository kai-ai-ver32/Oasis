/**
 * Shared by the browser upload helper and the server actions.
 *
 * Photos go in the private Supabase Storage bucket below, one folder per
 * feature, under a random file name: `observations/<uuid>.jpg`.
 * Run `npm run db:setup-storage` once to create the bucket and its policies.
 */
export const PHOTO_BUCKET = "garden-photos";

export const PHOTO_FOLDERS = ["tasks", "observations", "gallery"] as const;
export type PhotoFolder = (typeof PHOTO_FOLDERS)[number];

const PATH_RE = /^(tasks|observations|gallery)\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$/;

/** True for a path our uploader could have produced for this folder. */
export function isPhotoPath(path: unknown, folder: PhotoFolder): path is string {
  return typeof path === "string" && PATH_RE.test(path) && path.startsWith(`${folder}/`);
}
