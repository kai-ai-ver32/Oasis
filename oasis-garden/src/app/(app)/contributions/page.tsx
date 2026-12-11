"use client";

import Image from "next/image";
import { HandHeart, Scale, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart } from "@/components/tremor/BarChart";
import { BarList } from "@/components/tremor/BarList";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { familiesServedThisMonth, harvestByCrop, harvestByMonth } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { useImageFallback } from "@/lib/use-image-fallback";

const DONATE_URL = "https://oasisnj.org/donate/";

/**
 * Background photo for the top of this page.
 * Upload it as `public/oasisnj.jpg` (change this path if you use another name).
 * Until the file exists, the gray "(IMAGE HERE)" placeholder from the Figma shows.
 */
const HERO_IMAGE = "/oasisnj.jpg";

const copy = {
  heading: { en: "Come Support Us!", es: "¡Ven a Apoyarnos!" },
  body: {
    en: "Oasis is a haven organization for women and children. We provide hot meals, emergency food, clothing, and social support to families living in poverty. We give women and children access to educational programs so they can flourish in school and enter the workforce. We are a non-profit, so any little bit helps us help the community.",
    es: "Oasis es una organización refugio para mujeres y niños. Ofrecemos comidas calientes, alimentos de emergencia, ropa y apoyo social a familias que viven en pobreza. Damos a mujeres y niños acceso a programas educativos para que prosperen en la escuela y entren al mundo laboral. Somos una organización sin fines de lucro, así que cualquier ayuda nos permite ayudar a la comunidad.",
  },
  contribute: { en: "Contribute", es: "Contribuir" },
  harvestTitle: { en: "Harvest & donations", es: "Cosecha y donaciones" },
  harvestSub: {
    en: "Every pound grown in the garden goes to local Paterson families.",
    es: "Cada libra cultivada en el jardín va a familias locales de Paterson.",
  },
  totalLbs: { en: "lbs donated this season", es: "lbs donadas esta temporada" },
  families: { en: "families served this month", es: "familias atendidas este mes" },
  byCrop: { en: "By crop (lbs)", es: "Por cultivo (lbs)" },
  byMonth: { en: "Pounds shared per month", es: "Libras compartidas por mes" },
  lbs: { en: "Pounds", es: "Libras" },
};

export default function ContributionsPage() {
  const { t } = useLang();
  const { failed: heroFailed, imgRef: heroRef, onError: onHeroError } = useImageFallback();
  const total = harvestByCrop.reduce((s, c) => s + c.lbs, 0);
  const lbsKey = t(copy.lbs);
  const monthly = harvestByMonth.map((m) => ({ month: t(m.month), [lbsKey]: m.lbs }));

  return (
    <div>
      <section
        className={`relative overflow-hidden rounded-tr-3xl ${heroFailed ? "bg-gradient-to-b from-[#d6d6d6] to-background" : ""}`}
      >
        {!heroFailed && (
          <>
            <Image
              ref={heroRef}
              src={HERO_IMAGE}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              onError={onHeroError}
            />
            {/* fades the photo into the page so the text below stays readable */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_30%,rgb(250_248_240/0.85)_60%,var(--background)_100%)]" />
          </>
        )}
        {heroFailed ? <ImagePlaceholder className="h-72 bg-none" /> : <div className="h-72" />}
        <PageShell className="relative pt-0 pb-10">
          <h2 className="text-5xl font-bold">{t(copy.heading)}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{t(copy.body)}</p>
          <Button
            asChild
            className="mt-10 h-16 rounded-2xl bg-[#86a596] px-6 text-2xl font-bold text-white shadow-md hover:bg-[#769686]"
          >
            <a href={DONATE_URL} target="_blank" rel="noopener noreferrer">
              <HandHeart className="size-8" aria-hidden /> {t(copy.contribute)}
            </a>
          </Button>
        </PageShell>
      </section>

      <PageShell className="space-y-6 pt-2">
        <div>
          <h2 className="text-2xl font-bold">{t(copy.harvestTitle)}</h2>
          <p className="text-muted-foreground">{t(copy.harvestSub)}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SoftCard className="flex items-center gap-4 p-6">
            <span className="grid size-12 place-items-center rounded-xl bg-accent">
              <Scale className="size-6" aria-hidden />
            </span>
            <p>
              <span className="block text-4xl font-bold">{total.toFixed(1)}</span>
              <span className="text-muted-foreground">{t(copy.totalLbs)}</span>
            </p>
          </SoftCard>
          <SoftCard className="flex items-center gap-4 p-6">
            <span className="grid size-12 place-items-center rounded-xl bg-accent">
              <Users className="size-6" aria-hidden />
            </span>
            <p>
              <span className="block text-4xl font-bold">{familiesServedThisMonth}</span>
              <span className="text-muted-foreground">{t(copy.families)}</span>
            </p>
          </SoftCard>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <SoftCard className="p-6">
            <h3 className="mb-4 font-bold">{t(copy.byCrop)}</h3>
            <BarList
              data={harvestByCrop.map((c) => ({ name: t(c.name), value: c.lbs }))}
              valueFormatter={(v) => `${v} lbs`}
            />
          </SoftCard>
          <SoftCard className="p-6">
            <h3 className="mb-4 font-bold">{t(copy.byMonth)}</h3>
            <BarChart
              className="h-56"
              data={monthly}
              index="month"
              categories={[lbsKey]}
              colors={["garden"]}
              valueFormatter={(v) => `${v} lbs`}
              showLegend={false}
              yAxisWidth={56}
            />
          </SoftCard>
        </div>
      </PageShell>
    </div>
  );
}
