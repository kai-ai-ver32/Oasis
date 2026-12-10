import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** The gray "(IMAGE HERE)" tile from the Figma, optionally tinted. */
const DEFAULT_TINT = "from-[#d6d6d6] to-[#f6f6f4]";

export function ImagePlaceholder({
  className,
  tint = DEFAULT_TINT,
  label = "(IMAGE HERE)",
  children,
}: {
  className?: string;
  tint?: string;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-b",
        tint,
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col items-center gap-2 select-none",
          tint === DEFAULT_TINT ? "text-white/90" : "text-primary/35",
        )}
      >
        <ImageIcon className="size-8 opacity-80" aria-hidden />
        <span className="text-lg font-medium tracking-wide drop-shadow-sm">{label}</span>
      </div>
      {children}
    </div>
  );
}
