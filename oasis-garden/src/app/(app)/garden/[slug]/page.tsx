import { notFound } from "next/navigation";
import { getPlant, plants } from "@/lib/mock-data";
import { PlantPassport } from "./plant-passport";

export function generateStaticParams() {
  return plants.map((p) => ({ slug: p.slug }));
}

export default async function PlantPage({ params }: PageProps<"/garden/[slug]">) {
  const { slug } = await params;
  const plant = getPlant(slug);
  if (!plant) notFound();
  return <PlantPassport slug={plant.slug} />;
}
