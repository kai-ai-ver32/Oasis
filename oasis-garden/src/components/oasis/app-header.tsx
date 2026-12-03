"use client";

import { usePathname } from "next/navigation";
import { EllipsisVertical } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { OasisLogo } from "@/components/oasis/oasis-logo";
import { LanguageToggle } from "@/components/oasis/language-toggle";
import { useLang } from "@/lib/i18n";
import { findNavItem } from "@/lib/nav";

export function AppHeader() {
  const pathname = usePathname();
  const { t } = useLang();
  const { toggleSidebar } = useSidebar();
  const item = findNavItem(pathname);

  return (
    <header
      data-print-hide
      className="sticky top-0 z-20 flex h-20 items-center justify-between gap-4 border-b border-border/60 bg-white/95 px-4 backdrop-blur sm:px-8"
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="grid size-10 place-items-center rounded-xl text-primary hover:bg-accent"
          aria-label="Toggle navigation"
        >
          <EllipsisVertical className="size-6" strokeWidth={3} aria-hidden />
        </button>
        <h1 className="truncate text-xl font-medium text-primary sm:text-2xl">
          {item ? t(item.label) : "Oasis"}
        </h1>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <LanguageToggle />
        <OasisLogo className="hidden h-14 sm:inline-flex" />
      </div>
    </header>
  );
}
