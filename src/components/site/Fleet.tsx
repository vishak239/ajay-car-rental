"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, type Car, type CarCategory, type SpotlightOrigin } from "@/lib/cars";
import { useCars } from "@/components/providers/CarsProvider";
import CarCard from "./CarCard";
import HeroScroll from "./HeroScroll";

export default function Fleet({
  onOpen,
}: {
  onOpen: (car: Car, origin: SpotlightOrigin) => void;
}) {
  const { cars } = useCars();
  const [category, setCategory] = useState<"All" | CarCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return cars.filter((car) => {
      const matchesCategory = category === "All" || car.category === category;
      const haystack = `${car.name} ${car.category} ${car.fuel} ${car.tagline}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [cars, category, query]);

  const availableCount = filtered.filter((car) => car.available).length;

  return (
    <section id="fleet" className="relative bg-obsidian pt-24 sm:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 bg-radial-fade" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">The Fleet</span>
            <h2 className="display-lg mt-5 text-white">
              Six machines. <span className="gold-text italic">One standard.</span>
            </h2>
            <p className="body-muted mt-5 max-w-xl">
              Every car is detailed, inspected and delivered with a full tank. Filter by
              body style or search by name — then reserve in under a minute on WhatsApp.
            </p>
          </div>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-smoke">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {availableCount} available
            </span>
            <span className="h-8 w-px bg-white/10" />
            <span>{filtered.length} of {cars.length} cars</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-white/[0.06] bg-carbon/60 p-4 backdrop-blur sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <span className="mr-1 hidden shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-smoke sm:flex">
              <SlidersHorizontal size={13} className="text-gold" /> Filter
            </span>
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                    active ? "text-obsidian" : "text-white/60 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleet-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gold"
                    />
                  )}
                  <span className="relative">{item}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[320px]">
            <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search cars, fuel, category…"
              aria-label="Search fleet"
              className="w-full rounded-full border border-white/10 bg-black/40 py-3 pl-11 pr-10 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gold/60 focus:ring-2 focus:ring-gold/10"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white/60 transition hover:bg-white/20 hover:text-white"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

      </div>

      <div className="relative mt-10">
        <HeroScroll>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((car) => (
                <CarCard key={car.id} car={car} onOpen={onOpen} dealIn={false} />
              ))}
            </AnimatePresence>
          </motion.div>
        </HeroScroll>
      </div>

      {filtered.length === 0 && (
        <div className="container-x">
          <div className="mt-4 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 py-20 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full border border-gold/30 bg-gold/5">
              <Search size={20} className="text-gold" />
            </div>
            <h3 className="mt-5 font-display text-2xl uppercase text-white">No cars found</h3>
            <p className="mt-2 max-w-sm text-sm text-smoke">
              Try a different category or clear your search to see the full fleet.
            </p>
            <button
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="btn-ghost mt-6"
            >
              Reset filters
            </button>
          </div>
        </div>
      )}

      <div className="pb-24 sm:pb-32" />
    </section>
  );
}
