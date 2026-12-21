/**
 * Fills the garden tables with the example content from the prototype:
 *   npm run db:seed
 *
 * Only tables that are still EMPTY get example rows, so running it again
 * never duplicates or overwrites real data. Dates are relative to today.
 *
 * Runs with Node's built-in TypeScript support (Node 23.6+), no extra tools.
 */
import { db } from "../src/prisma/db.ts";

const orm = db.orm.public;
const DAY = 24 * 60 * 60 * 1000;

function at(daysAgo: number, hour: number, minute = 0) {
  const d = new Date(Date.now() - daysAgo * DAY);
  d.setHours(hour, minute, 0, 0);
  return d;
}
const day = (daysAgo: number) => new Date(Date.now() - daysAgo * DAY).toISOString().slice(0, 10);

async function seedTasks() {
  if ((await orm.Task.first()) !== null) return "kept existing tasks";
  const rows = [
    {
      title: "Water the tomatoes and basil in Bed 1.",
      titleEs: "Regar los tomates y la albahaca en la Cama 1.",
      beds: [1],
      priority: "high" as const,
      auto: true,
    },
    { title: "Trim weeds in Bed 2", titleEs: "Quitar la maleza en la Cama 2", beds: [2], priority: "normal" as const },
    { title: "Harvest produce in Beds 3 & 4", titleEs: "Cosechar en las Camas 3 y 4", beds: [3, 4], priority: "normal" as const },
    {
      title: "Sweep up spilled soil by the shed",
      titleEs: "Barrer la tierra derramada junto al cobertizo",
      beds: [],
      priority: "normal" as const,
      done: true,
      completedBy: "Maria",
      completedAt: at(1, 15, 20),
    },
    {
      title: "Add mulch around the pepper plants",
      titleEs: "Agregar mantillo alrededor de los pimientos",
      beds: [2, 3],
      priority: "normal" as const,
      done: true,
      completedBy: "Jordan",
      completedAt: at(2, 11, 5),
    },
  ];
  for (const row of rows) await orm.Task.create({ done: false, auto: false, ...row });
  return `${rows.length} tasks`;
}

async function seedObservations() {
  if ((await orm.Observation.first()) !== null) return "kept existing observations";
  const rows = [
    {
      stage: "seed" as const,
      plant: "Zucchini",
      plantEs: "Calabacita",
      title: "Seedling Sprouting Stage",
      titleEs: "Etapa de Germinación",
      note: "Seeds germinated after 14 days. Six of eight seeds have sprouted.",
      noteEs: "Las semillas germinaron después de 14 días. Seis de ocho semillas brotaron.",
      tags: ["Seedling", "Watered"],
      tagsEs: ["Plántula", "Regado"],
      author: "Student",
      createdAt: at(0, 9, 15),
    },
    {
      stage: "growth" as const,
      plant: "Heirloom Tomato",
      plantEs: "Tomate Criollo",
      title: "Flowering & Pruning",
      titleEs: "Floración y Poda",
      note: "First yellow blooms appearing on the two tallest plants. Removed suckers.",
      noteEs: "Aparecen las primeras flores amarillas en las dos plantas más altas. Se quitaron los brotes.",
      tags: ["Blooming"],
      tagsEs: ["Floreciendo"],
      author: "Student",
      createdAt: at(0, 9, 10),
    },
    {
      stage: "growth" as const,
      plant: "Basil",
      plantEs: "Albahaca",
      title: "Leaves Filling Out",
      titleEs: "Hojas Creciendo",
      note: "Pinched off the flower buds so the plant keeps making leaves.",
      noteEs: "Se cortaron los botones de flor para que la planta siga dando hojas.",
      tags: ["Pruned"],
      tagsEs: ["Podado"],
      author: "Volunteer",
      createdAt: at(1, 16, 30),
    },
    {
      stage: "harvest" as const,
      plant: "Strawberry",
      plantEs: "Fresa",
      title: "Berry Picking",
      titleEs: "Recolección de Fresas",
      note: "Harvested 1.5 lbs of strawberries for this week's family pickup.",
      noteEs: "Se cosecharon 1.5 lbs de fresas para la entrega a familias de esta semana.",
      tags: ["Harvest"],
      tagsEs: ["Cosecha"],
      author: "Student",
      createdAt: at(0, 9, 5),
    },
    {
      stage: "harvest" as const,
      plant: "String Beans",
      plantEs: "Ejotes",
      title: "Bean Picking",
      titleEs: "Recolección de Ejotes",
      note: "Harvested 2 lbs of string beans. Plants still flowering.",
      noteEs: "Se cosecharon 2 lbs de ejotes. Las plantas siguen floreciendo.",
      tags: ["Harvest"],
      tagsEs: ["Cosecha"],
      author: "Student",
      createdAt: at(0, 9, 0),
    },
  ];
  for (const row of rows) await orm.Observation.create({ ...row, updatedAt: row.createdAt });
  return `${rows.length} observations`;
}

async function seedVolunteerEntries() {
  if ((await orm.VolunteerEntry.first()) !== null) return "kept existing volunteer hours";
  const rows = [
    { name: "Maria", activity: "Watering Plants", activityEs: "Regar las plantas", hours: 1, workedOn: day(2) },
    { name: "Jordan", activity: "Planting Seeds", activityEs: "Sembrar semillas", hours: 2, workedOn: day(1) },
    { name: "Ms. Lopez's class", activity: "Watching Over Garden", activityEs: "Cuidar el jardín", hours: 5, workedOn: day(0) },
  ];
  for (const row of rows) await orm.VolunteerEntry.create(row);
  return `${rows.length} volunteer entries`;
}

async function seedHarvests() {
  if ((await orm.Harvest.first()) !== null) return "kept existing harvests";
  const crops = [
    { crop: "Tomatoes", cropEs: "Tomates" },
    { crop: "Green peppers", cropEs: "Pimientos verdes" },
    { crop: "Red peppers", cropEs: "Pimientos rojos" },
    { crop: "Carrots", cropEs: "Zanahorias" },
    { crop: "String beans", cropEs: "Ejotes" },
    { crop: "Basil", cropEs: "Albahaca" },
  ];
  // [months ago, crop index, pounds], roughly matching the prototype's charts
  const plan: [number, number, number][] = [
    [5, 0, 2.5], [5, 5, 1.5],
    [4, 0, 5.2], [4, 1, 3.8], [4, 4, 2],
    [3, 0, 6.1], [3, 1, 4.3], [3, 2, 3.6], [3, 4, 2],
    [2, 0, 4.6], [2, 1, 4], [2, 2, 3], [2, 3, 2.4],
    [1, 2, 3], [1, 3, 3.2], [1, 5, 0.8],
    [0, 3, 2.6], [0, 4, 2.5], [0, 1, 2.9], [0, 0, 2],
  ];
  const now = new Date();
  for (const [monthsAgo, cropIndex, pounds] of plan) {
    const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, Math.min(now.getDate(), 12));
    const harvestedOn = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    await orm.Harvest.create({ ...crops[cropIndex], pounds, harvestedOn, loggedBy: "Seed data" });
  }
  return `${plan.length} harvests`;
}

try {
  for (const step of [seedTasks, seedObservations, seedVolunteerEntries, seedHarvests]) {
    console.log(`✓ ${await step()}`);
  }
  console.log("Gallery photos are not seeded: upload real ones from the Observations > Gallery tab.");
} finally {
  await db.close?.();
}
