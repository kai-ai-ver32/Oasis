"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { PHOTO_BUCKET, type PhotoFolder } from "@/lib/photo-paths";

/** Longest side after shrinking. Plenty for the gallery, small enough for phones on slow data. */
const MAX_SIDE = 1600;
const QUALITY = 0.82;

export class PhotoError extends Error {}

/** Re-encodes any browser-readable image as a smaller JPEG (also strips location data). */
async function shrink(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new PhotoError("unreadable");
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", QUALITY));
  if (!blob) throw new PhotoError("unreadable");
  return blob;
}

/**
 * Shrinks the photo and uploads it straight to Supabase Storage with the
 * signed-in user's session. Returns the storage path to save with the row.
 */
export async function uploadPhoto(file: File, folder: PhotoFolder): Promise<string> {
  const blob = await shrink(file);
  const path = `${folder}/${crypto.randomUUID()}.jpg`;
  const { error } = await createSupabaseBrowserClient()
    .storage.from(PHOTO_BUCKET)
    .upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (error) throw new PhotoError("upload");
  return path;
}

/** Best-effort cleanup when saving the row fails after the upload worked. */
export async function discardPhotos(paths: string[]) {
  if (paths.length === 0) return;
  await createSupabaseBrowserClient().storage.from(PHOTO_BUCKET).remove(paths).catch(() => {});
}

export const photoErrorText = {
  unreadable: {
    en: "Couldn't read that photo. Try a JPG or PNG.",
    es: "No se pudo leer esa foto. Intenta con un JPG o PNG.",
  },
  upload: {
    en: "The photo didn't upload. Check your connection and try again.",
    es: "La foto no se subió. Revisa tu conexión e inténtalo de nuevo.",
  },
};
