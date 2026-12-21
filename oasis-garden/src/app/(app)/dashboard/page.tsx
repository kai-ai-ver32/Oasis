import { SignInAgain } from "@/components/oasis/access-gate";
import { harvestSummary, listOpenTasks, volunteerHoursThisWeek } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { DashboardView } from "./dashboard-view";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const member = await getMember();
  if (!member) return <SignInAgain />;
  const [openTasks, weekHours, harvests] = await Promise.all([
    listOpenTasks(),
    volunteerHoursThisWeek(),
    harvestSummary(),
  ]);
  return <DashboardView openTasks={openTasks} weekHours={weekHours} lbsThisMonth={harvests.thisMonth} />;
}
