"use client";

import Image from "next/image";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import type { Plant } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { useImageFallback } from "@/lib/use-image-fallback";
import { cn } from "@/lib/utils";

/**
 * A plant's photo (`plant.image`, e.g. public/plants/tomatoes.jpg).
 * Used by the Our Garden card and the Plant Passport so both always show the
 * same upload. Falls back to the gray "(IMAGE HERE)" tile until the file exists.
 */
export function PlantPhoto({
  plant,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  children,
}: {
  plant: Plant;
  className?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  const { t } = useLang();
  const { failed, imgRef, onError } = useImageFallback();

  if (failed) {
    return (
      <ImagePlaceholder className={className} tint={plant.tint}>
        {children}
      </ImagePlaceholder>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <Image
        ref={imgRef}
        src={plant.image}
        alt={t(plant.name)}
        fill
        sizes={sizes}
        className="object-cover"
        onError={onError}
      />
      {children}
    </div>
  );
}
