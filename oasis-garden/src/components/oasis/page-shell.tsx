import { cn } from "@/lib/utils";

/** Consistent page padding + max width for app pages. */
export function PageShell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8", className)}>
      {children}
    </div>
  );
}

/** White rounded card with the soft Figma shadow. */
export function SoftCard({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-2xl bg-card text-card-foreground shadow-soft", className)}
      {...props}
    >
      {children}
    </div>
  );
}
