import { Skeleton } from "@/components/ui/skeleton";
import { PageShell } from "@/components/oasis/page-shell";

/** Shown while a garden page fetches its data. */
export default function AppLoading() {
  return (
    <PageShell className="space-y-4">
      <Skeleton className="h-28 rounded-2xl" />
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-40 rounded-2xl" />
      </div>
      <Skeleton className="h-64 rounded-2xl" />
    </PageShell>
  );
}
