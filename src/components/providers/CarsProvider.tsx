"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_CARS,
  DEFAULT_WHATSAPP,
  FLEET_STORAGE_KEY,
  WHATSAPP_STORAGE_KEY,
  sanitizeFleet,
  type Car,
} from "@/lib/cars";
import { isValidWhatsAppNumber, safeJsonParse } from "@/lib/security";
import { normalizePhone } from "@/lib/whatsapp";

interface CarsContextValue {
  cars: Car[];
  whatsapp: string;
  hydrated: boolean;
  addCar: (car: Omit<Car, "id">) => Car;
  updateCar: (id: string, patch: Partial<Car>) => void;
  toggleAvailability: (id: string) => void;
  deleteCar: (id: string) => void;
  setWhatsapp: (value: string) => void;
  resetFleet: () => void;
}

const CarsContext = createContext<CarsContextValue | null>(null);

function makeId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `${base || "car"}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Tampered payloads fall back to the seed fleet; a deliberately emptied fleet stays empty. */
function cleanFleet(raw: unknown[]): Car[] {
  const clean = sanitizeFleet(raw);
  return clean.length === 0 && raw.length > 0 ? DEFAULT_CARS : clean;
}

export default function CarsProvider({ children }: { children: React.ReactNode }) {
  const [cars, setCars] = useState<Car[]>(DEFAULT_CARS);
  const [whatsapp, setWhatsappState] = useState(DEFAULT_WHATSAPP);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const parsedFleet = safeJsonParse(window.localStorage.getItem(FLEET_STORAGE_KEY));
      if (Array.isArray(parsedFleet)) setCars(cleanFleet(parsedFleet));
      const storedPhone = normalizePhone(
        window.localStorage.getItem(WHATSAPP_STORAGE_KEY) ?? ""
      );
      if (isValidWhatsAppNumber(storedPhone)) setWhatsappState(storedPhone);
    } catch {
      /* corrupted storage falls back to defaults */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(cars));
    } catch {
      /* storage full or blocked */
    }
  }, [cars, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WHATSAPP_STORAGE_KEY, whatsapp);
    } catch {
      /* storage full or blocked */
    }
  }, [whatsapp, hydrated]);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === FLEET_STORAGE_KEY && event.newValue) {
        const parsedFleet = safeJsonParse(event.newValue);
        if (Array.isArray(parsedFleet)) setCars(cleanFleet(parsedFleet));
      }
      if (event.key === WHATSAPP_STORAGE_KEY && event.newValue) {
        const syncedPhone = normalizePhone(event.newValue);
        if (isValidWhatsAppNumber(syncedPhone)) setWhatsappState(syncedPhone);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const addCar = useCallback((car: Omit<Car, "id">) => {
    const created: Car = { ...car, id: makeId(car.name) };
    setCars((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateCar = useCallback((id: string, patch: Partial<Car>) => {
    setCars((prev) => prev.map((car) => (car.id === id ? { ...car, ...patch } : car)));
  }, []);

  const toggleAvailability = useCallback((id: string) => {
    setCars((prev) =>
      prev.map((car) => (car.id === id ? { ...car, available: !car.available } : car))
    );
  }, []);

  const deleteCar = useCallback((id: string) => {
    setCars((prev) => prev.filter((car) => car.id !== id));
  }, []);

  const setWhatsapp = useCallback((value: string) => {
    setWhatsappState(value);
  }, []);

  const resetFleet = useCallback(() => {
    setCars(DEFAULT_CARS);
    setWhatsappState(DEFAULT_WHATSAPP);
  }, []);

  const value = useMemo(
    () => ({
      cars,
      whatsapp,
      hydrated,
      addCar,
      updateCar,
      toggleAvailability,
      deleteCar,
      setWhatsapp,
      resetFleet,
    }),
    [
      cars,
      whatsapp,
      hydrated,
      addCar,
      updateCar,
      toggleAvailability,
      deleteCar,
      setWhatsapp,
      resetFleet,
    ]
  );

  return <CarsContext.Provider value={value}>{children}</CarsContext.Provider>;
}

export function useCars(): CarsContextValue {
  const ctx = useContext(CarsContext);
  if (!ctx) throw new Error("useCars must be used within CarsProvider");
  return ctx;
}
