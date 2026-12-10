"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Oasis logo. Drop the real logo at `public/oasis-logo.png`; until then a
 * text wordmark is shown.
 */
export function OasisLogo({
  className,
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "wordmark";
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates (so onError never fires) —
  // detect that case after mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      queueMicrotask(() => setFailed(true));
    }
  }, []);

  if (variant === "full" && !failed) {
    return (
      <Image
        ref={imgRef}
        src="/oasis-logo.png"
        alt="Oasis — A haven for women and children"
        width={170}
        height={64}
        priority
        className={cn("h-12 w-auto object-contain", className)}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
        <Sprout className="size-5" aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold tracking-tight text-primary">
          Oasis
        </span>
        <span className="text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Community Garden
        </span>
      </span>
    </span>
  );
}
