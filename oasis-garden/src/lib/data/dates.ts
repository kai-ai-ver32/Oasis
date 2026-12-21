/**
 * Calendar-day helpers. The garden is in Paterson, NJ, so "today", "this week"
 * and "this month" follow New York time no matter where the server runs.
 */
export const GARDEN_TIME_ZONE = "America/New_York";

/** "2026-12-21" for the given moment in garden time. */
export function gardenDay(date = new Date()) {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: GARDEN_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Adds (or subtracts) whole days to a "YYYY-MM-DD" string. */
export function addDays(day: string, days: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** "2026-12" months, oldest first, ending with the month of `day`. */
export function lastMonths(day: string, count: number) {
  const [y, m] = day.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - (count - 1 - i), 1));
    return d.toISOString().slice(0, 7);
  });
}

export const isDay = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
