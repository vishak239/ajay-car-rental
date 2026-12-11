"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import { carImageUrl, type Car } from "@/lib/cars";
import { addDaysISO, formatDate, formatINR, rentalDays, todayISO } from "@/lib/format";
import { buildBookingMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { useCars } from "@/components/providers/CarsProvider";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function BookingModal({ car, onClose }: { car: Car; onClose: () => void }) {
  const { whatsapp } = useCars();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState(todayISO());
  const [returnDate, setReturnDate] = useState(addDaysISO(todayISO(), 2));
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const days = useMemo(() => rentalDays(pickupDate, returnDate), [pickupDate, returnDate]);
  const total = days * car.pricePerDay;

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

  const handlePickupChange = (value: string) => {
    setPickupDate(value);
    if (value && returnDate <= value) {
      setReturnDate(addDaysISO(value, 1));
    }
  };

  const details = {
    name: name.trim(),
    phone: phone.trim(),
    pickupDate,
    returnDate,
    pickupCity: city.trim(),
    days,
    total,
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) nextErrors.phone = "Enter a valid phone number.";
    if (!pickupDate) nextErrors.pickupDate = "Choose a pickup date.";
    if (!returnDate || returnDate <= pickupDate) nextErrors.returnDate = "Return must be after pickup.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    window.open(buildWhatsAppLink(whatsapp, buildBookingMessage(car, details)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const summary = (
    <div className="rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/60">
        <span>
          {formatINR(car.pricePerDay)} × {days} {days === 1 ? "day" : "days"}
        </span>
        <span>
          {days} {days === 1 ? "day" : "days"}
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between">
        <span className="text-[10px] uppercase tracking-[0.22em] text-smoke">Estimated total</span>
        <span className="font-display text-4xl leading-none text-gold">{formatINR(total)}</span>
      </div>
      <p className="mt-3 text-[10px] leading-relaxed text-white/40">
        Final amount confirmed on WhatsApp. Fuel, insurance and doorstep delivery included.
      </p>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Reserve ${car.name}`}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[94svh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-white/10 bg-carbon shadow-2xl sm:rounded-3xl"
      >
        <button
          onClick={onClose}
          aria-label="Close booking"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/50 text-white/70 backdrop-blur transition hover:border-gold/50 hover:text-gold"
        >
          <X size={16} />
        </button>

        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative hidden min-h-[420px] md:block">
            <Image
              src={carImageUrl(car.image, 900)}
              alt={car.name}
              fill
              sizes="380px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="rounded-full border border-gold/40 bg-obsidian/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur">
                {car.category}
              </span>
              <h3 className="mt-3 font-display text-3xl uppercase leading-none text-white">
                {car.name}
              </h3>
              <p className="mt-2 text-xs text-white/55">{car.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-[10px] uppercase tracking-[0.12em] text-white/60">
                <span className="flex items-center gap-1.5">
                  <Users size={12} className="text-gold" /> {car.seats}
                </span>
                <span className="flex items-center gap-1.5">
                  <Gauge size={12} className="text-gold" /> {car.transmission}
                </span>
                <span className="flex items-center gap-1.5">
                  <Fuel size={12} className="text-gold" /> {car.fuel}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {car.features.slice(0, 4).map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-white/55"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                  <CheckCircle2 size={30} className="text-emerald-400" />
                </span>
                <h3 className="mt-6 font-display text-3xl uppercase text-white">Request sent</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-smoke">
                  WhatsApp should have opened with your booking summary for{" "}
                  <span className="text-white">{car.name}</span>. Send the message and our
                  concierge will confirm within minutes.
                </p>
                <div className="mt-6 w-full max-w-xs">{summary}</div>
                <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
                  <a
                    href={buildWhatsAppLink(whatsapp, buildBookingMessage(car, details))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full"
                  >
                    <WhatsAppIcon size={16} /> Open WhatsApp again
                  </a>
                  <button onClick={onClose} className="btn-ghost w-full">
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="md:hidden">
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                    {car.category}
                  </span>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-none text-white">
                    {car.name}
                  </h3>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="eyebrow">Reservation</span>
                  <h4 className="mt-4 font-display text-2xl uppercase text-white">
                    Lock in your dates
                  </h4>
                  <p className="mt-1.5 text-xs text-smoke">
                    Your total updates live. Confirmation happens on WhatsApp.
                  </p>
                </div>

                <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label-xs" htmlFor="booking-name">
                        <User size={11} className="mr-1 inline text-gold" /> Full name
                      </label>
                      <input
                        id="booking-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your name"
                        autoFocus
                        className="field"
                      />
                      {errors.name && <p className="mt-1 text-[11px] text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label-xs" htmlFor="booking-phone">
                        <Phone size={11} className="mr-1 inline text-gold" /> Phone
                      </label>
                      <input
                        id="booking-phone"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="10-digit mobile"
                        inputMode="tel"
                        className="field"
                      />
                      {errors.phone && <p className="mt-1 text-[11px] text-red-400">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label-xs" htmlFor="booking-pickup">
                        <CalendarDays size={11} className="mr-1 inline text-gold" /> Pickup
                      </label>
                      <input
                        id="booking-pickup"
                        type="date"
                        value={pickupDate}
                        min={todayISO()}
                        onChange={(event) => handlePickupChange(event.target.value)}
                        className="field [color-scheme:dark]"
                      />
                      {errors.pickupDate && (
                        <p className="mt-1 text-[11px] text-red-400">{errors.pickupDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="label-xs" htmlFor="booking-return">
                        <CalendarDays size={11} className="mr-1 inline text-gold" /> Return
                      </label>
                      <input
                        id="booking-return"
                        type="date"
                        value={returnDate}
                        min={addDaysISO(pickupDate, 1)}
                        onChange={(event) => setReturnDate(event.target.value)}
                        className="field [color-scheme:dark]"
                      />
                      {errors.returnDate && (
                        <p className="mt-1 text-[11px] text-red-400">{errors.returnDate}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="label-xs" htmlFor="booking-city">
                      <MapPin size={11} className="mr-1 inline text-gold" /> Pickup city
                      <span className="ml-1 normal-case tracking-normal text-white/25">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="booking-city"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      placeholder="e.g. Indiranagar, Bengaluru"
                      className="field"
                    />
                  </div>

                  {summary}

                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-white/35">
                    <ShieldCheck size={13} className="text-gold/70" />
                    No payment now · Free cancellation up to 24h
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    <WhatsAppIcon size={17} />
                    Send booking on WhatsApp
                    <ArrowRight size={15} />
                  </button>

                  <p className="text-center text-[10px] text-white/30">
                    {formatDate(pickupDate)} → {formatDate(returnDate)} · {days}{" "}
                    {days === 1 ? "day" : "days"}
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
