"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LanguageToggle } from "@/components/oasis/language-toggle";
import { OasisLogo } from "@/components/oasis/oasis-logo";
import { useAccess } from "@/lib/access";
import { useLang } from "@/lib/i18n";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const copy = {
  back: { en: "Back", es: "Volver" },
  title: { en: "Login", es: "Iniciar sesión" },
  desc: {
    en: "Enter the shared volunteer email and password below.",
    es: "Ingresa el correo y la contraseña compartidos de voluntarios.",
  },
  email: { en: "Email", es: "Correo electrónico" },
  password: { en: "Password", es: "Contraseña" },
  forgot: { en: "Forgot your password?", es: "¿Olvidaste tu contraseña?" },
  forgotHint: {
    en: "Ask the Oasis volunteer coordinator for the shared password.",
    es: "Pide la contraseña compartida a la coordinadora de voluntarios de Oasis.",
  },
  invalid: {
    en: "Email or password is incorrect.",
    es: "El correo o la contraseña son incorrectos.",
  },
  submit: { en: "Login", es: "Entrar" },
  loading: { en: "Logging in...", es: "Entrando..." },
  prototype: {
    en: "Prototype: any email and password will work — nothing is checked yet.",
    es: "Prototipo: cualquier correo y contraseña funcionan; todavía no se verifica nada.",
  },
};

/**
 * Login form modeled on the Supabase UI "password-based auth" block
 * (Card + email/password + error slot). Rebuilt locally instead of installed
 * from the registry so it doesn't overwrite src/lib/supabase/*.
 * In the prototype it just routes to the dashboard.
 */
export default function LoginPage() {
  const { t } = useLang();
  const router = useRouter();
  const { setMode } = useAccess();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        throw signInError;
      }

      const response = await fetch("/api/auth/me", { cache: "no-store" });
      const result = (await response.json()) as {
        role?: "admin" | "user" | null;
        error?: string;
      };

      if (!response.ok || (result.role !== "admin" && result.role !== "user")) {
        throw new Error(result.error ?? "Could not verify the login.");
      }

      setMode("member");
      router.push("/dashboard");
    } catch {
      setError(t(copy.invalid));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-gradient-to-b from-accent to-background">
      <header className="flex items-center justify-between px-5 py-4 sm:px-10">
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">
          <ArrowLeft className="size-4" aria-hidden /> {t(copy.back)}
        </Link>
        <LanguageToggle />
      </header>

      <main className="flex flex-1 items-center justify-center p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <div className="flex justify-center">
            <OasisLogo className="h-16" />
          </div>
          <Card className="rounded-2xl shadow-soft ring-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">{t(copy.title)}</CardTitle>
              <CardDescription>{t(copy.desc)}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">{t(copy.email)}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="volunteer@oasisnj.org"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">{t(copy.password)}</Label>
                      <button
                        type="button"
                        onClick={() => setError(t(copy.forgotHint))}
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        {t(copy.forgot)}
                      </button>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error && (
                    <p role="status" className="text-sm text-muted-foreground">
                      {error}
                    </p>
                  )}
                  <Button type="submit" className="h-10 w-full font-bold" disabled={isLoading}>
                    {isLoading ? t(copy.loading) : t(copy.submit)}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          <p className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {t(copy.prototype)}
          </p>
        </div>
      </main>
    </div>
  );
}
