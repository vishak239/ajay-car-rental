"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  User,
  Users,
  X,
} from "lucide-react";
import { carImageUrl, type Car, type SpotlightOrigin } from "@/lib/cars";
import { addDaysISO, formatDate, formatINR, rentalDays, todayISO } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useCars } from "@/components/providers/CarsProvider";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const FIELD =
  "w-full border-0 border-b border-white/15 bg-transparent px-1 py-2.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gold";

export default function CarSpotlight({
  car,
  origin,
  onClose,
}: {
  car: Car;
  origin?: SpotlightOrigin;
  onClose: () => void;
}) {
  const { whatsapp, updateCar } = useCars();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [name, setName] = useState("");
  const [pickupDate, setPickupDate] = useState(todayISO());
  const [dropDate, setDropDate] = useState(addDaysISO(todayISO(), 2));
  const [location, setLocation] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const tiltX = useSpring(0, { stiffness: 130, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 130, damping: 18 });

  const days = useMemo(() => rentalDays(pickupDate, dropDate), [pickupDate, dropDate]);
  const total = days * car.pricePerDay;

  // Pop the car forward from its card position toward the centre of the stage.
  const start = useMemo(() => {
    if (typeof window === "undefined" || !origin) {
      return { x: 0, y: 48, scale: 0.72 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const originCx = origin.x + origin.width / 2;
    const originCy = origin.y + origin.height / 2;
    return {
      x: originCx - vw / 2,
      y: originCy - vh * 0.44,
      scale: Math.min(1, Math.max(0.18, origin.width / (vw * 0.72))),
    };
  }, [origin]);

  useEffect(() => {
    const lenis = window.__lenis;
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [onClose]);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 14);
    tiltX.set(-py * 10);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!pickupDate) next.pickupDate = "Choose a pickup date.";
    if (!dropDate || dropDate <= pickupDate) next.dropDate = "Drop must be after pickup.";
    if (location.trim().length < 2) next.location = "Where should we deliver?";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const message = [
      "Hello Ajay Car Rental! I would like to reserve a car.",
      "",
      `Car: ${car.name}`,
      `Type: ${car.category}`,
      `Pickup: ${formatDate(pickupDate)}`,
      `Drop: ${formatDate(dropDate)}`,
      `Duration: ${days} ${days === 1 ? "day" : "days"}`,
      `Rate: ${formatINR(car.pricePerDay)} / day`,
      `Estimated total: ${formatINR(total)}`,
      `Location: ${location.trim()}`,
      "",
      `Name: ${name.trim()}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    updateCar(car.id, { available: false });
    window.open(buildWhatsAppLink(whatsapp, message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const specs = [
    { label: "Transmission", value: car.transmission, Icon: Gauge },
    { label: "Fuel Type", value: car.fuel, Icon: Fuel },
    { label: "Seating", value: `${car.seats} Seats`, Icon: Users },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${car.name} 3D spotlight stage`}
      className="fixed inset-0 z-[120] overflow-y-auto bg-black"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-12%] h-[72vh] w-[72vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.18),transparent_66%)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.86)_100%)]" />
      </div>

      <div
        onClick={(event) => event.stopPropagation()}
        className="relative mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col px-5 py-6 sm:px-8 lg:px-10"
      >
        {/* top bar */}
        <div className="flex items-center justify-between">
          <span className="eyebrow">3D Inspection Stage</span>
          <button
            onClick={onClose}
            aria-label="Close spotlight"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition hover:border-gold/50 hover:text-gold"
          >
            <X size={18} />
          </button>
        </div>

        {/* main stage */}
        <div className="relative flex flex-1 items-center justify-center py-6">
          {/* left HUD */}
          <div className="absolute left-0 top-1/2 hidden w-[260px] -translate-y-1/2 lg:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">Vehicle Type</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,3.4vw,3.4rem)] uppercase leading-[0.9] text-white">
              {car.name}
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-smoke">{car.category}</p>
            <div className="mt-5 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
            <p className="mt-5 text-[11px] leading-relaxed text-white/45">{car.tagline}</p>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.28em] text-smoke">Price per day</p>
              <p className="mt-2 font-display text-5xl leading-none text-gold">
                {formatINR(car.pricePerDay)}
              </p>
            </div>
          </div>

          {/* right HUD */}
          <div className="absolute right-0 top-1/2 hidden w-[240px] -translate-y-1/2 lg:block">
            <p className="text-right text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
              Key Specs
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {specs.map(({ label, value, Icon }) => (
                <div key={label} className="flex items-center justify-end gap-3 text-right">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.24em] text-white/35">{label}</p>
                    <p className="mt-0.5 text-sm text-white">{value}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/25 text-gold">
                    <Icon size={15} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* floating car + turntable */}
          <motion.div
            initial={{ x: start.x, y: start.y, scale: start.scale, opacity: 0, filter: "blur(18px)" }}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.9 }}
            className="relative w-[min(880px,90vw)]"
          >
            <div
              style={{ perspective: "1200px" }}
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              className="relative"
            >
              <motion.div
                style={{ rotateX: 16, transformStyle: "preserve-3d", transformPerspective: 1200 }}
              >
                <motion.div
                  style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
                  className="relative"
                >
                  {/* the car — melted into pure black, zero boxy edges */}
                  <div
                    className="relative z-10"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 55% 49% at 52% 60%, #000 32%, rgba(0,0,0,0.82) 58%, transparent 82%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 55% 49% at 52% 60%, #000 32%, rgba(0,0,0,0.82) 58%, transparent 82%)",
                    }}
                  >
                    <Image
                      src={carImageUrl(car.image, 1600)}
                      alt={car.name}
                      width={1600}
                      height={1000}
                      priority
                      draggable={false}
                      className="h-auto w-full select-none"
                      style={{ filter: "brightness(0.76) contrast(1.18) saturate(1.05)" }}
                    />
                    {/* edge vignette — dissolve the photo's street/wall backdrop into black */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_44%_at_52%_60%,transparent_24%,rgba(0,0,0,0.85)_58%,#000_88%)]" />
                  </div>

                  {/* premium warm gold studio underglow beneath the tires */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-[30%] z-20 mx-auto h-[110px] w-[64%] mix-blend-screen">
                    <div className="absolute inset-0 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,176,32,0.45),rgba(245,158,11,0.12)_48%,transparent_76%)] blur-2xl" />
                    <div className="absolute left-1/2 top-[52%] h-[44%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,224,150,0.78),rgba(245,158,11,0.22)_52%,transparent_80%)] blur-xl" />
                    <div className="absolute left-1/2 top-[58%] h-[20%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,240,190,0.82),transparent_72%)] blur-md" />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* mobile HUD */}
        <div className="mt-2 flex flex-col items-center gap-2 text-center lg:hidden">
          <h2 className="font-display text-3xl uppercase leading-none text-white">{car.name}</h2>
          <p className="text-[10px] uppercase tracking-[0.24em] text-smoke">{car.category}</p>
          <p className="font-display text-3xl leading-none text-gold">
            {formatINR(car.pricePerDay)}
            <span className="ml-1 text-[10px] uppercase tracking-[0.2em] text-smoke">/ day</span>
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-white/55">
            <span>{car.transmission}</span>
            <span className="text-gold/50">•</span>
            <span>{car.fuel}</span>
            <span className="text-gold/50">•</span>
            <span>{car.seats} Seats</span>
          </div>
        </div>

        {/* actions */}
        <div className="mt-6 flex flex-col items-center gap-3 pb-4">
          {!sent && (
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              disabled={!car.available}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-gold px-10 py-4 text-[12px] font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_0_44px_-6px_rgba(245,158,11,0.85)] transition hover:shadow-[0_0_64px_-4px_rgba(245,158,11,1)] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40 disabled:shadow-none"
            >
              <WhatsAppIcon size={18} />
              {car.available ? "Book Now" : "Currently Unavailable"}
              {car.available && (
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40 underline-offset-4 transition hover:text-white hover:underline"
          >
            Close
          </button>
        </div>

        {/* quick WhatsApp booking inputs */}
        <AnimatePresence>
          {bookingOpen && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-8 w-full max-w-2xl"
            >
              {sent ? (
                <div className="flex flex-col items-center gap-3 py-4 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                    <CheckCircle2 size={26} className="text-emerald-400" />
                  </span>
                  <h3 className="font-display text-2xl uppercase text-white">Request sent</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-smoke">
                    WhatsApp should have opened with your booking for{" "}
                    <span className="text-white">{car.name}</span>. It is now marked{" "}
                    <span className="text-gold">unavailable</span> in the fleet.
                  </p>
                  <button type="button" onClick={onClose} className="btn-ghost mt-2">
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="mx-auto mb-6 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                  <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="label-xs" htmlFor="spotlight-name">
                        <User size={11} className="mr-1 inline text-gold" /> Customer name
                      </label>
                      <input
                        id="spotlight-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your full name"
                        autoFocus
                        className={FIELD}
                      />
                      {errors.name && <p className="mt-1 text-[11px] text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label-xs" htmlFor="spotlight-pickup">
                        <CalendarDays size={11} className="mr-1 inline text-gold" /> Pickup date
                      </label>
                      <input
                        id="spotlight-pickup"
                        type="date"
                        value={pickupDate}
                        min={todayISO()}
                        onChange={(event) => {
                          setPickupDate(event.target.value);
                          if (dropDate <= event.target.value) {
                            setDropDate(addDaysISO(event.target.value, 1));
                          }
                        }}
                        className={`${FIELD} [color-scheme:dark]`}
                      />
                      {errors.pickupDate && (
                        <p className="mt-1 text-[11px] text-red-400">{errors.pickupDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="label-xs" htmlFor="spotlight-drop">
                        <CalendarDays size={11} className="mr-1 inline text-gold" /> Drop date
                      </label>
                      <input
                        id="spotlight-drop"
                        type="date"
                        value={dropDate}
                        min={addDaysISO(pickupDate, 1)}
                        onChange={(event) => setDropDate(event.target.value)}
                        className={`${FIELD} [color-scheme:dark]`}
                      />
                      {errors.dropDate && (
                        <p className="mt-1 text-[11px] text-red-400">{errors.dropDate}</p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label-xs" htmlFor="spotlight-location">
                        <MapPin size={11} className="mr-1 inline text-gold" /> Pickup / drop location
                      </label>
                      <input
                        id="spotlight-location"
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        placeholder="e.g. Indiranagar, Bengaluru"
                        className={FIELD}
                      />
                      {errors.location && (
                        <p className="mt-1 text-[11px] text-red-400">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] text-white/45">
                      {formatINR(car.pricePerDay)} × {days} {days === 1 ? "day" : "days"} ·{" "}
                      <span className="text-gold">{formatINR(total)}</span>
                    </p>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setBookingOpen(false)}
                        className="text-[10px] uppercase tracking-[0.24em] text-white/40 transition hover:text-white"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn-gold">
                        <WhatsAppIcon size={16} />
                        Send on WhatsApp
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
