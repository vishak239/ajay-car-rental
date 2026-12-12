export type CarCategory = "SUV" | "Sedan" | "Hatchback" | "MUV" | "Electric";

export interface SpotlightOrigin {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type FuelType = "Petrol" | "Diesel" | "Electric" | "Hybrid";
export type Transmission = "Automatic" | "Manual";

export interface Car {
  id: string;
  name: string;
  category: CarCategory;
  pricePerDay: number;
  seats: number;
  transmission: Transmission;
  fuel: FuelType;
  image: string;
  available: boolean;
  tagline: string;
  features: string[];
  /** Optional admin override for the auto-detected cabin layout id. */
  interior?: string;
}

export const CATEGORIES: Array<"All" | CarCategory> = [
  "All",
  "SUV",
  "Sedan",
  "Hatchback",
  "MUV",
  "Electric",
];

const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const HERO_IMAGE = unsplash("photo-1503376780353-7e6692767b70", 2000);
export const EXPERIENCE_IMAGE = unsplash("photo-1494976388531-d1058494cdd8", 1600);

export const PRESET_PHOTOS: Array<{ label: string; url: string }> = [
  { label: "Midnight Coupe", url: unsplash("photo-1503376780353-7e6692767b70", 900) },
  { label: "Garage Glow", url: unsplash("photo-1533106418989-88406c7cc8ca", 900) },
  { label: "Mountain SUV", url: unsplash("photo-1519641471654-76ce0107ad1b", 900) },
  { label: "Desert 4x4", url: unsplash("photo-1533473359331-0135ef1b58bf", 900) },
  { label: "City Sedan", url: unsplash("photo-1502877338535-766e1452684a", 900) },
  { label: "Compact Hatch", url: unsplash("photo-1549317661-bd32c8ce0db2", 900) },
  { label: "Neon Electric", url: unsplash("photo-1590362891991-f776e747a588", 900) },
  { label: "Muscle Classic", url: unsplash("photo-1494976388531-d1058494cdd8", 900) },
  { label: "Road Cruiser", url: unsplash("photo-1568605117036-5fe5e7bab0b7", 900) },
  { label: "Showroom Red", url: unsplash("photo-1583121274602-3e2820c69888", 900) },
  { label: "Silver Tourer", url: unsplash("photo-1617469767053-d3b523a0b982", 900) },
  { label: "Street Sport", url: unsplash("photo-1618843479313-40f8afb4b4d8", 900) },
];

export const DEFAULT_CARS: Car[] = [
  {
    id: "thar-4x4",
    name: "Mahindra Thar 4x4",
    category: "SUV",
    pricePerDay: 4500,
    seats: 4,
    transmission: "Manual",
    fuel: "Diesel",
    image: unsplash("photo-1533473359331-0135ef1b58bf"),
    available: true,
    tagline: "Built for the untamed road.",
    features: ["4x4 Drivetrain", "Convertible Top", "Hill Assist", "All-Terrain Tyres"],
  },
  {
    id: "creta-sx",
    name: "Hyundai Creta SX",
    category: "SUV",
    pricePerDay: 3200,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image: unsplash("photo-1519641471654-76ce0107ad1b"),
    available: true,
    tagline: "The city SUV, redefined.",
    features: ["Panoramic Sunroof", "Ventilated Seats", "ADAS", "Bose Audio"],
  },
  {
    id: "swift-vxi",
    name: "Maruti Swift VXI",
    category: "Hatchback",
    pricePerDay: 1800,
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    image: unsplash("photo-1549317661-bd32c8ce0db2"),
    available: true,
    tagline: "Light, quick, endlessly agile.",
    features: ["26 kmpl", "SmartPlay Infotainment", "Rear Camera", "Keyless Entry"],
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    category: "MUV",
    pricePerDay: 4000,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    image: unsplash("photo-1617469767053-d3b523a0b982"),
    available: true,
    tagline: "Seven seats. Zero compromise.",
    features: ["Captain Seats", "Rear AC Vents", "7 Airbags", "Cruise Control"],
  },
  {
    id: "city-zx",
    name: "Honda City ZX",
    category: "Sedan",
    pricePerDay: 2600,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image: unsplash("photo-1502877338535-766e1452684a"),
    available: true,
    tagline: "Executive comfort, effortless drive.",
    features: ["Sunroof", "LaneWatch Camera", "Leather Cabin", "Alexa Remote"],
  },
  {
    id: "nexon-ev",
    name: "Tata Nexon EV",
    category: "Electric",
    pricePerDay: 2900,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    image: unsplash("photo-1590362891991-f776e747a588"),
    available: false,
    tagline: "Silent power. 465 km range.",
    features: ["465 km Range", "Fast Charging", "Regen Braking", "Connected Tech"],
  },
];

export const DEFAULT_WHATSAPP = "919876543210";

export const FLEET_STORAGE_KEY = "ajay.fleet.v1";
export const WHATSAPP_STORAGE_KEY = "ajay.whatsapp.v1";
export const ADMIN_SESSION_KEY = "ajay.admin.unlocked";

export const ADMIN_PIN = "1234";

export function carImageUrl(src: string, width = 1200): string {
  if (!src) return HERO_IMAGE;
  if (src.startsWith("https://images.unsplash.com/")) {
    const [base, query] = src.split("?");
    const params = new URLSearchParams(query ?? "");
    params.set("w", String(width));
    params.set("q", "80");
    params.set("auto", "format");
    params.set("fit", "crop");
    return `${base}?${params.toString()}`;
  }
  return src;
}
