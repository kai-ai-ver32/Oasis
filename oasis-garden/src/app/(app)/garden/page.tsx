"use client";

import Link from "next/link";
import { QrCode } from "lucide-react";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import { PageShell } from "@/components/oasis/page-shell";
import { plants } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";

const copy = {
  intro: {
    en: "Tap a crop to open its Plant Passport — care tips, live sensor data, and a printable QR code for the garden bed.",
    es: "Toca un cultivo para abrir su Pasaporte de Planta: consejos de cuidado, datos del sensor en vivo y un código QR para imprimir.",
  },
  plants: { en: "plants", es: "plantas" },
  lastHarvest: { en: "lbs last harvested", es: "lbs en la última cosecha" },
  bed: { en: "Bed", es: "Cama" },
};

export default function GardenPage() {
  const { t } = useLang();

  return (
    <PageShell>
      <p className="mb-6 max-w-2xl text-muted-foreground">{t(copy.intro)}</p>
      <div className="grid gap-8 sm:grid-cols-2">
        {plants.map((p) => (
          <Link
            key={p.slug}
            href={`/garden/${p.slug}`}
            className="group overflow-hidden rounded-3xl bg-card shadow-soft transition-transform hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <ImagePlaceholder className="aspect-[16/9]" tint={`${p.tint}`}>
              <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">
                {t(copy.bed)} {p.bed}
              </span>
              <span className="absolute top-4 right-4 grid size-8 place-items-center rounded-full bg-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                <QrCode className="size-4" aria-hidden />
              </span>
            </ImagePlaceholder>
            <div className="bg-gradient-to-b from-[#f2f2f0] to-white px-7 pt-4 pb-6">
              <h2 className="text-4xl font-medium">{t(p.name)}</h2>
              <p className="mt-2 text-muted-foreground">
                {p.count} {t(copy.plants)}
              </p>
              <p className="text-muted-foreground">
                {p.lastHarvestLbs} {t(copy.lastHarvest)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
