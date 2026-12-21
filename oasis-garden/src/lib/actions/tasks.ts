"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { requireAdmin, requireMember } from "@/lib/data/session";
import { removePhotos } from "@/lib/data/photos";
import { isPhotoPath } from "@/lib/photo-paths";
import { id, InputError, number, oneOf, runAction, text } from "./helpers";

const orm = db.orm.public;

function refresh() {
  revalidatePath("/tasks");
  revalidatePath("/dashboard");
}

export async function createTask(input: {
  title: string;
  /** 0 = general, 1-4 = bed */
  bed: number;
  priority: string;
  photoPath?: string | null;
}) {
  return runAction(async () => {
    const member = await requireMember();
    const bed = number(input.bed, "Where?", 0, 4);
    if (input.photoPath && !isPhotoPath(input.photoPath, "tasks")) throw new InputError("That photo didn't upload correctly.");
    await orm.Task.create({
      title: text(input.title, "What needs to be done?", 200)!,
      beds: bed ? [bed] : [],
      priority: oneOf(input.priority, ["normal", "high"] as const, "Priority"),
      done: false,
      auto: false,
      photoPath: input.photoPath ?? null,
      createdBy: member.label,
    });
    refresh();
  });
}

export async function setTaskDone(taskId: string, done: boolean) {
  return runAction(async () => {
    const member = await requireMember();
    await orm.Task.where({ id: id(taskId) }).update(
      done
        ? { done: true, completedBy: member.label, completedAt: new Date() }
        : { done: false, completedBy: null, completedAt: null },
    );
    refresh();
  });
}

export async function deleteTask(taskId: string) {
  return runAction(async () => {
    await requireAdmin();
    const row = await orm.Task.where({ id: id(taskId) }).delete();
    if (row) await removePhotos([row.photoPath]);
    refresh();
  });
}
