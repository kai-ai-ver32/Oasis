"use client";

import Link from "next/link";
import { ArrowRight, Clock, Droplets, HeartHandshake, ListChecks, Sprout } from "lucide-react";
import { AreaChart } from "@/components/tremor/AreaChart";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { StatusPill } from "@/components/oasis/status";
import { beds, initialObservations, moistureSeries } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";

const copy = {
  greeting: { en: "Welcome back!", es: "¡Bienvenido de nuevo!" },
  greetingSub: { en: "Here's how the garden is doing today.", es: "Así está el jardín hoy." },
  health: { en: "Garden Health", es: "Salud del Jardín" },
  healthSub: { en: "3 beds healthy · 1 needs water", es: "3 camas saludables · 1 necesita agua" },
  tasks: { en: "Today's Tasks", es: "Tareas de Hoy" },
  tasksSub: { en: "1 marked “do first”", es: "1 marcada como “primero”" },
  volunteer: { en: "Volunteer Time", es: "Tiempo de Voluntariado" },
  hoursWeek: { en: "hours this week", es: "horas esta semana" },
  shared: { en: "Shared with families", es: "Compartido con familias" },
  lbsMonth: { en: "lbs this month", es: "lbs este mes" },
  moistureTitle: { en: "Soil moisture by bed", es: "Humedad del suelo por cama" },
  moistureSub: {
    en: "Last 24 hours · updated 12 min ago",
    es: "Últimas 24 horas · actualizado hace 12 min",
  },
  bed: { en: "Bed", es: "Cama" },
  moisture: { en: "Moisture", es: "Humedad" },
  recent: { en: "Recent observations", es: "Observaciones recientes" },
  viewAll: { en: "View all", es: "Ver todo" },
};

export default function DashboardPage() {
  const { t, lang } = useLang();

  const stats = [
    { href: "/garden", label: copy.health, value: "8/10", unit: null, sub: copy.healthSub, icon: Sprout },
    { href: "/tasks", label: copy.tasks, value: "3", unit: null, sub: copy.tasksSub, icon: ListChecks },
    { href: "/volunteering", label: copy.volunteer, value: "8", unit: copy.hoursWeek, sub: null, icon: Clock },
    { href: "/contributions", label: copy.shared, value: "10", unit: copy.lbsMonth, sub: null, icon: HeartHandshake },
  ];

  const moistureKey = t(copy.moisture);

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

        <SoftCard className="flex flex-col p-6">
          <h3 className="text-lg font-bold">{t(copy.recent)}</h3>
          <ul className="mt-4 flex-1 space-y-3">
            {initialObservations.slice(0, 4).map((o) => (
              <li key={o.id} className="rounded-xl bg-muted/60 p-3">
                <p className="flex items-center gap-2 font-bold">
                  <Sprout className="size-4" aria-hidden />
                  {t(o.plant)}
                </p>
                <p className="text-sm">{t(o.title)}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t(o.time)} · {o.author}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/observations"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium hover:underline"
          >
            {t(copy.viewAll)} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </SoftCard>
      </div>
    </PageShell>
  );
}
