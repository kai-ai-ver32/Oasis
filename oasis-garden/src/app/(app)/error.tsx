"use client";

import { RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { useLang } from "@/lib/i18n";

const copy = {
  title: { en: "We couldn't load this page", es: "No pudimos cargar esta página" },
  body: {
    en: "The garden database didn't answer. Check your internet connection and try again in a moment.",
    es: "La base de datos del jardín no respondió. Revisa tu conexión a internet e inténtalo de nuevo en un momento.",
  },
  retry: { en: "Try again", es: "Intentar de nuevo" },
};

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLang();
  return (
    <PageShell className="flex justify-center pt-16">
      <SoftCard className="flex max-w-lg flex-col items-center gap-4 px-8 py-10 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-amber-100 text-amber-800">
          <TriangleAlert className="size-7" aria-hidden />
        </span>
        <h2 className="text-3xl font-bold">{t(copy.title)}</h2>
        <p className="text-muted-foreground">{t(copy.body)}</p>
        <Button size="lg" className="mt-2 h-11 rounded-xl px-5 font-bold" onClick={reset}>
          <RefreshCw aria-hidden /> {t(copy.retry)}
        </Button>
      </SoftCard>
    </PageShell>
  );
}
