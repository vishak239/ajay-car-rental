export type CabinBody = "offroad" | "muv" | "sedan" | "suv" | "hatch" | "ev";

export interface CabinRow {
  id: string;
  label: string;
  seats: number;
  kind: "captain" | "bench";
}

export interface InteriorLayout {
  id: string;
  title: string;
  body: CabinBody;
  rows: CabinRow[];
  cockpit: string;
  boot: string;
}

export const INTERIOR_LAYOUTS: InteriorLayout[] = [
  {
    id: "offroad-open-4",
    title: "4-Seat Open-Top 4x4 Off-Roader",
    body: "offroad",
    rows: [
      { id: "front", label: "Front Bucket Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Jump Seats", seats: 2, kind: "bench" },
    ],
    cockpit: "Command driving position, low-range 4x4 lever and roll-cage bracing.",
    boot: "Open utility bay with recovery-kit stowage.",
  },
  {
    id: "muv-7-captain",
    title: "7-Seat 3-Row Captain/Bench Cabin",
    body: "muv",
    rows: [
      { id: "front", label: "Front Captain Seats", seats: 2, kind: "captain" },
      { id: "middle", label: "Middle Captain Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Bench", seats: 3, kind: "bench" },
    ],
    cockpit: "High-set dashboard, automatic selector and cooled centre box.",
    boot: "Boot space with the third row upright, expandable when folded.",
  },
  {
    id: "muv-6-captain",
    title: "6-Seat 3-Row Captain Cabin",
    body: "muv",
    rows: [
      { id: "front", label: "Front Captain Seats", seats: 2, kind: "captain" },
      { id: "middle", label: "Middle Captain Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Captain Seats", seats: 2, kind: "captain" },
    ],
    cockpit: "Twin-tone dash with a wide centre console and rear climate controls.",
    boot: "Deep boot behind the third row with under-floor stowage.",
  },
  {
    id: "suv-5",
    title: "5-Seat SUV Cabin",
    body: "suv",
    rows: [
      { id: "front", label: "Front Bucket Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Bench", seats: 3, kind: "bench" },
    ],
    cockpit: "Raised console, drive-mode selector and panoramic roof header.",
    boot: "Flat-folding rear bench opens a long luggage deck.",
  },
  {
    id: "sedan-5",
    title: "5-Seat Executive Sedan",
    body: "sedan",
    rows: [
      { id: "front", label: "Front Bucket Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Executive Bench", seats: 3, kind: "bench" },
    ],
    cockpit: "Low-slung dash, leather wheel and a wide centre armrest.",
    boot: "Long executive boot with a flat, carpeted floor.",
  },
  {
    id: "hatch-5",
    title: "Compact Hatchback",
    body: "hatch",
    rows: [
      { id: "front", label: "Front Bucket Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Bench", seats: 3, kind: "bench" },
    ],
    cockpit: "Compact dash with a touchscreen stack and slim centre tunnel.",
    boot: "Compact boot with a 60:40 split rear bench.",
  },
  {
    id: "ev-5",
    title: "5-Seat Electric Crossover",
    body: "ev",
    rows: [
      { id: "front", label: "Front Bucket Seats", seats: 2, kind: "captain" },
      { id: "rear", label: "Rear Bench", seats: 3, kind: "bench" },
    ],
    cockpit: "Minimal dash, rotary drive selector and a flat-floor battery pack.",
    boot: "350 L boot over a flat floor battery pack, charge port at the flank.",
  },
];

export type MatchConfidence = "override" | "name" | "seats" | "category";

export interface InteriorMatch {
  layout: InteriorLayout;
  confidence: MatchConfidence;
  reason: string;
}

export interface InteriorCandidate {
  name: string;
  category: string;
  seats: number;
  interior?: string;
}

const KEYWORDS: Array<{ id: string; test: RegExp; label: string }> = [
  { id: "ev-5", test: /\b(ev|electric)\b|nexon ev|zs ev|ioniq|kona|\bbyd\b|tiago ev|comet/, label: "electric drivetrain" },
  { id: "offroad-open-4", test: /thar|jimny|gypsy|wrangler|gurkha|off-?road|4x4/, label: "off-road body" },
  { id: "muv-7-captain", test: /innova|crysta|ertiga|\bxl6\b|marazzo|carnival|vellfire|alphard|\bmuv\b|\bmpv\b|7[ -]?seat/, label: "three-row MPV" },
  { id: "sedan-5", test: /\bcity\b|verna|ciaz|amaze|dzire|accord|camry|octavia|superb|slavia|virtus|sedan/, label: "sedan body" },
  { id: "hatch-5", test: /swift|\bi20\b|baleno|altroz|tiago|wagon-?r|kwid|\bc3\b|polo|hatch/, label: "hatchback body" },
  { id: "suv-5", test: /creta|seltos|scorpio|\bxuv\b|harrier|safari|fortuner|gloster|compass|kushaq|taigun|venue|sonet|magnite|kiger|\bsuv\b/, label: "SUV body" },
];

function byId(id: string): InteriorLayout | undefined {
  return INTERIOR_LAYOUTS.find((layout) => layout.id === id);
}

function fromCategory(category: string): string {
  switch (category) {
    case "MUV":
      return "muv-7-captain";
    case "Sedan":
      return "sedan-5";
    case "Hatchback":
      return "hatch-5";
    case "Electric":
      return "ev-5";
    default:
      return "suv-5";
  }
}

export function matchInterior(candidate: InteriorCandidate): InteriorMatch {
  const override = candidate.interior && candidate.interior !== "auto" ? byId(candidate.interior) : undefined;
  if (override) {
    return { layout: override, confidence: "override", reason: "Admin override" };
  }

  const name = candidate.name.toLowerCase();

  for (const rule of KEYWORDS) {
    if (!rule.test.test(name)) continue;
    const layout = byId(rule.id);
    if (!layout) continue;
    // A 6-seat three-row MPV keeps its captain layout instead of the bench.
    if (layout.id === "muv-7-captain" && candidate.seats === 6) {
      return {
        layout: byId("muv-6-captain") ?? layout,
        confidence: "name",
        reason: `Name match · ${rule.label}`,
      };
    }
    return { layout, confidence: "name", reason: `Name match · ${rule.label}` };
  }

  if (candidate.seats >= 7) {
    return {
      layout: byId("muv-7-captain") ?? INTERIOR_LAYOUTS[0],
      confidence: "seats",
      reason: `${candidate.seats} seats detected`,
    };
  }
  if (candidate.seats === 6) {
    return {
      layout: byId("muv-6-captain") ?? INTERIOR_LAYOUTS[0],
      confidence: "seats",
      reason: "6 seats detected",
    };
  }

  const layout = byId(fromCategory(candidate.category)) ?? INTERIOR_LAYOUTS[0];
  return { layout, confidence: "category", reason: `Category · ${candidate.category}` };
}
