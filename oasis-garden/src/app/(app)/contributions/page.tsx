import { harvestSummary } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { ContributionsView } from "./contributions-view";

export const dynamic = "force-dynamic";

/** Public page: everyone sees the harvest totals; logged-in accounts can add harvests. */
export default async function ContributionsPage() {
  const [summary, member] = await Promise.all([harvestSummary(), getMember()]);
  return <ContributionsView summary={summary} role={member?.role ?? null} />;
}
