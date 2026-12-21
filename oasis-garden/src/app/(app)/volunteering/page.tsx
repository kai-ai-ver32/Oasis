import { SignInAgain } from "@/components/oasis/access-gate";
import { listVolunteerEntries, volunteerHoursThisWeek } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { VolunteeringView } from "./volunteering-view";

export const dynamic = "force-dynamic";

export default async function VolunteeringPage() {
  const member = await getMember();
  if (!member) return <SignInAgain />;
  const [entries, weekHours] = await Promise.all([listVolunteerEntries(), volunteerHoursThisWeek()]);
  return <VolunteeringView entries={entries} weekHours={weekHours} role={member.role} />;
}
