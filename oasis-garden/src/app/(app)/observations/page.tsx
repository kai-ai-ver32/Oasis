import { SignInAgain } from "@/components/oasis/access-gate";
import { listGallery, listObservations } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { ObservationsView } from "./observations-view";

export const dynamic = "force-dynamic";

export default async function ObservationsPage() {
  const member = await getMember();
  if (!member) return <SignInAgain />;
  const [observations, gallery] = await Promise.all([listObservations(), listGallery()]);
  return <ObservationsView observations={observations} gallery={gallery} role={member.role} />;
}
