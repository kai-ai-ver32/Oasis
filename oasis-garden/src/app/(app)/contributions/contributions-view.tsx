"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { HandHeart, Plus, Scale, Users } from "lucide-react";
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
import { BarChart } from "@/components/tremor/BarChart";
import { BarList } from "@/components/tremor/BarList";
import { DeleteButton } from "@/components/oasis/delete-button";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { deleteHarvest, logHarvest } from "@/lib/actions/harvests";
import type { HarvestSummary } from "@/lib/data/garden";
import { formatDay, formatMonth, localToday } from "@/lib/format";
import { pick, type MemberRole } from "@/lib/garden-types";
import { familiesServedThisMonth } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";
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
  log: { en: "Log a harvest", es: "Registrar cosecha" },
  logDesc: {
    en: "Weigh what you picked and add it here. It shows up in the totals right away.",
    es: "Pesa lo que cosechaste y agrégalo aquí. Aparece en los totales enseguida.",
  },
  crop: { en: "Crop", es: "Cultivo" },
  cropPh: { en: "e.g. Tomatoes", es: "ej. Tomates" },
  pounds: { en: "Pounds (lbs)", es: "Libras (lbs)" },
  date: { en: "Date", es: "Fecha" },
  recent: { en: "Recent harvests", es: "Cosechas recientes" },
  noHarvests: { en: "No harvests logged this season yet.", es: "Todavía no hay cosechas registradas esta temporada." },
};

export function ContributionsView({ summary, role }: { summary: HarvestSummary; role: MemberRole | null }) {
  const { t, lang } = useLang();
  const { failed: heroFailed, imgRef: heroRef, onError: onHeroError } = useImageFallback();
  const lbsKey = t(copy.lbs);
  const monthly = summary.byMonth.map((m) => ({ month: formatMonth(m.month, lang), [lbsKey]: m.pounds }));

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
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">{t(copy.harvestTitle)}</h2>
            <p className="text-muted-foreground">{t(copy.harvestSub)}</p>
          </div>
          {role && <LogHarvestDialog />}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SoftCard className="flex items-center gap-4 p-6">
            <span className="grid size-12 place-items-center rounded-xl bg-accent">
              <Scale className="size-6" aria-hidden />
            </span>
            <p>
              <span className="block text-4xl font-bold">{summary.seasonTotal.toFixed(1)}</span>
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
            {summary.byCrop.length === 0 ? (
              <p className="text-muted-foreground">{t(copy.noHarvests)}</p>
            ) : (
              <BarList
                data={summary.byCrop.map((c) => ({ name: pick(lang, c.crop, c.cropEs), value: c.pounds }))}
                valueFormatter={(v) => `${v} lbs`}
              />
            )}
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
        {role && summary.recent.length > 0 && (
          <SoftCard className="p-6">
            <h3 className="mb-2 font-bold">{t(copy.recent)}</h3>
            <ul className="divide-y divide-border/60">
              {summary.recent.map((h) => (
                <li key={h.id} className="flex items-center justify-between gap-4 py-2">
                  <span>
                    {pick(lang, h.crop, h.cropEs)}{" "}
                    <span className="text-sm text-muted-foreground">· {formatDay(h.harvestedOn, lang)}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    {h.pounds} lbs
                    {role === "admin" && (
                      <DeleteButton
                        label={`${pick(lang, h.crop, h.cropEs)} · ${h.pounds} lbs · ${formatDay(h.harvestedOn, lang)}`}
                        onDelete={() => deleteHarvest(h.id)}
                      />
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </SoftCard>
        )}
      </PageShell>
    </div>
  );
}

function LogHarvestDialog() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({ crop: "", pounds: "", harvestedOn: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    const result = await logHarvest({ ...draft, harvestedOn: draft.harvestedOn || localToday() }).catch(() => ({
      ok: false as const,
      error: "Couldn't reach the server. Please try again.",
    }));
    setSaving(false);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(t(common.saved));
    setDraft({ crop: "", pounds: "", harvestedOn: "" });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="rounded-xl font-bold">
          <Plus aria-hidden /> {t(copy.log)}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>{t(copy.log)}</DialogTitle>
            <DialogDescription>{t(copy.logDesc)}</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="h-crop">{t(copy.crop)}</Label>
            <Input
              id="h-crop"
              required
              list="h-crop-options"
              placeholder={t(copy.cropPh)}
              value={draft.crop}
              onChange={(e) => setDraft({ ...draft, crop: e.target.value })}
            />
            <datalist id="h-crop-options">
              {["Tomatoes", "Green peppers", "Red peppers", "Carrots", "String beans", "Basil", "Strawberries"].map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="h-lbs">{t(copy.pounds)}</Label>
              <Input
                id="h-lbs"
                type="number"
                required
                min="0.1"
                max="500"
                step="0.1"
                value={draft.pounds}
                onChange={(e) => setDraft({ ...draft, pounds: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="h-date">{t(copy.date)}</Label>
              <Input
                id="h-date"
                type="date"
                max={localToday()}
                value={draft.harvestedOn || localToday()}
                onChange={(e) => setDraft({ ...draft, harvestedOn: e.target.value })}
              />
            </div>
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
  );
}
