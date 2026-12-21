"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DeleteButton } from "@/components/oasis/delete-button";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { deleteVolunteerEntry, logVolunteerHours } from "@/lib/actions/volunteering";
import { formatDay, localToday } from "@/lib/format";
import { pick, type MemberRole, type VolunteerItem } from "@/lib/garden-types";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";

const copy = {
  total: { en: "Total Volunteer Time", es: "Tiempo Total de Voluntariado" },
  thisWeek: { en: "in the last 7 days", es: "en los últimos 7 días" },
  hour: { en: "hour", es: "hora" },
  hours: { en: "hours", es: "horas" },
  add: { en: "Add hours", es: "Agregar horas" },
  formTitle: { en: "Log your volunteer shift", es: "Registra tu turno de voluntariado" },
  formDesc: { en: "Quick form — takes less than a minute.", es: "Formulario rápido: toma menos de un minuto." },
  name: { en: "Name", es: "Nombre" },
  time: { en: "Time spent (hours)", es: "Tiempo dedicado (horas)" },
  what: { en: "What did you do?", es: "¿Qué hiciste?" },
  whatPh: { en: "e.g. Watered Beds 1 & 2, pulled weeds", es: "ej. Regué las camas 1 y 2, quité maleza" },
  date: { en: "Date", es: "Fecha" },
  export: { en: "Export CSV", es: "Exportar CSV" },
  empty: { en: "No hours logged yet. Add the first shift!", es: "Todavía no hay horas registradas. ¡Agrega el primer turno!" },
};

function fmtHours(h: number, t: ReturnType<typeof useLang>["t"]) {
  return `${h} ${h === 1 ? t(copy.hour) : t(copy.hours)}`;
}

export function VolunteeringView({
  entries,
  weekHours,
  role,
}: {
  entries: VolunteerItem[];
  weekHours: number;
  role: MemberRole;
}) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", hours: "1", activity: "", workedOn: "" });
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const hours = Number(draft.hours);
    if (!draft.name.trim() || !draft.activity.trim() || !(hours > 0) || saving) return;
    setSaving(true);
    const result = await logVolunteerHours({ ...draft, hours, workedOn: draft.workedOn || localToday() }).catch(
      () => ({ ok: false as const, error: "Couldn't reach the server. Please try again." }),
    );
    setSaving(false);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(t(common.saved));
    setDraft({ name: "", hours: "1", activity: "", workedOn: "" });
    setOpen(false);
  }

  return (
    <PageShell className="max-w-5xl pt-12">
      <SoftCard className="relative z-10 flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8">
        <div>
          <p className="text-lg">{t(copy.total)}</p>
          <p className="text-5xl font-bold">{fmtHours(weekHours, t)}</p>
          <p className="text-sm text-muted-foreground">{t(copy.thisWeek)}</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              className="h-14 rounded-2xl px-8 text-xl font-bold shadow-soft"
            >
              <Plus className="size-5" aria-hidden /> {t(copy.add)}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={submit} className="space-y-4">
              <DialogHeader>
                <DialogTitle>{t(copy.formTitle)}</DialogTitle>
                <DialogDescription>{t(copy.formDesc)}</DialogDescription>
              </DialogHeader>
              <div className="space-y-2">
                <Label htmlFor="v-name">{t(copy.name)}</Label>
                <Input
                  id="v-name"
                  required
                  autoComplete="name"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-date">{t(copy.date)}</Label>
                <Input
                  id="v-date"
                  type="date"
                  max={localToday()}
                  value={draft.workedOn || localToday()}
                  onChange={(e) => setDraft({ ...draft, workedOn: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-hours">{t(copy.time)}</Label>
                <Input
                  id="v-hours"
                  type="number"
                  min="0.25"
                  max="24"
                  step="0.25"
                  required
                  value={draft.hours}
                  onChange={(e) => setDraft({ ...draft, hours: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-what">{t(copy.what)}</Label>
                <Textarea
                  id="v-what"
                  required
                  rows={3}
                  placeholder={t(copy.whatPh)}
                  value={draft.activity}
                  onChange={(e) => setDraft({ ...draft, activity: e.target.value })}
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    {t(common.cancel)}
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={saving}>
                  {saving ? t(common.saving) : t(common.save)}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </SoftCard>

      <SoftCard className="mx-3 -mt-2 rounded-t-none px-6 pt-6 pb-4 sm:mx-5">
        {entries.length === 0 && <p className="py-8 text-center text-muted-foreground">{t(copy.empty)}</p>}
        <ul className="divide-y divide-border/60">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-lg">{pick(lang, entry.activity, entry.activityEs)}</p>
                <p className="text-sm text-muted-foreground">
                  {entry.name} · {formatDay(entry.workedOn, lang)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <p className="text-lg">{fmtHours(entry.hours, t)}</p>
                {role === "admin" && (
                  <DeleteButton
                    label={`${entry.name} · ${formatDay(entry.workedOn, lang)} · ${fmtHours(entry.hours, t)}`}
                    onDelete={() => deleteVolunteerEntry(entry.id)}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="flex justify-end pt-2">
          {/* downloads every entry, not just the ones listed here */}
          <Button variant="ghost" size="sm" asChild>
            <a href="/api/volunteering/export" download>
              <Download aria-hidden /> {t(copy.export)}
            </a>
          </Button>
        </div>
      </SoftCard>
    </PageShell>
  );
}
