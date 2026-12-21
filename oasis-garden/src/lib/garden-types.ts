/**
 * Plain, serializable shapes that server pages hand to client components.
 * Dates are ISO strings ("2026-12-21T15:04:05.000Z") or calendar days
 * ("2026-12-21") so they survive the server → client boundary.
 *
 * `...Es` fields hold an optional Spanish version of user text; use `pick()`
 * to choose the right one for the current language.
 */
import type { Lang } from "@/lib/i18n";

export type MemberRole = "admin" | "user";

export type BedId = 1 | 2 | 3 | 4;
export type TaskPriority = "normal" | "high";
export type ObservationStage = "seed" | "growth" | "harvest";

export type TaskItem = {
  id: string;
  title: string;
  titleEs: string | null;
  beds: BedId[];
  priority: TaskPriority;
  done: boolean;
  completedBy: string | null;
  completedAt: string | null;
  auto: boolean;
  photoUrl: string | null;
  createdAt: string;
};

export type ObservationItem = {
  id: string;
  stage: ObservationStage;
  plant: string;
  plantEs: string | null;
  title: string;
  titleEs: string | null;
  note: string;
  noteEs: string | null;
  tags: string[];
  tagsEs: string[];
  author: string;
  photoUrl: string | null;
  createdAt: string;
};

export type GalleryItem = {
  /** "gallery:<id>" or "observation:<id>" */
  key: string;
  id: string;
  source: "gallery" | "observation";
  caption: string;
  captionEs: string | null;
  photoUrl: string;
  createdAt: string;
};

export type VolunteerItem = {
  id: string;
  name: string;
  activity: string;
  activityEs: string | null;
  hours: number;
  workedOn: string;
  createdAt: string;
};

export type HarvestItem = {
  id: string;
  crop: string;
  cropEs: string | null;
  pounds: number;
  harvestedOn: string;
  createdAt: string;
};

/** What every server action returns, so forms can show a toast. */
export type ActionResult = { ok: true } | { ok: false; error: string };

/** Spanish text when we have it, otherwise the original. */
export function pick(lang: Lang, en: string, es: string | null | undefined) {
  return lang === "es" && es ? es : en;
}
