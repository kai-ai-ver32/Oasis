"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Droplets,
  HeartHandshake,
  ListChecks,
  NotebookPen,
  QrCode,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/aceternity/aurora-background";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/bento-grid";
import { TextGenerateEffect } from "@/components/aceternity/text-generate-effect";
import { LanguageToggle } from "@/components/oasis/language-toggle";
import { OasisLogo } from "@/components/oasis/oasis-logo";
import { useLang, type Localized } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Oasis Community Garden · Paterson, NJ", es: "Jardín Comunitario Oasis · Paterson, NJ" },
  headline: { en: "Growing together at Oasis", es: "Creciendo juntos en Oasis" },
  sub: {
    en: "One shared place for volunteers and students to check on the garden, log their work, and learn about the plants that feed our community.",
    es: "Un lugar compartido para que voluntarios y estudiantes revisen el jardín, registren su trabajo y aprendan sobre las plantas que alimentan a nuestra comunidad.",
  },
  login: { en: "Volunteer login", es: "Acceso de voluntarios" },
  explore: { en: "Explore the garden", es: "Explorar el jardín" },
  featuresTitle: { en: "Everything the garden needs, in one place", es: "Todo lo que el jardín necesita, en un solo lugar" },
  featuresSub: {
    en: "No more guessing whether the beds were watered. Sensors, tasks, and notes are shared with every volunteer.",
    es: "Ya no hay que adivinar si se regaron las camas. Sensores, tareas y notas se comparten con todos los voluntarios.",
  },
  ctaTitle: { en: "Ready to lend a hand?", es: "¿Listo para ayudar?" },
  ctaSub: {
    en: "Sign in with the shared volunteer account to get started.",
    es: "Inicia sesión con la cuenta compartida de voluntarios para comenzar.",
  },
  footer: { en: "A capstone project built for", es: "Un proyecto final creado para" },
};

const features: {
  title: Localized;
  desc: Localized;
  icon: typeof Droplets;
  href: string;
  className?: string;
  tint: string;
}[] = [
  {
    title: { en: "Live soil sensors", es: "Sensores de suelo en vivo" },
    desc: {
      en: "Check moisture, temperature, and sunlight for every bed from your phone — before you head over.",
      es: "Revisa la humedad, temperatura y luz de cada cama desde tu teléfono, antes de ir.",
    },
    icon: Droplets,
    href: "/sensors",
    className: "md:col-span-2",
    tint: "from-sky-100 via-emerald-50 to-white",
  },
  {
    title: { en: "Shared task board", es: "Tablero de tareas compartido" },
    desc: {
      en: "See what needs doing and leave notes for the next volunteer.",
      es: "Mira qué hace falta y deja notas para el próximo voluntario.",
    },
    icon: ListChecks,
    href: "/tasks",
    tint: "from-amber-50 to-white",
  },
  {
    title: { en: "Observations & photos", es: "Observaciones y fotos" },
    desc: {
      en: "Document growth, blooms, and harvests with photos and notes.",
      es: "Documenta el crecimiento, las flores y las cosechas con fotos y notas.",
    },
    icon: NotebookPen,
    href: "/observations",
    tint: "from-lime-50 to-white",
  },
  {
    title: { en: "Volunteer hours", es: "Horas de voluntariado" },
    desc: {
      en: "Log your shift in under a minute. Export anytime as a spreadsheet.",
      es: "Registra tu turno en menos de un minuto. Exporta como hoja de cálculo cuando quieras.",
    },
    icon: Clock,
    href: "/volunteering",
    tint: "from-emerald-50 to-white",
  },
  {
    title: { en: "Plant Passports", es: "Pasaportes de Plantas" },
    desc: {
      en: "Scan a QR code by any bed to learn about the plant — in English or Spanish.",
      es: "Escanea un código QR junto a cualquier cama para aprender sobre la planta, en inglés o español.",
    },
    icon: QrCode,
    href: "/garden",
    tint: "from-orange-50 to-white",
  },
  {
    title: { en: "Learning corner", es: "Rincón de aprendizaje" },
    desc: {
      en: "Short articles, videos, and activities for the after-school program.",
      es: "Artículos cortos, videos y actividades para el programa después de clases.",
    },
    icon: BookOpen,
    href: "/learning",
    className: "md:col-span-2",
    tint: "from-violet-50 via-emerald-50 to-white",
  },
  {
    title: { en: "Harvest & donations", es: "Cosecha y donaciones" },
    desc: {
      en: "Track every pound shared with local families.",
      es: "Lleva la cuenta de cada libra compartida con familias locales.",
    },
    icon: HeartHandshake,
    href: "/contributions",
    tint: "from-rose-50 to-white",
  },
];

export default function LandingPage() {
  const { t, lang } = useLang();

  return (
    <div className="min-h-svh bg-background">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-10">
        <OasisLogo className="h-12" />
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Button asChild variant="ghost" className="hidden font-bold sm:inline-flex">
            <Link href="/login">{t(copy.login)}</Link>
          </Button>
        </div>
      </header>

      <AuroraBackground className="h-auto min-h-[88svh] px-5 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
          className="relative z-10 flex max-w-3xl flex-col items-center gap-6 text-center"
        >
          <span className="rounded-full bg-white/70 px-4 py-1.5 text-sm font-bold ring-1 ring-primary/10 backdrop-blur">
            {t(copy.eyebrow)}
          </span>
          <TextGenerateEffect
            key={lang}
            words={t(copy.headline)}
            className="text-5xl leading-tight font-extrabold tracking-tight sm:text-7xl"
          />
          <p className="max-w-2xl text-lg text-primary/80 sm:text-xl">{t(copy.sub)}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-xl px-6 text-base font-bold">
              <Link href="/login">
                {t(copy.login)} <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-xl bg-white/80 px-6 text-base font-bold"
            >
              <Link href="/dashboard">{t(copy.explore)}</Link>
            </Button>
          </div>
        </motion.div>
      </AuroraBackground>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold">{t(copy.featuresTitle)}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{t(copy.featuresSub)}</p>
        </div>
        <BentoGrid className="md:auto-rows-[15rem]">
          {features.map((f) => (
            <Link key={f.href} href={f.href} className={f.className}>
              <BentoGridItem
                className="h-full"
                title={t(f.title)}
                description={t(f.desc)}
                icon={
                  <span className="grid size-10 place-items-center rounded-xl bg-accent">
                    <f.icon className="size-5 text-primary" aria-hidden />
                  </span>
                }
                header={
                  <div
                    className={`min-h-16 flex-1 rounded-xl bg-gradient-to-br ${f.tint} ring-1 ring-black/5`}
                  />
                }
              />
            </Link>
          ))}
        </BentoGrid>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-3xl bg-primary px-8 py-12 text-center text-primary-foreground">
          <h2 className="text-3xl font-extrabold">{t(copy.ctaTitle)}</h2>
          <p className="text-primary-foreground/80">{t(copy.ctaSub)}</p>
          <Button asChild size="lg" variant="secondary" className="h-12 rounded-xl px-6 text-base font-bold">
            <Link href="/login">
              {t(copy.login)} <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        {t(copy.footer)}{" "}
        <a href="https://www.oasisnj.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">
          Oasis — A Haven for Women and Children
        </a>
      </footer>
    </div>
  );
}
