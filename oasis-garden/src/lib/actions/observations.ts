"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { requireAdmin, requireMember } from "@/lib/data/session";
import { removePhotos } from "@/lib/data/photos";
import { isPhotoPath } from "@/lib/photo-paths";
import { id, InputError, longText, oneOf, runAction, text } from "./helpers";

const orm = db.orm.public;

export async function createObservation(input: {
  plant: string;
  title: string;
  stage: string;
  note: string;
  /** comma separated */
  tags: string;
  author?: string;
  photoPath?: string | null;
}) {
  return runAction(async () => {
    const member = await requireMember();
    if (input.photoPath && !isPhotoPath(input.photoPath, "observations")) {
      throw new InputError("That photo didn't upload correctly.");
    }
    const tags = [
      ...new Set(
        String(input.tags ?? "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      ),
    ];
    if (tags.length > 8 || tags.some((t) => t.length > 30)) {
      throw new InputError("Use up to 8 short tags (30 characters each).");
    }
    await orm.Observation.create({
      stage: oneOf(input.stage, ["seed", "growth", "harvest"] as const, "Stage"),
      plant: text(input.plant, "Plant", 80)!,
      title: text(input.title, "What's happening?", 120)!,
      note: longText(input.note, "Notes", 2000),
      tags,
      tagsEs: [],
      author: text(input.author, "Your name", 60, true) ?? member.label,
      photoPath: input.photoPath ?? null,
    });
    revalidatePath("/observations");
  });
}

export async function deleteObservation(observationId: string) {
  return runAction(async () => {
    await requireAdmin();
    const row = await orm.Observation.where({ id: id(observationId) }).delete();
    if (row) await removePhotos([row.photoPath]);
    revalidatePath("/observations");
  });
}

export async function addGalleryPhotos(input: { caption: string; photoPaths: string[] }) {
  return runAction(async () => {
    const member = await requireMember();
    const caption = text(input.caption, "Caption", 120)!;
    const paths = Array.isArray(input.photoPaths) ? input.photoPaths : [];
    if (paths.length === 0 || paths.length > 10 || !paths.every((p) => isPhotoPath(p, "gallery"))) {
      throw new InputError("Choose between 1 and 10 photos.");
    }
    for (const photoPath of paths) {
      await orm.GalleryPhoto.create({ caption, photoPath, uploadedBy: member.label });
    }
    revalidatePath("/observations");
  });
}

export async function deleteGalleryPhoto(photoId: string) {
  return runAction(async () => {
    await requireAdmin();
    const row = await orm.GalleryPhoto.where({ id: id(photoId) }).delete();
    if (row) await removePhotos([row.photoPath]);
    revalidatePath("/observations");
  });
}
