"use client";

import Link from "next/link";
import { ArrowRight, Circle, Clock, Droplets, HeartHandshake, ListChecks, Sprout } from "lucide-react";
import { AreaChart } from "@/components/tremor/AreaChart";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { StatusPill } from "@/components/oasis/status";
import { pick, type TaskItem } from "@/lib/garden-types";
import { beds, moistureSeries } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";

const copy = {
  greeting: { en: "Welcome back!", es: "¡Bienvenido de nuevo!" },
  greetingSub: { en: "Here's how the garden is doing today.", es: "Así está el jardín hoy." },
  health: { en: "Garden Health", es: "Salud del Jardín" },
  healthSub: { en: "3 beds healthy · 1 needs water", es: "3 camas saludables · 1 necesita agua" },
  tasks: { en: "Open Tasks", es: "Tareas Pendientes" },
  tasksSubOne: { en: "1 marked “do first”", es: "1 marcada como “primero”" },
  tasksSubMany: { en: "{n} marked “do first”", es: "{n} marcadas como “primero”" },
  tasksSubNone: { en: "Nothing urgent", es: "Nada urgente" },
  volunteer: { en: "Volunteer Time", es: "Tiempo de Voluntariado" },
  hoursWeek: { en: "hours in the last 7 days", es: "horas en los últimos 7 días" },
  shared: { en: "Shared with families", es: "Compartido con familias" },
  lbsMonth: { en: "lbs this month", es: "lbs este mes" },
  moistureTitle: { en: "Soil moisture by bed", es: "Humedad del suelo por cama" },
  moistureSub: {
    en: "Last 24 hours · updated 12 min ago",
    es: "Últimas 24 horas · actualizado hace 12 min",
  },
  bed: { en: "Bed", es: "Cama" },
  moisture: { en: "Moisture", es: "Humedad" },
  todo: { en: "To-do list", es: "Lista de pendientes" },
  todoSub: { en: "What still needs doing in the garden", es: "Lo que falta por hacer en el jardín" },
  doFirst: { en: "Do first", es: "Primero" },
  general: { en: "General", es: "General" },
  beds: { en: "Beds", es: "Camas" },
  goToTasks: { en: "Go to tasks", es: "Ir a tareas" },
  viewAll: { en: "View all", es: "Ver todo" },
  allDone: { en: "Nothing left to do. Nice work! 🌱", es: "No queda nada por hacer. ¡Buen trabajo! 🌱" },
  more: { en: "+ {n} more", es: "+ {n} más" },
};

const PREVIEW_TASKS = 5;

export function DashboardView({
  openTasks,
  weekHours,
  lbsThisMonth,
}: {
  openTasks: TaskItem[];
  weekHours: number;
  lbsThisMonth: number;
}) {
  const { t, lang } = useLang();
  const urgent = openTasks.filter((task) => task.priority === "high").length;
  const tasksSub =
    urgent === 0
      ? copy.tasksSubNone
      : urgent === 1
        ? copy.tasksSubOne
        : { en: copy.tasksSubMany.en.replace("{n}", String(urgent)), es: copy.tasksSubMany.es.replace("{n}", String(urgent)) };

  const stats = [
    { href: "/garden", label: copy.health, value: "8/10", unit: null, sub: copy.healthSub, icon: Sprout },
    { href: "/tasks", label: copy.tasks, value: String(openTasks.length), unit: null, sub: tasksSub, icon: ListChecks },
    { href: "/volunteering", label: copy.volunteer, value: String(weekHours), unit: copy.hoursWeek, sub: null, icon: Clock },
    { href: "/contributions", label: copy.shared, value: String(lbsThisMonth), unit: copy.lbsMonth, sub: null, icon: HeartHandshake },
  ];

  const moistureKey = t(copy.moisture);
  const preview = openTasks.slice(0, PREVIEW_TASKS);

  return (
    <PageShell className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{t(copy.greeting)}</h2>
        <p className="text-muted-foreground">{t(copy.greetingSub)}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {stats.map((s) => (
          <Link key={s.href} href={s.href} className="group rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
            <SoftCard className="flex h-full items-start justify-between p-6 transition-shadow group-hover:shadow-md">
              <div>
                <p className="text-lg font-medium">{t(s.label)}</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-bold tracking-tight">{s.value}</span>
                  {s.unit && <span className="text-base text-muted-foreground">{t(s.unit)}</span>}
                </p>
                {s.sub && <p className="mt-1 text-sm text-muted-foreground">{t(s.sub)}</p>}
              </div>
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
                <s.icon className="size-5" aria-hidden />
              </span>
            </SoftCard>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SoftCard className="p-6 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <Droplets className="size-5" aria-hidden />
                {t(copy.moistureTitle)}
              </h3>
              <p className="text-sm text-muted-foreground">{t(copy.moistureSub)}</p>
            </div>
            <Link href="/sensors" className="shrink-0 text-sm font-medium text-primary hover:underline">
              {t(copy.viewAll)}
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {beds.map((bed) => {
              const data = moistureSeries(bed.id, "24h", lang).map((d) => ({
                time: d.time,
                [moistureKey]: d.Moisture,
              }));
              return (
                <div key={bed.id} className="rounded-xl border border-border/70 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold">
                        {t(copy.bed)} {bed.id}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">{t(bed.crops)}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="text-2xl font-bold">{bed.moisture}%</p>
                      <StatusPill status={bed.status} className="mt-1" />
                    </div>
                  </div>
                  <AreaChart
                    className="mt-3 h-16"
                    data={data}
                    index="time"
                    categories={[moistureKey]}
                    colors={["water"]}
                    showXAxis={false}
                    showYAxis={false}
                    showGridLines={false}
                    showLegend={false}
                    valueFormatter={(v) => `${v}%`}
                    minValue={0}
                    maxValue={60}
                  />
                </div>
              );
            })}
          </div>
        </SoftCard>

        {/* Read-only preview of the to-do list — the whole card opens the Tasks page. */}
        <Link
          href="/tasks"
          className="group rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <SoftCard className="flex h-full flex-col p-6 transition-shadow group-hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <ListChecks className="size-5" aria-hidden />
                  {t(copy.todo)}
                </h3>
                <p className="text-sm text-muted-foreground">{t(copy.todoSub)}</p>
              </div>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-sm font-bold text-amber-800">
                {openTasks.length}
              </span>
            </div>
            {openTasks.length === 0 && <p className="mt-6 flex-1 text-muted-foreground">{t(copy.allDone)}</p>}
            <ul className="mt-4 flex-1 space-y-3">
              {preview.map((task) => (
                <li key={task.id} className="flex items-start gap-3 rounded-xl bg-muted/60 p-3">
                  <Circle className="mt-0.5 size-5 shrink-0 text-primary/40" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-bold">{pick(lang, task.title, task.titleEs)}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {task.priority === "high" && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">
                          {t(copy.doFirst)}
                        </span>
                      )}
                      {task.beds.length === 0
                        ? t(copy.general)
                        : `${task.beds.length === 1 ? t(copy.bed) : t(copy.beds)} ${task.beds.join(" & ")}`}
                    </p>
                  </div>
                </li>
              ))}
              {openTasks.length > PREVIEW_TASKS && (
                <li className="px-3 text-sm text-muted-foreground">
                  {t(copy.more).replace("{n}", String(openTasks.length - PREVIEW_TASKS))}
                </li>
              )}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium group-hover:underline">
              {t(copy.goToTasks)} <ArrowRight className="size-4" aria-hidden />
            </span>
          </SoftCard>
        </Link>
      </div>
    </PageShell>
  );
}
