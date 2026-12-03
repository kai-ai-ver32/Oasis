"use client";

import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";
import type { HealthStatus } from "@/lib/mock-data";
import { useLang, type Localized } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const statusMeta: Record<
  HealthStatus,
  { label: Localized; icon: typeof CircleCheck; pill: string; dot: string; tracker: string }
> = {
  good: {
    label: { en: "Healthy", es: "Saludable" },
    icon: CircleCheck,
    pill: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-600",
    tracker: "bg-emerald-600",
  },
  warning: {
    label: { en: "Needs attention", es: "Necesita atención" },
    icon: TriangleAlert,
    pill: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
    tracker: "bg-amber-500",
  },
  critical: {
    label: { en: "Act now", es: "Actuar ya" },
    icon: CircleAlert,
    pill: "bg-red-50 text-red-800 ring-red-200",
    dot: "bg-red-600",
    tracker: "bg-red-600",
  },
};

/** Status always ships with an icon + label, never color alone. */
export function StatusPill({
  status,
  label,
  className,
}: {
  status: HealthStatus;
  label?: Localized;
  className?: string;
}) {
  const { t } = useLang();
  const meta = statusMeta[status];
  const Icon = meta.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ring-1",
        meta.pill,
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      {t(label ?? meta.label)}
    </span>
  );
}
