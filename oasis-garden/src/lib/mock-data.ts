/**
 * Static garden content that isn't in the database (yet).
 *
 * - Beds + sensor readings: mock values until the sensors are installed.
 * - Plants: Plant Passport content, edited here in code.
 * - Families served: no data source yet.
 *
 * Tasks, observations, photos, volunteer hours and harvests now live in
 * Supabase (see src/prisma/contract.prisma and src/lib/data/garden.ts).
 * Human-readable fields are `{ en, es }` so the language switch works.
 */
import type { BedId, ObservationStage } from "@/lib/garden-types";
import type { Localized } from "@/lib/i18n";

export type { BedId };

/* ------------------------------------------------------------------ */
/* Beds                                                                */
/* ------------------------------------------------------------------ */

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
/* Observations                                                        */
/* ------------------------------------------------------------------ */

export const stageLabels: Record<ObservationStage, Localized> = {
  seed: { en: "Seed Planting", es: "Siembra" },
  growth: { en: "Active Growth", es: "Crecimiento" },
  harvest: { en: "Harvest & Maintenance", es: "Cosecha y Mantenimiento" },
};

/* ------------------------------------------------------------------ */
/* Families served                                                     */
/* ------------------------------------------------------------------ */

/** No data source yet: update by hand. */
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
