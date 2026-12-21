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
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/aceternity/aurora-background";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/bento-grid";
import { LanguageToggle } from "@/components/oasis/language-toggle";
import { OasisLogo } from "@/components/oasis/oasis-logo";
import { useAccess } from "@/lib/access";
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
  featuresTitle: { en: ""},
  featuresSub: {
    en: "",
    es: "",
  },
  ctaTitle: { en: "", es: "" },
  ctaSub: {
    en: "",
    es: "",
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
];

export default function LandingPage() {
  const { t } = useLang();
  const { setMode } = useAccess();

  return (
    <div className="min-h-svh bg-background">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-10">
        <OasisLogo className="h-12" />
        <div className="flex items-center gap-3">
          <LanguageToggle />
        </div>
      </header>

      <AuroraBackground className="h-auto min-h-[88svh] px-5 pt-28 pb-16">
        <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="rounded-full bg-white/70 px-4 py-1.5 text-sm font-bold ring-1 ring-primary/10 backdrop-blur">
            {t(copy.eyebrow)}
          </span>
          <h1 className="text-5xl leading-tight font-extrabold tracking-tight sm:text-7xl">
            {t(copy.headline)}
          </h1>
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
              <Link href="/garden" onClick={() => setMode("guest")}>
                {t(copy.explore)}
              </Link>
            </Button>
          </div>
        </div>
      </AuroraBackground>
    </div>
  );
}
