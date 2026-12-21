/**
 * Mock data for the rapid prototype. Nothing here touches Supabase/Prisma.
 * Human-readable fields are `{ en, es }` so the language switch works.
 */
import type { Localized } from "@/lib/i18n";

/* ------------------------------------------------------------------ */
/* Beds                                                                */
/* ------------------------------------------------------------------ */

export type BedId = 1 | 2 | 3 | 4;
export type HealthStatus = "good" | "warning" | "critical";

export type Bed = {
  id: BedId;
  crops: Localized;
  moisture: number; // % volumetric water content
  temperature: number; // °F soil temp
  light: number; // 0-100 relative sunlight
  /** how fast the soil dries out, % per hour — feeds the repot alert */
  dryingRate: number;
  status: HealthStatus;
};

export const beds: Bed[] = [
  {
    id: 1,
    crops: { en: "Tomatoes & basil", es: "Tomates y albahaca" },
    moisture: 24,
    temperature: 64,
    light: 82,
    dryingRate: 1.5,
    status: "warning",
  },
  {
    id: 2,
    crops: { en: "Green peppers", es: "Pimientos verdes" },
    moisture: 41,
    temperature: 62,
    light: 74,
    dryingRate: 0.8,
    status: "good",
  },
  {
    id: 3,
    crops: { en: "Red peppers & strawberries", es: "Pimientos rojos y fresas" },
    moisture: 38,
    temperature: 63,
    light: 69,
    dryingRate: 1.1,
    status: "good",
  },
  {
    id: 4,
    crops: { en: "Carrots & string beans", es: "Zanahorias y ejotes" },
    moisture: 45,
    temperature: 60,
    light: 58,
    dryingRate: 0.7,
    status: "good",
  },
];

export const getBed = (id: number) => beds.find((b) => b.id === id) ?? beds[0];

/* ------------------------------------------------------------------ */
/* Plants (Our Garden + Plant Passport)                                */
/* ------------------------------------------------------------------ */

export type Plant = {
  slug: string;
  name: Localized;
  bed: BedId;
  count: number;
  lastHarvestLbs: number;
  /**
   * Photo for this plant, used on the Our Garden card AND the Plant Passport page.
   * Upload the file to `public/plants/` with this exact name to replace the placeholder.
   */
  image: string;
  /** tailwind gradient used by the placeholder until the photo is uploaded */
  tint: string;
  intro: Localized;
  care: {
    water: Localized;
    sun: Localized;
    soil: Localized;
    harvest: Localized;
  };
  funFact: Localized;
};

export const plants: Plant[] = [
  {
    slug: "tomatoes",
    image: "/plants/tomatoes.jpg",
    name: { en: "Tomatoes", es: "Tomates" },
    bed: 1,
    count: 7,
    lastHarvestLbs: 3.2,
    tint: "from-red-100 to-orange-50",
    intro: {
      en: "Tomatoes are actually a fruit! They grow on vines that love warm weather and lots of sunshine.",
      es: "¡Los tomates en realidad son una fruta! Crecen en plantas trepadoras que aman el clima cálido y mucho sol.",
    },
    care: {
      water: {
        en: "Water deeply 2–3 times a week. Keep the soil damp, not soggy. Water the soil, not the leaves.",
        es: "Riega bien 2–3 veces por semana. Mantén la tierra húmeda, no empapada. Riega la tierra, no las hojas.",
      },
      sun: {
        en: "Needs 6–8 hours of direct sun every day.",
        es: "Necesita de 6 a 8 horas de sol directo cada día.",
      },
      soil: {
        en: "Rich soil with compost. Add mulch to keep moisture in.",
        es: "Tierra rica con composta. Agrega mantillo para conservar la humedad.",
      },
      harvest: {
        en: "Pick when fully red and slightly soft when you squeeze gently.",
        es: "Cosecha cuando estén completamente rojos y un poco suaves al apretarlos con cuidado.",
      },
    },
    funFact: {
      en: "There are more than 10,000 kinds of tomatoes in the world!",
      es: "¡Hay más de 10,000 tipos de tomates en el mundo!",
    },
  },
  {
    slug: "green-peppers",
    image: "/plants/green-peppers.jpg",
    name: { en: "Green Peppers", es: "Pimientos Verdes" },
    bed: 2,
    count: 10,
    lastHarvestLbs: 4,
    tint: "from-green-100 to-lime-50",
    intro: {
      en: "Green peppers are crunchy and sweet. If you leave them on the plant longer, many turn red, yellow, or orange!",
      es: "Los pimientos verdes son crujientes y dulces. ¡Si los dejas más tiempo en la planta, muchos se vuelven rojos, amarillos o anaranjados!",
    },
    care: {
      water: {
        en: "About 1 inch of water per week. Peppers do not like to dry out completely.",
        es: "Aproximadamente 2.5 cm de agua por semana. A los pimientos no les gusta secarse por completo.",
      },
      sun: {
        en: "Full sun — at least 6 hours a day.",
        es: "Pleno sol: al menos 6 horas al día.",
      },
      soil: {
        en: "Loose, well-drained soil. Stake tall plants so they don't tip over.",
        es: "Tierra suelta y con buen drenaje. Pon estacas a las plantas altas para que no se caigan.",
      },
      harvest: {
        en: "Cut (don't pull) when firm and about the size of your fist.",
        es: "Corta (no jales) cuando estén firmes y del tamaño de tu puño.",
      },
    },
    funFact: {
      en: "A green pepper is just a red pepper that hasn't finished ripening.",
      es: "Un pimiento verde es un pimiento rojo que aún no termina de madurar.",
    },
  },
  {
    slug: "red-peppers",
    image: "/plants/red-peppers.jpg",
    name: { en: "Red Peppers", es: "Pimientos Rojos" },
    bed: 3,
    count: 10,
    lastHarvestLbs: 3.8,
    tint: "from-rose-100 to-red-50",
    intro: {
      en: "Red peppers are the sweetest peppers and are packed with vitamin C — even more than oranges!",
      es: "Los pimientos rojos son los más dulces y tienen mucha vitamina C, ¡incluso más que las naranjas!",
    },
    care: {
      water: {
        en: "Keep soil evenly moist. Check the sensor — water when moisture drops below 30%.",
        es: "Mantén la tierra húmeda de forma pareja. Revisa el sensor: riega cuando la humedad baje de 30%.",
      },
      sun: {
        en: "Full sun and warm temperatures.",
        es: "Pleno sol y temperaturas cálidas.",
      },
      soil: {
        en: "Compost-rich soil. Feed with gentle fertilizer once flowers appear.",
        es: "Tierra con mucha composta. Agrega fertilizante suave cuando aparezcan las flores.",
      },
      harvest: {
        en: "Wait until the whole pepper is bright red, then snip it off.",
        es: "Espera a que todo el pimiento esté rojo brillante y luego córtalo.",
      },
    },
    funFact: {
      en: "Peppers are related to tomatoes and potatoes.",
      es: "Los pimientos son parientes de los tomates y las papas.",
    },
  },
  {
    slug: "carrots",
    image: "/plants/carrots.jpg",
    name: { en: "Carrots", es: "Zanahorias" },
    bed: 4,
    count: 12,
    lastHarvestLbs: 2.7,
    tint: "from-orange-100 to-amber-50",
    intro: {
      en: "Carrots grow underground! The orange part we eat is the root of the plant.",
      es: "¡Las zanahorias crecen bajo tierra! La parte anaranjada que comemos es la raíz de la planta.",
    },
    care: {
      water: {
        en: "Water lightly and often so the top of the soil never gets crusty.",
        es: "Riega poco y seguido para que la parte de arriba de la tierra nunca se ponga dura.",
      },
      sun: {
        en: "Full sun to light shade.",
        es: "Pleno sol o sombra ligera.",
      },
      soil: {
        en: "Soft, sandy soil with no rocks so the roots can grow straight.",
        es: "Tierra suave y arenosa sin piedras para que las raíces crezcan derechas.",
      },
      harvest: {
        en: "Pull when the top of the carrot is about as wide as your thumb.",
        es: "Sácalas cuando la parte de arriba sea tan ancha como tu pulgar.",
      },
    },
    funFact: {
      en: "The first carrots were purple, not orange!",
      es: "¡Las primeras zanahorias eran moradas, no anaranjadas!",
    },
  },
];

export const getPlant = (slug: string) => plants.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ */
/* Tasks                                                               */
/* ------------------------------------------------------------------ */

export type Task = {
  id: string;
  title: Localized;
  beds: BedId[];
  priority: "high" | "normal";
  done: boolean;
  completedBy?: string;
  completedAt?: Localized;
  /** true when the task was generated from sensor data */
  auto?: boolean;
};

export const initialTasks: Task[] = [
  {
    id: "t1",
    title: {
      en: "Water the tomatoes and basil in Bed 1.",
      es: "Regar los tomates y la albahaca en la Cama 1.",
    },
    beds: [1],
    priority: "high",
    done: false,
    auto: true,
  },
  {
    id: "t2",
    title: { en: "Trim weeds in Bed 2", es: "Quitar la maleza en la Cama 2" },
    beds: [2],
    priority: "normal",
    done: false,
  },
  {
    id: "t3",
    title: {
      en: "Harvest produce in Beds 3 & 4",
      es: "Cosechar en las Camas 3 y 4",
    },
    beds: [3, 4],
    priority: "normal",
    done: false,
  },
  {
    id: "t4",
    title: {
      en: "Sweep up spilled soil by the shed",
      es: "Barrer la tierra derramada junto al cobertizo",
    },
    beds: [],
    priority: "normal",
    done: true,
    completedBy: "Maria",
    completedAt: { en: "Yesterday", es: "Ayer" },
  },
  {
    id: "t5",
    title: {
      en: "Add mulch around the pepper plants",
      es: "Agregar mantillo alrededor de los pimientos",
    },
    beds: [2, 3],
    priority: "normal",
    done: true,
    completedBy: "Jordan",
    completedAt: { en: "2 days ago", es: "Hace 2 días" },
  },
];

/* ------------------------------------------------------------------ */
/* Observations                                                        */
/* ------------------------------------------------------------------ */

export type ObservationStage = "seed" | "growth" | "harvest";

export type Observation = {
  id: string;
  stage: ObservationStage;
  plant: Localized;
  title: Localized;
  note: Localized;
  tags: Localized[];
  time: Localized;
  author: string;
};

export const stageLabels: Record<ObservationStage, Localized> = {
  seed: { en: "Seed Planting", es: "Siembra" },
  growth: { en: "Active Growth", es: "Crecimiento" },
  harvest: { en: "Harvest & Maintenance", es: "Cosecha y Mantenimiento" },
};

const today915: Localized = { en: "Today at 9:15 AM", es: "Hoy a las 9:15 AM" };

export const initialObservations: Observation[] = [
  {
    id: "o1",
    stage: "seed",
    plant: { en: "Zucchini", es: "Calabacita" },
    title: { en: "Seedling Sprouting Stage", es: "Etapa de Germinación" },
    note: {
      en: "Seeds germinated after 14 days. Six of eight seeds have sprouted.",
      es: "Las semillas germinaron después de 14 días. Seis de ocho semillas brotaron.",
    },
    tags: [
      { en: "Seedling", es: "Plántula" },
      { en: "Watered", es: "Regado" },
    ],
    time: today915,
    author: "Student",
  },
  {
    id: "o2",
    stage: "growth",
    plant: { en: "Heirloom Tomato", es: "Tomate Criollo" },
    title: { en: "Flowering & Pruning", es: "Floración y Poda" },
    note: {
      en: "First yellow blooms appearing on the two tallest plants. Removed suckers.",
      es: "Aparecen las primeras flores amarillas en las dos plantas más altas. Se quitaron los brotes.",
    },
    tags: [{ en: "Blooming", es: "Floreciendo" }],
    time: today915,
    author: "Student",
  },
  {
    id: "o3",
    stage: "growth",
    plant: { en: "Basil", es: "Albahaca" },
    title: { en: "Leaves Filling Out", es: "Hojas Creciendo" },
    note: {
      en: "Pinched off the flower buds so the plant keeps making leaves.",
      es: "Se cortaron los botones de flor para que la planta siga dando hojas.",
    },
    tags: [{ en: "Pruned", es: "Podado" }],
    time: { en: "Yesterday at 4:30 PM", es: "Ayer a las 4:30 PM" },
    author: "Volunteer",
  },
  {
    id: "o4",
    stage: "harvest",
    plant: { en: "Strawberry", es: "Fresa" },
    title: { en: "Berry Picking", es: "Recolección de Fresas" },
    note: {
      en: "Harvested 1.5 lbs of strawberries for this week's family pickup.",
      es: "Se cosecharon 1.5 lbs de fresas para la entrega a familias de esta semana.",
    },
    tags: [{ en: "Harvest", es: "Cosecha" }],
    time: today915,
    author: "Student",
  },
  {
    id: "o5",
    stage: "harvest",
    plant: { en: "String Beans", es: "Ejotes" },
    title: { en: "Bean Picking", es: "Recolección de Ejotes" },
    note: {
      en: "Harvested 2 lbs of string beans. Plants still flowering.",
      es: "Se cosecharon 2 lbs de ejotes. Las plantas siguen floreciendo.",
    },
    tags: [{ en: "Harvest", es: "Cosecha" }],
    time: today915,
    author: "Student",
  },
];

export const galleryPhotos: { id: string; caption: Localized; tint: string }[] = [
  { id: "g1", caption: { en: "Bed 1 tomatoes", es: "Tomates cama 1" }, tint: "from-red-100 to-orange-50" },
  { id: "g2", caption: { en: "First zucchini sprouts", es: "Primeros brotes de calabacita" }, tint: "from-lime-100 to-green-50" },
  { id: "g3", caption: { en: "Harvest day", es: "Día de cosecha" }, tint: "from-amber-100 to-yellow-50" },
  { id: "g4", caption: { en: "New compost bin", es: "Nuevo compostero" }, tint: "from-stone-200 to-stone-50" },
  { id: "g5", caption: { en: "Kids planting carrots", es: "Niños sembrando zanahorias" }, tint: "from-orange-100 to-amber-50" },
  { id: "g6", caption: { en: "Basil in bloom", es: "Albahaca en flor" }, tint: "from-emerald-100 to-green-50" },
  { id: "g7", caption: { en: "Pepper plants staked", es: "Pimientos con estacas" }, tint: "from-green-100 to-lime-50" },
  { id: "g8", caption: { en: "Sensor installed in Bed 2", es: "Sensor instalado en cama 2" }, tint: "from-sky-100 to-cyan-50" },
];

/* ------------------------------------------------------------------ */
/* Volunteer log                                                       */
/* ------------------------------------------------------------------ */

export type VolunteerEntry = {
  id: string;
  name: string;
  activity: Localized;
  hours: number;
  date: Localized;
};

export const initialVolunteerLog: VolunteerEntry[] = [
  {
    id: "v1",
    name: "Maria",
    activity: { en: "Watering Plants", es: "Regar las plantas" },
    hours: 1,
    date: { en: "Mon", es: "lun" },
  },
  {
    id: "v2",
    name: "Jordan",
    activity: { en: "Planting Seeds", es: "Sembrar semillas" },
    hours: 2,
    date: { en: "Tue", es: "mar" },
  },
  {
    id: "v3",
    name: "Ms. Lopez's class",
    activity: { en: "Watching Over Garden", es: "Cuidar el jardín" },
    hours: 5,
    date: { en: "Wed", es: "mié" },
  },
];

/* ------------------------------------------------------------------ */
/* Harvest & donations                                                 */
/* ------------------------------------------------------------------ */

export const harvestByCrop: { name: Localized; lbs: number }[] = [
  { name: { en: "Tomatoes", es: "Tomates" }, lbs: 18.4 },
  { name: { en: "Green peppers", es: "Pimientos verdes" }, lbs: 12.1 },
  { name: { en: "Red peppers", es: "Pimientos rojos" }, lbs: 9.6 },
  { name: { en: "Carrots", es: "Zanahorias" }, lbs: 8.2 },
  { name: { en: "String beans", es: "Ejotes" }, lbs: 6.5 },
  { name: { en: "Basil", es: "Albahaca" }, lbs: 2.3 },
];

export const harvestByMonth: { month: Localized; lbs: number }[] = [
  { month: { en: "Jun", es: "jun" }, lbs: 4 },
  { month: { en: "Jul", es: "jul" }, lbs: 11 },
  { month: { en: "Aug", es: "ago" }, lbs: 16 },
  { month: { en: "Sep", es: "sep" }, lbs: 14 },
  { month: { en: "Oct", es: "oct" }, lbs: 7 },
  { month: { en: "Nov", es: "nov" }, lbs: 10 },
];

export const familiesServedThisMonth = 23;

/* ------------------------------------------------------------------ */
/* Sensor time series (deterministic, seeded per bed)                  */
/* ------------------------------------------------------------------ */

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export type SensorRange = "24h" | "7d";

const weekdays: Localized<string[]> = {
  en: ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
  es: ["jue", "vie", "sáb", "dom", "lun", "mar", "mié"],
};

function timeLabels(range: SensorRange, lang: "en" | "es") {
  if (range === "7d") return weekdays[lang];
  return Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);
}

/** Soil moisture %, drying slowly with a watering bump. */
export function moistureSeries(bedId: number, range: SensorRange, lang: "en" | "es") {
  const bed = getBed(bedId);
  const rand = seeded(bedId * 17 + (range === "7d" ? 3 : 0));
  const labels = timeLabels(range, lang);
  const n = labels.length;
  const step = range === "24h" ? bed.dryingRate : bed.dryingRate * 6;
  const start = bed.moisture + step * (n - 1) * 0.55;
  const raw = labels.map((_, i) => {
    let v = start - step * i + (rand() - 0.5) * 2;
    // a watering event partway through the window
    if (i > n * 0.45) v += step * n * 0.4;
    return v;
  });
  // shift so the latest point matches the bed's current reading
  const offset = bed.moisture - raw[raw.length - 1];
  return labels.map((time, i) => ({
    time,
    Moisture: round1(Math.max(5, Math.min(60, raw[i] + offset))),
  }));
}

/** Soil temperature °F — daily sine. */
export function temperatureSeries(bedId: number, range: SensorRange, lang: "en" | "es") {
  const bed = getBed(bedId);
  const rand = seeded(bedId * 31 + (range === "7d" ? 5 : 0));
  return timeLabels(range, lang).map((time, i) => {
    const phase = range === "24h" ? Math.sin(((i - 9) / 24) * Math.PI * 2) * 6 : (rand() - 0.5) * 6;
    return { time, Temperature: round1(bed.temperature + phase + (rand() - 0.5) * 1.5) };
  });
}

/** Hours of strong sunlight per day for the last week. */
export function lightDaily(bedId: number, lang: "en" | "es") {
  const bed = getBed(bedId);
  const rand = seeded(bedId * 7);
  return weekdays[lang].map((day) => ({
    day,
    Sunlight: round1(Math.max(1.5, (bed.light / 100) * 9 + (rand() - 0.5) * 3)),
  }));
}

/** 14-day repot tracker: drying rate per day classified into status. */
export function repotHistory(bedId: number) {
  const bed = getBed(bedId);
  const rand = seeded(bedId * 101);
  return Array.from({ length: 14 }, (_, i) => {
    const trend = bed.dryingRate * (0.6 + (i / 13) * 0.4);
    const rate = round1(trend + (rand() - 0.5) * 0.4);
    const status: HealthStatus = rate >= 1.7 ? "critical" : rate >= 1.2 ? "warning" : "good";
    return { day: 14 - i, rate, status };
  });
}

export function repotStatus(bedId: number): HealthStatus {
  const rate = getBed(bedId).dryingRate;
  return rate >= 1.7 ? "critical" : rate >= 1.2 ? "warning" : "good";
}
