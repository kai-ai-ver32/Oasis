"use client";

import { useEffect, useMemo } from "react";
import { ImagePlus, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const copy = {
  choose: { en: "Choose a photo", es: "Elegir una foto" },
  chooseMany: { en: "Choose photos (up to 10)", es: "Elegir fotos (hasta 10)" },
  remove: { en: "Remove photo", es: "Quitar foto" },
};

/** File input with thumbnails of what was picked. Photos upload when the form is saved. */
export function PhotoPicker({
  id,
  files,
  onChange,
  multiple = false,
  label,
  className,
}: {
  id: string;
  files: File[];
  onChange: (files: File[]) => void;
  multiple?: boolean;
  label?: string;
  className?: string;
}) {
  const { t } = useLang();
  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-input p-3 text-sm text-muted-foreground hover:bg-muted"
      >
        <ImagePlus className="size-4" aria-hidden />
        {label ?? t(multiple ? copy.chooseMany : copy.choose)}
      </label>
      <input
        id={id}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="sr-only"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          onChange(multiple ? [...files, ...picked].slice(0, 10) : picked.slice(0, 1));
          e.target.value = "";
        }}
      />
      {previews.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {previews.map((url, i) => (
            <li key={url} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              <img src={url} alt="" className="size-20 rounded-lg object-cover ring-1 ring-border" />
              <button
                type="button"
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-foreground text-background shadow"
                aria-label={t(copy.remove)}
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
