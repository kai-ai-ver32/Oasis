"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <ToggleGroup
      type="single"
      value={lang}
      onValueChange={(v) => v && setLang(v as Lang)}
      aria-label="Language / Idioma"
      className={cn("rounded-full bg-accent p-1", className)}
    >
      <ToggleGroupItem
        value="en"
        aria-label="English"
        className="h-7 rounded-full px-2.5 sm:px-3 text-xs font-bold data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
      >
        <span className="sm:hidden">EN</span>
        <span className="hidden sm:inline">English</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        value="es"
        aria-label="Español"
        className="h-7 rounded-full px-2.5 sm:px-3 text-xs font-bold data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
      >
        <span className="sm:hidden">ES</span>
        <span className="hidden sm:inline">Español</span>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
