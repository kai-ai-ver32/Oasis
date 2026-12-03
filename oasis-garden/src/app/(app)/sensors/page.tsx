"use client";

import { useState } from "react";
import { Droplets, Radio, Sprout, Sun, Thermometer } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { AreaChart } from "@/components/tremor/AreaChart";
import { BarChart } from "@/components/tremor/BarChart";
import { Tracker } from "@/components/tremor/Tracker";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { StatusPill, statusMeta } from "@/components/oasis/status";
import {
  beds,
  getBed,
  lightDaily,
  moistureSeries,
  repotHistory,
  repotStatus,
  temperatureSeries,
  type SensorRange,
} from "@/lib/mock-data";
import { useLang, type Localized } from "@/lib/i18n";
import { common } from "@/lib/nav";

const copy = {
  monitoring: { en: "Which bed are you monitoring?", es: "¿Qué cama estás revisando?" },
  lastReading: {
    en: "Last reading 12 min ago · sensors report every 30 min",
    es: "Última lectura hace 12 min · los sensores reportan cada 30 min",
  },
  moisture: { en: "Soil Moisture", es: "Humedad del Suelo" },
  moistureKey: { en: "Moisture", es: "Humedad" },
  moistureHint: {
    en: "Water when it drops below 30%. Ideal range is 30–50%.",
    es: "Riega cuando baje de 30%. El rango ideal es 30–50%.",
  },
  temperature: { en: "Soil Temperature", es: "Temperatura del Suelo" },
  tempKey: { en: "Temperature", es: "Temperatura" },
  sunlight: { en: "Sunlight", es: "Luz Solar" },
  sunKey: { en: "Sun hours", es: "Horas de sol" },
  sunToday: { en: "of full sun right now", es: "de sol pleno ahora" },
  sunny: { en: "Sunny", es: "Soleado" },
  partly: { en: "Partly sunny", es: "Parcialmente soleado" },
  shady: { en: "Shady", es: "Sombreado" },
  sunWeek: { en: "Hours of strong sun · last 7 days", es: "Horas de sol fuerte · últimos 7 días" },
  repot: { en: "Repot Alert", es: "Alerta de Trasplante" },
  repotExplain: {
    en: "When roots fill the bed, soil dries out faster. We track how quickly moisture drops after watering.",
    es: "Cuando las raíces llenan la cama, la tierra se seca más rápido. Medimos qué tan rápido baja la humedad después de regar.",
  },
  dryingRate: { en: "Drying rate", es: "Velocidad de secado" },
  perHour: { en: "% per hour", es: "% por hora" },
  repotGood: { en: "Plenty of room to grow", es: "Mucho espacio para crecer" },
  repotWarning: { en: "Getting crowded — check roots soon", es: "Se está llenando: revisa las raíces pronto" },
  repotCritical: { en: "Time to repot or thin plants", es: "Hora de trasplantar o aclarar plantas" },
  last14: { en: "Last 14 days", es: "Últimos 14 días" },
  daysAgo: { en: "days ago", es: "días atrás" },
};

const repotMessages: Record<string, Localized> = {
  good: copy.repotGood,
  warning: copy.repotWarning,
  critical: copy.repotCritical,
};

export default function SensorsPage() {
  const { t, lang } = useLang();
  const [bedId, setBedId] = useState("1");
  const [range, setRange] = useState<SensorRange>("24h");
  const bed = getBed(Number(bedId));

  const moistureKey = t(copy.moistureKey);
  const tempKey = t(copy.tempKey);
  const sunKey = t(copy.sunKey);

  const moisture = moistureSeries(bed.id, range, lang).map((d) => ({ time: d.time, [moistureKey]: d.Moisture }));
  const temperature = temperatureSeries(bed.id, range, lang).map((d) => ({ time: d.time, [tempKey]: d.Temperature }));
  const light = lightDaily(bed.id, lang).map((d) => ({ day: d.day, [sunKey]: d.Sunlight }));
  const repot = repotStatus(bed.id);
  const tracker = repotHistory(bed.id).map((d) => ({
    key: d.day,
    color: statusMeta[d.status].tracker,
    tooltip: `${d.day} ${t(copy.daysAgo)} · ${d.rate}${t(copy.perHour)} · ${t(statusMeta[d.status].label)}`,
  }));

  const sunLevel = bed.light >= 75 ? copy.sunny : bed.light >= 60 ? copy.partly : copy.shady;
  const sunSize = 48 + Math.round((bed.light / 100) * 48);

  const rangeToggle = (
    <ToggleGroup
      type="single"
      value={range}
      onValueChange={(v) => v && setRange(v as SensorRange)}
      className="rounded-lg bg-accent p-0.5"
      aria-label="Time range"
    >
      {(["24h", "7d"] as const).map((r) => (
        <ToggleGroupItem
          key={r}
          value={r}
          className="h-7 rounded-md px-3 text-xs font-bold data-[state=on]:bg-white data-[state=on]:shadow-sm"
        >
          {r === "24h" ? "24h" : lang === "es" ? "7 días" : "7 days"}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );

  return (
    <PageShell className="space-y-6">
      {/* Filter row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium">{t(copy.monitoring)}</p>
          <Select value={bedId} onValueChange={setBedId}>
            <SelectTrigger className="h-11 w-72 bg-white text-base shadow-soft">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {beds.map((b) => (
                <SelectItem key={b.id} value={String(b.id)}>
                  {t(common.bed)} {b.id} — {t(b.crops)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Radio className="size-4 animate-pulse text-emerald-600" aria-hidden />
            {t(copy.lastReading)}
          </p>
          {rangeToggle}
        </div>
      </div>

      {/* Moisture */}
      <SoftCard className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-medium">
              <Droplets className="size-5" aria-hidden /> {t(copy.moisture)}
            </h2>
            <p className="mt-1 flex items-baseline gap-3">
              <span className="text-4xl font-bold">{bed.moisture}%</span>
              <StatusPill status={bed.status} />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{t(copy.moistureHint)}</p>
          </div>
        </div>
        <AreaChart
          className="mt-4 h-56"
          data={moisture}
          index="time"
          categories={[moistureKey]}
          colors={["water"]}
          valueFormatter={(v) => `${v}%`}
          showLegend={false}
          minValue={0}
          maxValue={60}
          yAxisWidth={44}
        />
      </SoftCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Temperature */}
        <SoftCard className="p-6">
          <h2 className="flex items-center gap-2 text-lg font-medium">
            <Thermometer className="size-5" aria-hidden /> {t(copy.temperature)}
          </h2>
          <p className="mt-1 text-4xl font-bold">{bed.temperature}°F</p>
          <AreaChart
            className="mt-4 h-44"
            data={temperature}
            index="time"
            categories={[tempKey]}
            colors={["garden"]}
            valueFormatter={(v) => `${v}°F`}
            showLegend={false}
            autoMinValue
            yAxisWidth={48}
          />
        </SoftCard>

        {/* Sunlight */}
        <SoftCard className="p-6">
          <h2 className="flex items-center gap-2 text-lg font-medium">
            <Sun className="size-5" aria-hidden /> {t(copy.sunlight)}
          </h2>
          <div className="mt-2 flex items-center gap-4">
            <div className="grid size-24 place-items-center">
              <Sun
                className="animate-[spin_30s_linear_infinite] text-amber-500"
                style={{ width: sunSize, height: sunSize, opacity: 0.45 + bed.light / 200 }}
                strokeWidth={1.75}
                aria-hidden
              />
            </div>
            <div>
              <p className="text-4xl font-bold">{bed.light}%</p>
              <p className="text-sm text-muted-foreground">{t(copy.sunToday)}</p>
              <p className="font-bold">{t(sunLevel)}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{t(copy.sunWeek)}</p>
          <BarChart
            className="mt-2 h-28"
            data={light}
            index="day"
            categories={[sunKey]}
            colors={["sun"]}
            valueFormatter={(v) => `${v}h`}
            showLegend={false}
            showYAxis={false}
            showGridLines={false}
          />
        </SoftCard>
      </div>

      {/* Repot alert */}
      <SoftCard className="p-6">
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex items-center gap-5">
            {/* traffic light from the wireframe */}
            <div className="flex flex-col gap-2 rounded-2xl bg-primary p-2.5" aria-hidden>
              {(["critical", "warning", "good"] as const).map((s) => (
                <span
                  key={s}
                  className={`size-6 rounded-full ${statusMeta[s].dot} ${repot === s ? "opacity-100 ring-4 ring-white/40" : "opacity-20"}`}
                />
              ))}
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-lg font-medium">
                <Sprout className="size-5" aria-hidden /> {t(copy.repot)}
              </h2>
              <StatusPill status={repot} label={repotMessages[repot]} className="mt-2 text-sm" />
              <p className="mt-2 text-sm">
                {t(copy.dryingRate)}: <span className="font-bold">{bed.dryingRate}{t(copy.perHour)}</span>
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t(copy.repotExplain)}</p>
            <p className="mt-4 mb-1.5 text-xs font-medium text-muted-foreground">{t(copy.last14)}</p>
            <Tracker data={tracker} className="h-8" />
          </div>
        </div>
      </SoftCard>
    </PageShell>
  );
}
