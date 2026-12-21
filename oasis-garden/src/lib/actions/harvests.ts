"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { requireAdmin, requireMember } from "@/lib/data/session";
import { addDays, gardenDay, isDay } from "@/lib/data/dates";
import { id, InputError, number, runAction, text } from "./helpers";

const orm = db.orm.public;

function refresh() {
  revalidatePath("/contributions");
  revalidatePath("/dashboard");
}

export async function logHarvest(input: { crop: string; pounds: number | string; harvestedOn: string }) {
  return runAction(async () => {
    const member = await requireMember();
    const today = gardenDay();
    if (!isDay(input.harvestedOn) || input.harvestedOn > addDays(today, 1) || input.harvestedOn < addDays(today, -366)) {
      throw new InputError("Please pick a date from the past year.");
    }
    await orm.Harvest.create({
      crop: text(input.crop, "Crop", 60)!,
      pounds: number(input.pounds, "Pounds", 0.1, 500),
      harvestedOn: input.harvestedOn,
      loggedBy: member.label,
    });
    refresh();
  });
}

export async function deleteHarvest(harvestId: string) {
  return runAction(async () => {
    await requireAdmin();
    await orm.Harvest.where({ id: id(harvestId) }).delete();
    refresh();
  });
}
