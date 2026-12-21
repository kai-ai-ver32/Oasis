"use client";

import { toast } from "sonner";
import type { ActionResult } from "@/lib/garden-types";
import type { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";
import type { PhotoFolder } from "@/lib/photo-paths";
import { discardPhotos, PhotoError, photoErrorText, uploadPhoto } from "@/lib/upload-photo";

/**
 * Uploads any photos, then runs the server action with their storage paths.
 * Shows a toast either way and returns whether it worked, so the form can
 * close and reset.
 */
export async function submitWithPhotos({
  files,
  folder,
  save,
  t,
}: {
  files: File[];
  folder: PhotoFolder;
  save: (photoPaths: string[]) => Promise<ActionResult>;
  t: ReturnType<typeof useLang>["t"];
}) {
  let paths: string[] = [];
  try {
    paths = await Promise.all(files.map((file) => uploadPhoto(file, folder)));
  } catch (error) {
    toast.error(t(photoErrorText[error instanceof PhotoError && error.message === "unreadable" ? "unreadable" : "upload"]));
    return false;
  }

  let result: ActionResult;
  try {
    result = await save(paths);
  } catch {
    result = { ok: false, error: "Couldn't reach the server. Please try again." };
  }
  if (!result.ok) {
    await discardPhotos(paths);
    toast.error(result.error);
    return false;
  }
  toast.success(t(common.saved));
  return true;
}
