// Metadata for the 22 crop labels in Crop_recommendation.csv.
// Used to render the Recommendation Showcase without external imagery —
// each crop gets a category, an accent tone, and a short field note.

export const CROP_META = {
  rice: {
    label: "Rice",
    category: "Cereal",
    tone: "#0e9f6e",
    blurb: "Thrives in flooded paddies with high humidity and steady warmth.",
  },
  maize: {
    label: "Maize",
    category: "Cereal",
    tone: "#c9a227",
    blurb: "Deep-rooted grain that rewards balanced nitrogen and full sun.",
  },
  chickpea: {
    label: "Chickpea",
    category: "Legume",
    tone: "#b08968",
    blurb: "A drought-tolerant pulse suited to cooler, drier growing windows.",
  },
  kidneybeans: {
    label: "Kidney Beans",
    category: "Legume",
    tone: "#a13d3d",
    blurb: "Needs well-drained loam and moderate rainfall through pod-fill.",
  },
  pigeonpeas: {
    label: "Pigeon Peas",
    category: "Legume",
    tone: "#8a6d3b",
    blurb: "A resilient legume that fixes nitrogen back into tired soil.",
  },
  mothbeans: {
    label: "Moth Beans",
    category: "Legume",
    tone: "#a67c52",
    blurb: "Built for arid conditions and sandy, fast-draining fields.",
  },
  mungbean: {
    label: "Mung Bean",
    category: "Legume",
    tone: "#4f9d4f",
    blurb: "Short-season pulse that favours warm days and light soil.",
  },
  blackgram: {
    label: "Black Gram",
    category: "Legume",
    tone: "#4a4a4a",
    blurb: "Compact legume tolerant of humid, monsoon-fed conditions.",
  },
  lentil: {
    label: "Lentil",
    category: "Legume",
    tone: "#b5651d",
    blurb: "Cool-season crop that prefers moderate rain and neutral pH.",
  },
  pomegranate: {
    label: "Pomegranate",
    category: "Fruit",
    tone: "#c0392b",
    blurb: "Hardy orchard fruit that tolerates heat once established.",
  },
  banana: {
    label: "Banana",
    category: "Fruit",
    tone: "#e0b400",
    blurb: "Heavy feeder needing consistent moisture and rich potassium.",
  },
  mango: {
    label: "Mango",
    category: "Fruit",
    tone: "#e8871e",
    blurb: "Tropical tree crop rewarding warm, well-drained highland soil.",
  },
  grapes: {
    label: "Grapes",
    category: "Fruit",
    tone: "#6c3483",
    blurb: "Vineyard fruit that prefers moderate rainfall and open sun.",
  },
  watermelon: {
    label: "Watermelon",
    category: "Fruit",
    tone: "#2e8b57",
    blurb: "Sprawling vine crop needing sandy soil and steady warmth.",
  },
  muskmelon: {
    label: "Muskmelon",
    category: "Fruit",
    tone: "#e0a227",
    blurb: "Sweet melon that favours dry air and warm root zones.",
  },
  apple: {
    label: "Apple",
    category: "Fruit",
    tone: "#c0392b",
    blurb: "Temperate orchard fruit that needs cooler nights to fruit well.",
  },
  orange: {
    label: "Orange",
    category: "Fruit",
    tone: "#e2751f",
    blurb: "Citrus tree favouring humid subtropics and acidic soil.",
  },
  papaya: {
    label: "Papaya",
    category: "Fruit",
    tone: "#e2a13d",
    blurb: "Fast-growing tropical fruit sensitive to waterlogging.",
  },
  coconut: {
    label: "Coconut",
    category: "Fruit",
    tone: "#8a6d3b",
    blurb: "Coastal palm suited to high humidity and sandy soils.",
  },
  cotton: {
    label: "Cotton",
    category: "Cash Crop",
    tone: "#8395a7",
    blurb: "Fibre crop wanting long warm seasons and deep soil.",
  },
  jute: {
    label: "Jute",
    category: "Cash Crop",
    tone: "#5c8a3a",
    blurb: "Fibre crop that favours humid deltas and alluvial soil.",
  },
  coffee: {
    label: "Coffee",
    category: "Cash Crop",
    tone: "#5b3a29",
    blurb: "Shade-loving shrub thriving in cool highland microclimates.",
  },
};

export function getCropMeta(key) {
  if (!key) return null;
  const normalized = String(key).trim().toLowerCase().replace(/\s+/g, "");
  return (
    CROP_META[normalized] ?? {
      label: key,
      category: "Crop",
      tone: "#0e9f6e",
      blurb: "Recommended based on your current sensor telemetry.",
    }
  );
}

export const PARAMETER_META = {
  N: {
    label: "Nitrogen",
    unit: "mg/kg",
    short: "N",
    description: "Available soil nitrogen",
  },
  P: {
    label: "Phosphorus",
    unit: "mg/kg",
    short: "P",
    description: "Available soil phosphorus",
  },
  K: {
    label: "Potassium",
    unit: "mg/kg",
    short: "K",
    description: "Available soil potassium",
  },
  temperature: {
    label: "Temperature",
    unit: "°C",
    short: "Temp",
    description: "Ambient air temperature",
  },
  humidity: {
    label: "Humidity",
    unit: "%",
    short: "Hum",
    description: "Relative air humidity",
  },
  // ph: {
  //   label: "Soil pH",
  //   unit: "pH",
  //   short: "pH",
  //   description: "Soil acidity / alkalinity",
  // },
  rainfall: {
    label: "Rainfall",
    unit: "mm",
    short: "Rain",
    description: "Cumulative rainfall",
  },
};

export const PARAMETER_ORDER = [
  "N",
  "P",
  "K",
  "temperature",
  "humidity",
  "rainfall",
];
