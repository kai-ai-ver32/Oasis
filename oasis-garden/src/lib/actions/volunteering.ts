"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { requireAdmin, requireMember } from "@/lib/data/session";
import { addDays, gardenDay, isDay } from "@/lib/data/dates";
import { id, InputError, number, runAction, text } from "./helpers";

const orm = db.orm.public;

function refresh() {
  revalidatePath("/volunteering");
  revalidatePath("/dashboard");
}

export async function logVolunteerHours(input: {
  name: string;
  hours: number | string;
  activity: string;
  /** "YYYY-MM-DD" */
  workedOn: string;
}) {
  return runAction(async () => {
    await requireMember();
    const today = gardenDay();
    // allow the browser's "today" to be a day ahead of New York time
    if (!isDay(input.workedOn) || input.workedOn > addDays(today, 1) || input.workedOn < addDays(today, -366)) {
      throw new InputError("Please pick a date from the past year.");
    }
    await orm.VolunteerEntry.create({
      name: text(input.name, "Name", 80)!,
      hours: number(input.hours, "Time spent (hours)", 0.25, 24),
      activity: text(input.activity, "What did you do?", 300)!,
      workedOn: input.workedOn,
    });
    refresh();
  });
}

export async function deleteVolunteerEntry(entryId: string) {
  return runAction(async () => {
    await requireAdmin();
    await orm.VolunteerEntry.where({ id: id(entryId) }).delete();
    refresh();
  });
}
