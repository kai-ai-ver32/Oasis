/**
 * Date formatting for the garden pages. Everything is shown in New York time
 * (the garden is in Paterson, NJ), which also keeps the server render and
 * the browser render identical.
 */
import type { Lang } from "@/lib/i18n";

const TZ = "America/New_York";
const locale = (lang: Lang) => (lang === "es" ? "es-US" : "en-US");

function dayKey(date: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

/** "Today at 9:15 AM", "Yesterday at 4:30 PM", or "Dec 3 at 9:15 AM". */
export function formatWhen(iso: string, lang: Lang, now = new Date()) {
  const date = new Date(iso);
  const time = new Intl.DateTimeFormat(locale(lang), { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(date);
  const key = dayKey(date);
  const today = dayKey(now);
  const yesterday = dayKey(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  if (key === today) return lang === "es" ? `Hoy a las ${time}` : `Today at ${time}`;
  if (key === yesterday) return lang === "es" ? `Ayer a las ${time}` : `Yesterday at ${time}`;
  const day = new Intl.DateTimeFormat(locale(lang), { timeZone: TZ, month: "short", day: "numeric" }).format(date);
  return lang === "es" ? `${day} a las ${time}` : `${day} at ${time}`;
}

/** "Mon, Dec 21" for a "2026-12-21" calendar day. */
export function formatDay(day: string, lang: Lang) {
  return new Intl.DateTimeFormat(locale(lang), {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(`${day}T12:00:00Z`));
}

/** "Dec" for "2026-12". */
export function formatMonth(month: string, lang: Lang) {
  return new Intl.DateTimeFormat(locale(lang), { timeZone: "UTC", month: "short" }).format(
    new Date(`${month}-15T12:00:00Z`),
  );
}

/** Today's calendar day in the browser, "2026-12-21", for date inputs. */
export function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
