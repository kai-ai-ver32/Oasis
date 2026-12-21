import "server-only";

import { db } from "@/prisma/db";
import type {
  BedId,
  GalleryItem,
  HarvestItem,
  ObservationItem,
  TaskItem,
  VolunteerItem,
} from "@/lib/garden-types";
import { signPhotoUrls } from "@/lib/data/photos";
import { addDays, gardenDay, lastMonths } from "@/lib/data/dates";

/*
 * Read queries for the garden pages. These run on the server only, with the
 * database owner's connection, so callers must check access first
 * (see getMember in ./session.ts). Harvest totals are public.
 */

const orm = db.orm.public;

const RECENT_DONE_TASKS = 20;
const GALLERY_LIMIT = 60;
const VOLUNTEER_LIST_LIMIT = 100;

/* ------------------------------- Tasks -------------------------------- */

type TaskRow = Awaited<ReturnType<typeof orm.Task.all>>[number];

async function toTaskItems(rows: TaskRow[]): Promise<TaskItem[]> {
  const urls = await signPhotoUrls(rows.map((r) => r.photoPath));
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    titleEs: r.titleEs,
    beds: r.beds.filter((b): b is BedId => b >= 1 && b <= 4),
    priority: r.priority,
    done: r.done,
    completedBy: r.completedBy,
    completedAt: r.completedAt?.toISOString() ?? null,
    auto: r.auto,
    photoUrl: r.photoPath ? (urls.get(r.photoPath) ?? null) : null,
    createdAt: r.createdAt.toISOString(),
  }));
}

/** Open tasks, "do first" ones at the top, oldest first within each group. */
export async function listOpenTasks() {
  const rows = await orm.Task.where({ done: false })
    .orderBy((t) => t.createdAt.asc())
    .all();
  const sorted = [...rows].sort(
    (a, b) => Number(b.priority === "high") - Number(a.priority === "high"),
  );
  return toTaskItems(sorted);
}

export async function listRecentlyCompletedTasks() {
  const rows = await orm.Task.where({ done: true })
    .orderBy((t) => t.completedAt.desc())
    .limit(RECENT_DONE_TASKS)
    .all();
  return toTaskItems(rows);
}

/* ---------------------------- Observations ---------------------------- */

export async function listObservations(): Promise<ObservationItem[]> {
  const rows = await orm.Observation.orderBy((o) => o.createdAt.desc()).all();
  const urls = await signPhotoUrls(rows.map((r) => r.photoPath));
  return rows.map((r) => ({
    id: r.id,
    stage: r.stage,
    plant: r.plant,
    plantEs: r.plantEs,
    title: r.title,
    titleEs: r.titleEs,
    note: r.note,
    noteEs: r.noteEs,
    tags: [...r.tags],
    tagsEs: [...r.tagsEs],
    author: r.author,
    photoUrl: r.photoPath ? (urls.get(r.photoPath) ?? null) : null,
    createdAt: r.createdAt.toISOString(),
  }));
}

/** Gallery uploads plus every observation that has a photo, newest first. */
export async function listGallery(): Promise<GalleryItem[]> {
  const [photos, observations] = await Promise.all([
    orm.GalleryPhoto.orderBy((g) => g.createdAt.desc()).limit(GALLERY_LIMIT).all(),
    orm.Observation.where((o) => o.photoPath.isNotNull())
      .orderBy((o) => o.createdAt.desc())
      .limit(GALLERY_LIMIT)
      .all(),
  ]);
  const urls = await signPhotoUrls([
    ...photos.map((p) => p.photoPath),
    ...observations.map((o) => o.photoPath),
  ]);

  const items: GalleryItem[] = [];
  for (const p of photos) {
    const url = urls.get(p.photoPath);
    if (url)
      items.push({
        key: `gallery:${p.id}`,
        id: p.id,
        source: "gallery",
        caption: p.caption,
        captionEs: p.captionEs,
        photoUrl: url,
        createdAt: p.createdAt.toISOString(),
      });
  }
  for (const o of observations) {
    const url = o.photoPath ? urls.get(o.photoPath) : undefined;
    if (url)
      items.push({
        key: `observation:${o.id}`,
        id: o.id,
        source: "observation",
        caption: `${o.plant}: ${o.title}`,
        captionEs: o.plantEs || o.titleEs ? `${o.plantEs ?? o.plant}: ${o.titleEs ?? o.title}` : null,
        photoUrl: url,
        createdAt: o.createdAt.toISOString(),
      });
  }
  return items
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, GALLERY_LIMIT);
}

export type PlantNote = {
  id: string;
  title: string;
  titleEs: string | null;
  note: string;
  noteEs: string | null;
  createdAt: string;
  /** null unless the viewer is logged in */
  author: string | null;
};

/**
 * Latest observations about one plant, for its public Plant Passport.
 * Matches on the plant's English name ("Tomatoes" also finds "Heirloom Tomato").
 * Photos are never included, and the author only for logged-in viewers.
 */
export async function listPlantNotes(plantName: string, withAuthor: boolean): Promise<PlantNote[]> {
  const stem = plantName.toLowerCase().replace(/(es|s)$/, "").replace(/[%_\\]/g, "");
  if (!stem) return [];
  const rows = await orm.Observation.where((o) => o.plant.ilike(`%${stem}%`))
    .orderBy((o) => o.createdAt.desc())
    .limit(2)
    .all();
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    titleEs: r.titleEs,
    note: r.note,
    noteEs: r.noteEs,
    createdAt: r.createdAt.toISOString(),
    author: withAuthor ? r.author : null,
  }));
}

/* ---------------------------- Volunteering ---------------------------- */

export async function listVolunteerEntries(): Promise<VolunteerItem[]> {
  const rows = await orm.VolunteerEntry.orderBy((v) => v.workedOn.desc())
    .limit(VOLUNTEER_LIST_LIMIT)
    .all();
  return rows
    .map((r) => ({
      id: r.id,
      name: r.name,
      activity: r.activity,
      activityEs: r.activityEs,
      hours: r.hours,
      workedOn: r.workedOn,
      createdAt: r.createdAt.toISOString(),
    }))
    .sort((a, b) => b.workedOn.localeCompare(a.workedOn) || b.createdAt.localeCompare(a.createdAt));
}

/** Every entry, oldest first, for the CSV export. */
export async function listAllVolunteerEntries() {
  return orm.VolunteerEntry.orderBy((v) => v.workedOn.asc()).all();
}

/** Hours logged over the last 7 days, today included. */
export async function volunteerHoursThisWeek() {
  const since = addDays(gardenDay(), -6);
  const rows = await orm.VolunteerEntry.select("hours")
    .where((v) => v.workedOn.gte(since))
    .all();
  return round1(rows.reduce((sum, r) => sum + r.hours, 0));
}

/* ------------------------------ Harvests ------------------------------ */

export type HarvestSummary = {
  seasonTotal: number;
  thisMonth: number;
  byCrop: { crop: string; cropEs: string | null; pounds: number }[];
  /** last 6 months, oldest first; `month` is "2026-12" */
  byMonth: { month: string; pounds: number }[];
  recent: HarvestItem[];
};

/** Totals for the Contributions page. Public: no names or photos involved. */
export async function harvestSummary(): Promise<HarvestSummary> {
  const today = gardenDay();
  const months = lastMonths(today, 6);
  const seasonStart = `${today.slice(0, 4)}-01-01`;
  const since = `${months[0]}-01` < seasonStart ? `${months[0]}-01` : seasonStart;

  const rows = await orm.Harvest.where((h) => h.harvestedOn.gte(since))
    .orderBy((h) => h.harvestedOn.desc())
    .all();

  const season = rows.filter((r) => r.harvestedOn >= seasonStart);
  const crops = new Map<string, { crop: string; cropEs: string | null; pounds: number }>();
  for (const r of season) {
    const key = r.crop.trim().toLowerCase();
    const entry = crops.get(key) ?? { crop: r.crop.trim(), cropEs: r.cropEs, pounds: 0 };
    entry.pounds += r.pounds;
    entry.cropEs ??= r.cropEs;
    crops.set(key, entry);
  }

  return {
    seasonTotal: round1(season.reduce((s, r) => s + r.pounds, 0)),
    thisMonth: round1(
      rows.filter((r) => r.harvestedOn.startsWith(today.slice(0, 7))).reduce((s, r) => s + r.pounds, 0),
    ),
    byCrop: [...crops.values()]
      .map((c) => ({ ...c, pounds: round1(c.pounds) }))
      .sort((a, b) => b.pounds - a.pounds),
    byMonth: months.map((month) => ({
      month,
      pounds: round1(
        rows.filter((r) => r.harvestedOn.startsWith(month)).reduce((s, r) => s + r.pounds, 0),
      ),
    })),
    recent: rows.slice(0, 8).map((r) => ({
      id: r.id,
      crop: r.crop,
      cropEs: r.cropEs,
      pounds: r.pounds,
      harvestedOn: r.harvestedOn,
      createdAt: r.createdAt.toISOString(),
    })),
  };
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
