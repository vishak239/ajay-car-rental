"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowUpRight, Fuel, Gauge, Users } from "lucide-react";
import { carImageUrl, type Car, type SpotlightOrigin } from "@/lib/cars";
import { formatINR } from "@/lib/format";

export default function CarCard({
  car,
  onOpen,
  dealIn = true,
}: {
  car: Car;
  onOpen: (car: Car, origin: SpotlightOrigin) => void;
  dealIn?: boolean;
}) {
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });
  const imageRef = useRef<HTMLDivElement | null>(null);

  const open = () => {
    const el = imageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    onOpen(car, { x: rect.left, y: rect.top, width: rect.width, height: rect.height });
  };

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(-py * 10);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      layout
      data-deal
      initial={dealIn ? { opacity: 0, y: 26 } : false}
      animate={dealIn ? { opacity: 1, y: 0 } : undefined}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000"
    >
      <motion.article
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={open}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open ${car.name} in the 3D spotlight stage`}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="card-lux preserve-3d group flex h-full cursor-pointer flex-col shadow-card outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-gold/60"
      >
        <div ref={imageRef} className="relative h-52 overflow-hidden sm:h-56">
          <Image
            src={carImageUrl(car.image, 900)}
            unoptimized={car.image.startsWith("data:")}
            alt={car.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07] ${
              car.available ? "" : "grayscale-[65%]"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/10 to-transparent" />

          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
            <span className="whitespace-nowrap rounded-full border border-gold/40 bg-obsidian/70 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-gold backdrop-blur sm:px-3 sm:py-1 sm:text-[9px] sm:tracking-[0.2em]">
              {car.category}
            </span>
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] backdrop-blur sm:px-3 sm:py-1 sm:text-[9px] sm:tracking-[0.16em] ${
                car.available
                  ? "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                  : "border border-white/15 bg-black/60 text-white/60"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  car.available ? "bg-emerald-400" : "bg-white/50"
                }`}
              />
              {car.available ? "Available" : "Booked"}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 transition group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-[26px] uppercase leading-none tracking-[0.02em] text-white">
                {car.name}
              </h3>
              <p className="mt-2 text-xs text-smoke">{car.tagline}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-[10px] uppercase tracking-[0.12em] text-white/55">
            <span className="flex items-center gap-1.5">
              <Users size={13} className="text-gold/80" /> {car.seats} Seats
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge size={13} className="text-gold/80" /> {car.transmission === "Automatic" ? "Auto" : "Manual"}
            </span>
            <span className="flex items-center gap-1.5">
              <Fuel size={13} className="text-gold/80" /> {car.fuel}
            </span>
          </div>

          <div className="my-5 hairline" />

          <div className="mt-auto flex items-end justify-between gap-3">
            <div>
              <div className="font-display text-3xl leading-none text-white">
                {formatINR(car.pricePerDay)}
              </div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-smoke">per day</div>
            </div>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                open();
              }}
              className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] transition ${
                car.available
                  ? "bg-gold text-obsidian hover:shadow-[0_14px_40px_-12px_rgba(245,158,11,0.8)]"
                  : "border border-white/10 bg-white/[0.03] text-white/55 hover:border-gold/40 hover:text-gold"
              }`}
            >
              {car.available ? "Inspect" : "View"}
              <ArrowUpRight
                size={13}
                className="transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
