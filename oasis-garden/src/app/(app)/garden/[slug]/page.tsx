import { notFound } from "next/navigation";
import { listPlantNotes } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { getPlant } from "@/lib/mock-data";
import { PlantPassport } from "./plant-passport";

// Rendered per request so the "Recent notes" stay current.
export const dynamic = "force-dynamic";

export default async function PlantPage({ params }: PageProps<"/garden/[slug]">) {
  const { slug } = await params;
  const plant = getPlant(slug);
  if (!plant) notFound();
  const member = await getMember();
  const notes = await listPlantNotes(plant.name.en, member !== null).catch(() => []);
  return <PlantPassport slug={plant.slug} notes={notes} />;
}
