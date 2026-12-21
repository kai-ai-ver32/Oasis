"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, Droplets, Lightbulb, Printer, Shovel, Sprout, Sun, Thermometer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressCircle } from "@/components/tremor/ProgressCircle";
import { PlantPhoto } from "@/components/oasis/plant-photo";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { StatusPill } from "@/components/oasis/status";
import type { PlantNote } from "@/lib/data/garden";
import { formatWhen } from "@/lib/format";
import { pick } from "@/lib/garden-types";
import { getBed, getPlant } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";

const copy = {
  back: { en: "Our Garden", es: "Nuestro Jardín" },
  passport: { en: "Plant Passport", es: "Pasaporte de Planta" },
  bed: { en: "Bed", es: "Cama" },
  plants: { en: "plants", es: "plantas" },
  care: { en: "How to take care of me", es: "Cómo cuidarme" },
  water: { en: "Water", es: "Agua" },
  sun: { en: "Sun", es: "Sol" },
  soil: { en: "Soil", es: "Tierra" },
  harvest: { en: "Harvest", es: "Cosecha" },
  funFact: { en: "Fun fact", es: "Dato curioso" },
  rightNow: { en: "Right now in this bed", es: "Ahora mismo en esta cama" },
  moisture: { en: "Soil moisture", es: "Humedad del suelo" },
  temp: { en: "Soil temperature", es: "Temperatura del suelo" },
  light: { en: "Sunlight", es: "Luz solar" },
  qrTitle: { en: "Garden QR code", es: "Código QR del jardín" },
  qrSub: {
    en: "Print and place this by the bed so volunteers and students can scan to open this page.",
    es: "Imprímelo y colócalo junto a la cama para que voluntarios y estudiantes lo escaneen y abran esta página.",
  },
  print: { en: "Print QR code", es: "Imprimir código QR" },
  notes: { en: "Recent notes", es: "Notas recientes" },
  noNotes: {
    en: "No notes about this plant yet. Volunteers add them on the Observations page.",
    es: "Todavía no hay notas sobre esta planta. Los voluntarios las agregan en la página de Observaciones.",
  },
};

const subscribe = () => () => {};

export function PlantPassport({ slug, notes }: { slug: string; notes: PlantNote[] }) {
  const { t, lang } = useLang();
  const plant = getPlant(slug)!;
  const bed = getBed(plant.bed);
  const url = useSyncExternalStore(
    subscribe,
    () => window.location.href,
    () => `https://oasis-garden.vercel.app/garden/${slug}`,
  );

  const careTabs = [
    { key: "water", icon: Droplets, label: copy.water, body: plant.care.water },
    { key: "sun", icon: Sun, label: copy.sun, body: plant.care.sun },
    { key: "soil", icon: Shovel, label: copy.soil, body: plant.care.soil },
    { key: "harvest", icon: Sprout, label: copy.harvest, body: plant.care.harvest },
  ] as const;

  return (
    <PageShell className="space-y-6">
      <Link
        href="/garden"
        data-print-hide
        className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden /> {t(copy.back)}
      </Link>

      <SoftCard className="overflow-hidden" data-print-hide>
        <div className="grid md:grid-cols-2">
          <PlantPhoto plant={plant} className="min-h-64" />
          <div className="flex flex-col justify-center gap-3 p-8">
            <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
              {t(copy.passport)}
            </p>
            <h2 className="text-5xl font-bold">{t(plant.name)}</h2>
            <p className="text-muted-foreground">
              {t(copy.bed)} {plant.bed} · {plant.count} {t(copy.plants)}
            </p>
            <p className="text-lg leading-relaxed">{t(plant.intro)}</p>
          </div>
        </div>
      </SoftCard>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2" data-print-hide>
          <SoftCard className="p-6">
            <h3 className="text-xl font-bold">{t(copy.care)}</h3>
            <Tabs defaultValue="water" className="mt-4">
              <TabsList className="h-auto w-full flex-wrap bg-accent p-1">
                {careTabs.map((c) => (
                  <TabsTrigger key={c.key} value={c.key} className="gap-1.5 py-2 text-sm">
                    <c.icon className="size-4" aria-hidden />
                    {t(c.label)}
                  </TabsTrigger>
                ))}
              </TabsList>
              {careTabs.map((c) => (
                <TabsContent key={c.key} value={c.key} className="pt-4 text-lg leading-relaxed">
                  {t(c.body)}
                </TabsContent>
              ))}
            </Tabs>
            <div className="mt-6 flex gap-3 rounded-xl bg-amber-50 p-4 text-amber-900">
              <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden />
              <p>
                <span className="font-bold">{t(copy.funFact)}: </span>
                {t(plant.funFact)}
              </p>
            </div>
          </SoftCard>

          <SoftCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">{t(copy.rightNow)}</h3>
              <StatusPill status={bed.status} />
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div className="flex items-center gap-4">
                <ProgressCircle value={bed.moisture} max={60} radius={34} strokeWidth={7}>
                  <span className="text-sm font-bold">{bed.moisture}%</span>
                </ProgressCircle>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Droplets className="size-4" aria-hidden /> {t(copy.moisture)}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Thermometer className="size-4" aria-hidden /> {t(copy.temp)}
                </p>
                <p className="text-3xl font-bold">{bed.temperature}°F</p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Sun className="size-4" aria-hidden /> {t(copy.light)}
                </p>
                <p className="text-3xl font-bold">{bed.light}%</p>
              </div>
            </div>
          </SoftCard>

          <SoftCard className="p-6">
            <h3 className="text-xl font-bold">{t(copy.notes)}</h3>
            <ul className="mt-4 space-y-3">
              {notes.length === 0 && <li className="text-sm text-muted-foreground">{t(copy.noNotes)}</li>}
              {notes.map((o) => (
                <li key={o.id} className="rounded-xl bg-muted/60 p-4">
                  <p className="font-bold">{pick(lang, o.title, o.titleEs)}</p>
                  {o.note && <p className="text-sm text-muted-foreground">{pick(lang, o.note, o.noteEs)}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatWhen(o.createdAt, lang)}
                    {o.author && ` · ${o.author}`}
                  </p>
                </li>
              ))}
            </ul>
          </SoftCard>
        </div>

        <SoftCard className="flex h-fit flex-col items-center gap-4 p-6 text-center print:shadow-none">
          <h3 className="text-xl font-bold">{t(copy.qrTitle)}</h3>
          <div className="rounded-2xl bg-white p-4 ring-1 ring-border">
            <QRCodeSVG value={url} size={180} fgColor="#285943" level="M" />
          </div>
          <p className="font-bold">
            {t(plant.name)} · {t(copy.bed)} {plant.bed}
          </p>
          <p className="text-sm text-muted-foreground" data-print-hide>
            {t(copy.qrSub)}
          </p>
          <Button onClick={() => window.print()} className="w-full" data-print-hide>
            <Printer aria-hidden /> {t(copy.print)}
          </Button>
        </SoftCard>
      </div>
    </PageShell>
  );
}
