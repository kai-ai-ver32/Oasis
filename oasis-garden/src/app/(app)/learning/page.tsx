"use client";

import Link from "next/link";
import { ArrowRight, CirclePlay, HelpCircle, Sprout, Video } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { plants } from "@/lib/mock-data";
import { useLang, type Localized } from "@/lib/i18n";
import { common } from "@/lib/nav";

const copy = {
  faqs: { en: "FAQs", es: "Preguntas Frecuentes" },
  videos: { en: "Videos", es: "Videos" },
  passports: { en: "Plant Passports", es: "Pasaportes de Plantas" },
  passportsSub: {
    en: "Scan the QR code by each bed, or pick a plant below to learn all about it.",
    es: "Escanea el código QR junto a cada cama, o elige una planta para aprender todo sobre ella.",
  },
  min: { en: "min", es: "min" },
};

const faqs: { q: Localized; a: Localized }[] = [
  {
    q: { en: "How do I know if a bed needs water?", es: "¿Cómo sé si una cama necesita agua?" },
    a: {
      en: "Check the Sensors page. If soil moisture is below 30%, it's time to water. You can also push your finger into the soil — if it's dry 2 inches down, water it.",
      es: "Revisa la página de Sensores. Si la humedad está por debajo de 30%, es hora de regar. También puedes meter el dedo en la tierra: si está seca a 5 cm de profundidad, riégala.",
    },
  },
  {
    q: { en: "How does the app know when a plant needs repotting?", es: "¿Cómo sabe la aplicación cuándo trasplantar una planta?" },
    a: {
      en: "When roots fill up a bed, the soil dries out faster after watering. Our sensors measure how quickly moisture drops. If it speeds up over a couple of weeks, the Repot Alert turns yellow, then red.",
      es: "Cuando las raíces llenan una cama, la tierra se seca más rápido después de regar. Nuestros sensores miden qué tan rápido baja la humedad. Si se acelera durante un par de semanas, la Alerta de Trasplante se pone amarilla y luego roja.",
    },
  },
  {
    q: { en: "How do I read the soil moisture graph?", es: "¿Cómo leo la gráfica de humedad del suelo?" },
    a: {
      en: "The line shows moisture over time. Going down means the soil is drying out; a sudden jump up means someone watered. Hover or tap on the line to see the exact number.",
      es: "La línea muestra la humedad con el tiempo. Si baja, la tierra se está secando; si sube de repente, alguien regó. Pasa el cursor o toca la línea para ver el número exacto.",
    },
  },
  {
    q: { en: "What should I do when I finish a shift?", es: "¿Qué debo hacer al terminar mi turno?" },
    a: {
      en: "Log your hours on the Volunteering page, check off any tasks you finished, and post anything you didn't get to so the next volunteer can help.",
      es: "Registra tus horas en la página de Voluntariado, marca las tareas que terminaste y publica lo que no alcanzaste a hacer para que el próximo voluntario ayude.",
    },
  },
  {
    q: { en: "Where does the harvest go?", es: "¿A dónde va la cosecha?" },
    a: {
      en: "All produce is donated to local Paterson families through Oasis' food programs. Record harvests as an observation so we can track how much the garden gives back.",
      es: "Toda la cosecha se dona a familias locales de Paterson a través de los programas de alimentos de Oasis. Registra las cosechas como observación para saber cuánto aporta el jardín.",
    },
  },
  {
    q: { en: "Who do I contact with questions?", es: "¿A quién contacto si tengo preguntas?" },
    a: {
      en: "Reach out to the Oasis volunteer coordinator. Contact details are at oasisnj.org.",
      es: "Comunícate con la coordinadora de voluntarios de Oasis. Los datos de contacto están en oasisnj.org.",
    },
  },
];

const videos: { title: Localized; minutes: number; tint: string }[] = [
  { title: { en: "How to water a garden bed", es: "Cómo regar una cama de jardín" }, minutes: 3, tint: "from-sky-200 to-sky-50" },
  { title: { en: "From seed to sprout", es: "De semilla a brote" }, minutes: 5, tint: "from-lime-200 to-lime-50" },
  { title: { en: "What do soil sensors do?", es: "¿Qué hacen los sensores de suelo?" }, minutes: 4, tint: "from-emerald-200 to-emerald-50" },
  { title: { en: "Harvesting tomatoes", es: "Cosechando tomates" }, minutes: 2, tint: "from-red-200 to-red-50" },
  { title: { en: "Why plants need sunlight", es: "Por qué las plantas necesitan luz" }, minutes: 4, tint: "from-amber-200 to-amber-50" },
  { title: { en: "Making compost", es: "Cómo hacer composta" }, minutes: 6, tint: "from-stone-300 to-stone-50" },
];

export default function LearningPage() {
  const { t } = useLang();

  return (
    <PageShell className="max-w-5xl space-y-6">
      <SoftCard className="px-8 py-6">
        <h2 className="flex items-center gap-3 text-4xl font-bold">
          <HelpCircle className="size-8" aria-hidden />
          {t(copy.faqs)}
        </h2>
        <Accordion type="single" collapsible className="mt-4">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-lg">{t(f.q)}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {t(f.a)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SoftCard>

      <SoftCard className="px-8 py-6">
        <h2 className="flex items-center gap-3 text-4xl font-bold">
          <Video className="size-8" aria-hidden />
          {t(copy.videos)}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <button
              key={i}
              type="button"
              className="group overflow-hidden rounded-2xl text-left ring-1 ring-border transition-shadow hover:shadow-md"
            >
              <ImagePlaceholder className="aspect-video" tint={v.tint} label="">
                <CirclePlay
                  className="absolute size-14 text-white drop-shadow transition-transform group-hover:scale-110"
                  aria-hidden
                />
                <span className="absolute right-2 bottom-2 rounded bg-black/60 px-1.5 text-xs text-white">
                  {v.minutes} {t(copy.min)}
                </span>
              </ImagePlaceholder>
              <p className="p-3 font-medium">{t(v.title)}</p>
            </button>
          ))}
        </div>
      </SoftCard>

      <SoftCard className="px-8 py-6">
        <h2 className="flex items-center gap-3 text-4xl font-bold">
          <Sprout className="size-8" aria-hidden />
          {t(copy.passports)}
        </h2>
        <p className="mt-2 text-muted-foreground">{t(copy.passportsSub)}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {plants.map((p) => (
            <Link
              key={p.slug}
              href={`/garden/${p.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-medium hover:bg-[#e3ebdb]"
            >
              {t(p.name)} <ArrowRight className="size-4" aria-hidden />
            </Link>
          ))}
        </div>
      </SoftCard>

      <p className="py-8 text-center text-2xl">
        {t(common.learnMore)}{" "}
        <a href="https://www.oasisnj.org/" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
          oasisnj.org
        </a>
      </p>
    </PageShell>
  );
}
