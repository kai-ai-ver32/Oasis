import { listAllVolunteerEntries } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { gardenDay } from "@/lib/data/dates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Every logged volunteer shift as a CSV file. Logged-in accounts only. */
export async function GET() {
  if (!(await getMember())) {
    return Response.json({ error: "Not signed in" }, { status: 401 });
  }
  const rows = await listAllVolunteerEntries();
  const cell = (value: string | number) => {
    let s = String(value);
    // stop spreadsheets from treating text as a formula
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replaceAll('"', '""')}"`;
  };
  const csv = [
    ["date", "name", "hours", "activity"],
    ...rows.map((r) => [r.workedOn, r.name, r.hours, r.activity]),
  ]
    .map((r) => r.map(cell).join(","))
    .join("\r\n");

  return new Response(`﻿${csv}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="oasis-volunteer-hours-${gardenDay()}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
