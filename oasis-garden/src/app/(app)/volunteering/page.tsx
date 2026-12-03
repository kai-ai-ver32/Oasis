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
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { initialVolunteerLog, type VolunteerEntry } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";

const copy = {
  total: { en: "Total Volunteer Time", es: "Tiempo Total de Voluntariado" },
  thisWeek: { en: "this week", es: "esta semana" },
  hour: { en: "hour", es: "hora" },
  hours: { en: "hours", es: "horas" },
  add: { en: "Add hours", es: "Agregar horas" },
  formTitle: { en: "Log your volunteer shift", es: "Registra tu turno de voluntariado" },
  formDesc: { en: "Quick form — takes less than a minute.", es: "Formulario rápido: toma menos de un minuto." },
  name: { en: "Name", es: "Nombre" },
  time: { en: "Time spent (hours)", es: "Tiempo dedicado (horas)" },
  what: { en: "What did you do?", es: "¿Qué hiciste?" },
  whatPh: { en: "e.g. Watered Beds 1 & 2, pulled weeds", es: "ej. Regué las camas 1 y 2, quité maleza" },
  export: { en: "Export CSV", es: "Exportar CSV" },
  today: { en: "Today", es: "Hoy" },
};

function fmtHours(h: number, t: ReturnType<typeof useLang>["t"]) {
  return `${h} ${h === 1 ? t(copy.hour) : t(copy.hours)}`;
}

export default function VolunteeringPage() {
  const { t } = useLang();
  const [log, setLog] = useState<VolunteerEntry[]>(initialVolunteerLog);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", hours: "1", activity: "" });
  const total = log.reduce((sum, e) => sum + e.hours, 0);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const hours = Number(draft.hours);
    if (!draft.name.trim() || !draft.activity.trim() || !(hours > 0)) return;
    setLog((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: draft.name,
        activity: { en: draft.activity, es: draft.activity },
        hours,
        date: copy.today,
      },
    ]);
    setDraft({ name: "", hours: "1", activity: "" });
    setOpen(false);
    toast.success(t(common.prototypeToast));
  }

  return (
    <PageShell className="max-w-5xl pt-12">
      <SoftCard className="relative z-10 flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8">
        <div>
          <p className="text-lg">{t(copy.total)}</p>
          <p className="text-5xl font-bold">{fmtHours(total, t)}</p>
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
                <Label htmlFor="v-hours">{t(copy.time)}</Label>
                <Input
                  id="v-hours"
                  type="number"
                  min="0.25"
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
                <Button type="submit">{t(common.save)}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </SoftCard>

      <SoftCard className="mx-3 -mt-2 rounded-t-none px-6 pt-6 pb-4 sm:mx-5">
        <ul className="divide-y divide-border/60">
          {log.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-lg">{t(entry.activity)}</p>
                <p className="text-sm text-muted-foreground">
                  {entry.name} · {t(entry.date)}
                </p>
              </div>
              <p className="shrink-0 text-lg">{fmtHours(entry.hours, t)}</p>
            </li>
          ))}
        </ul>
        <div className="flex justify-end pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const rows = [
                ["name", "activity", "hours", "date"],
                ...log.map((e) => [e.name, t(e.activity), String(e.hours), t(e.date)]),
              ];
              const csv = rows
                .map((r) => r.map((c) => `"${c.replaceAll('"', '""')}"`).join(","))
                .join("\n");
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
              a.download = "volunteer-hours.csv";
              a.click();
              URL.revokeObjectURL(a.href);
            }}
          >
            <Download aria-hidden /> {t(copy.export)}
          </Button>
        </div>
      </SoftCard>
    </PageShell>
  );
}
