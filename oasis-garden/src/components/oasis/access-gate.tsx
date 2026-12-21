"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Lock, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { canAccess, useAccess } from "@/lib/access";
import { useLang } from "@/lib/i18n";

const copy = {
  title: { en: "Volunteers only", es: "Solo para voluntarios" },
  body: {
    en: "This part of the garden dashboard is for Oasis volunteers. Log in with the shared volunteer account to see it, or keep exploring the garden, learning, and contributions pages.",
    es: "Esta parte del tablero del jardín es para voluntarios de Oasis. Inicia sesión con la cuenta compartida de voluntarios para verla, o sigue explorando las páginas del jardín, de aprendizaje y de contribuciones.",
  },
  login: { en: "Volunteer login", es: "Acceso de voluntarios" },
  back: { en: "Back to Our Garden", es: "Volver a Nuestro Jardín" },
};

/** Shows the page if the current access mode allows it, otherwise a lock screen. */
export function AccessGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { mode } = useAccess();
  const { t } = useLang();

  if (mode === null) return null; // not hydrated yet
  if (canAccess(mode, pathname)) return <>{children}</>;

  return (
    <PageShell className="flex justify-center pt-16">
      <SoftCard className="flex max-w-lg flex-col items-center gap-4 px-8 py-10 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent">
          <Lock className="size-7" aria-hidden />
        </span>
        <h2 className="text-3xl font-bold">{t(copy.title)}</h2>
        <p className="text-muted-foreground">{t(copy.body)}</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-11 rounded-xl px-5 font-bold">
            <Link href="/login">
              {t(copy.login)} <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="h-11 rounded-xl px-5 font-bold">
            <Link href="/garden">
              <Sprout aria-hidden /> {t(copy.back)}
            </Link>
          </Button>
        </div>
      </SoftCard>
    </PageShell>
  );
}

const expired = {
  title: { en: "Please log in again", es: "Vuelve a iniciar sesión" },
  body: {
    en: "Your login has expired or couldn't be checked, so garden records are hidden. Log in again to keep going.",
    es: "Tu sesión expiró o no se pudo verificar, así que los registros del jardín están ocultos. Vuelve a iniciar sesión para continuar.",
  },
};

/**
 * Shown by server pages when the browser thinks it's logged in but the
 * server can't find a valid Supabase session (e.g. it expired).
 */
export function SignInAgain() {
  const { t } = useLang();
  return (
    <PageShell className="flex justify-center pt-16">
      <SoftCard className="flex max-w-lg flex-col items-center gap-4 px-8 py-10 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent">
          <Lock className="size-7" aria-hidden />
        </span>
        <h2 className="text-3xl font-bold">{t(expired.title)}</h2>
        <p className="text-muted-foreground">{t(expired.body)}</p>
        <Button asChild size="lg" className="mt-2 h-11 rounded-xl px-5 font-bold">
          <Link href="/login">
            {t(copy.login)} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </SoftCard>
    </PageShell>
  );
}
