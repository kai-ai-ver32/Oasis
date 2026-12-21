import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PHOTO_BUCKET } from "@/lib/photo-paths";

/** Signed links last an hour; pages are rendered per request so they refresh on reload. */
const SIGNED_URL_SECONDS = 60 * 60;

/**
 * Turns storage paths into temporary links the browser can load.
 * The bucket is private (photos may show students), so this uses the
 * signed-in user's session and the bucket's member-only read policy.
 */
export async function signPhotoUrls(paths: (string | null)[]) {
  const unique = [...new Set(paths.filter((p): p is string => !!p))];
  const urls = new Map<string, string>();
  if (unique.length === 0) return urls;

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.storage
      .from(PHOTO_BUCKET)
      .createSignedUrls(unique, SIGNED_URL_SECONDS);
    if (error) throw error;
    for (const item of data) {
      if (item.path && item.signedUrl) urls.set(item.path, item.signedUrl);
    }
  } catch {
    // Missing photos shouldn't take the whole page down.
    console.error("Could not create signed photo URLs.");
  }
  return urls;
}

/** Best-effort cleanup after a row with a photo is deleted. */
export async function removePhotos(paths: (string | null)[]) {
  const list = paths.filter((p): p is string => !!p);
  if (list.length === 0) return;
  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.storage.from(PHOTO_BUCKET).remove(list);
    if (error) throw error;
  } catch {
    console.error("Could not delete photos from storage.");
  }
}
