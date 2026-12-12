"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  ImagePlus,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Trash2,
  Upload,
  Wallet,
} from "lucide-react";
import {
  CATEGORIES,
  carImageUrl,
  PRESET_PHOTOS,
  type Car,
  type CarCategory,
  type FuelType,
  type Transmission,
} from "@/lib/cars";
import { formatINR } from "@/lib/format";
import { isSafeImageUrl, sanitizePhoneDigits, sanitizeText } from "@/lib/security";
import { INTERIOR_LAYOUTS, matchInterior } from "@/lib/interiorMatcher";
import { buildQuickChatMessage, buildWhatsAppLink, normalizePhone } from "@/lib/whatsapp";
import { useCars } from "@/components/providers/CarsProvider";
import { InstallAdminAppButton } from "@/components/admin/AdminPwa";
import InteriorCutaway from "@/components/site/InteriorCutaway";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const FUELS: FuelType[] = ["Petrol", "Diesel", "Electric", "Hybrid"];
const TRANSMISSIONS: Transmission[] = ["Automatic", "Manual"];
const CAR_CATEGORIES = CATEGORIES.filter((item): item is CarCategory => item !== "All");
const UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

type ImageMode = "url" | "upload" | "preset";

const EMPTY_FORM = {
  name: "",
  category: "SUV" as CarCategory,
  pricePerDay: 2500,
  seats: 5,
  transmission: "Automatic" as Transmission,
  fuel: "Petrol" as FuelType,
  tagline: "",
  features: "",
  image: "",
  available: true,
  interior: "auto",
};

export default function AdminDashboard({ onLock }: { onLock: () => void }) {
  const { cars, whatsapp, hydrated, addCar, toggleAvailability, deleteCar, setWhatsapp, resetFleet } =
    useCars();

  const [form, setForm] = useState(EMPTY_FORM);
  const [imageMode, setImageMode] = useState<ImageMode>("url");
  const [formError, setFormError] = useState("");
  const [toast, setToast] = useState("");
  const [phoneDraft, setPhoneDraft] = useState(whatsapp);
  const [phoneSaved, setPhoneSaved] = useState(false);
  const [armedDelete, setArmedDelete] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setPhoneDraft(whatsapp), [whatsapp]);

  const interiorPreview = useMemo(
    () =>
      matchInterior({
        name: form.name,
        category: form.category,
        seats: form.seats,
        interior: form.interior,
      }),
    [form.name, form.category, form.seats, form.interior]
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!armedDelete) return;
    const timer = setTimeout(() => setArmedDelete(null), 3200);
    return () => clearTimeout(timer);
  }, [armedDelete]);

  const stats = useMemo(() => {
    const available = cars.filter((car) => car.available).length;
    const avg =
      cars.length > 0
        ? Math.round(cars.reduce((sum, car) => sum + car.pricePerDay, 0) / cars.length)
        : 0;
    return { total: cars.length, available, booked: cars.length - available, avg };
  }, [cars]);

  const handleUpload = (file: File | undefined) => {
    if (!file) return;
    if (!UPLOAD_TYPES.includes(file.type)) {
      setFormError("Use a JPG, PNG, WebP, GIF or AVIF image.");
      return;
    }
    if (file.size > 1_400_000) {
      setFormError("Image is too large. Use one under 1.4 MB or paste a URL.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result) }));
      setFormError("");
    };
    reader.readAsDataURL(file);
  };

  const submitCar = (event: React.FormEvent) => {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      setFormError("Give the car a name.");
      return;
    }
    if (!Number.isFinite(form.pricePerDay) || form.pricePerDay < 1) {
      setFormError("Enter a daily price greater than zero.");
      return;
    }
    if (!form.image.trim()) {
      setFormError("Add an image via URL, upload, or a preset photo.");
      return;
    }
    const image = isSafeImageUrl(form.image) ? form.image.trim() : "";
    if (!image) {
      setFormError("Image URLs must be https:// links or uploaded JPG/PNG files.");
      return;
    }

    addCar({
      name: sanitizeText(form.name, 60),
      category: form.category,
      pricePerDay: Math.min(1_000_000, Math.round(form.pricePerDay)),
      seats: Math.min(20, Math.max(1, Math.round(form.seats))),
      transmission: form.transmission,
      fuel: form.fuel,
      tagline: sanitizeText(form.tagline, 120) || "Ready for the road.",
      features: form.features
        .split(",")
        .map((item) => sanitizeText(item, 40))
        .filter(Boolean)
        .slice(0, 6),
      image,
      available: form.available,
      interior: form.interior,
    });

    setForm(EMPTY_FORM);
    setImageMode("url");
    setFormError("");
    setToast("Car added to the fleet");
  };

  const savePhone = (event: React.FormEvent) => {
    event.preventDefault();
    const normalized = normalizePhone(phoneDraft);
    if (normalized.length < 10) {
      setToast("Enter a valid WhatsApp number");
      return;
    }
    setWhatsapp(normalized);
    setPhoneSaved(true);
    setToast("Booking number updated");
    setTimeout(() => setPhoneSaved(false), 2000);
  };

  return (
    <main className="min-h-screen bg-obsidian pb-20">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-obsidian/85 backdrop-blur-xl">
        <div className="container-x flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/60 transition hover:border-gold/50 hover:text-gold"
              aria-label="Back to site"
            >
              <ArrowLeft size={15} />
            </Link>
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.28em] text-gold">
                Ajay Car Rental
              </div>
              <h1 className="font-display text-2xl uppercase leading-none text-white">
                Fleet Control
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-emerald-300 sm:flex">
              <ShieldCheck size={12} /> Session unlocked
            </span>
            <InstallAdminAppButton />
            <button onClick={onLock} className="btn-ghost !px-4 !py-2.5 !text-[10px]">
              <LogOut size={13} /> Lock
            </button>
          </div>
        </div>
      </header>

      <div className="container-x pt-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total cars", value: stats.total, icon: Plus },
            { label: "Available", value: stats.available, icon: Check },
            { label: "Booked", value: stats.booked, icon: Lock },
            { label: "Avg. / day", value: formatINR(stats.avg), icon: Wallet },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-carbon p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-smoke">
                    {stat.label}
                  </span>
                  <Icon size={15} className="text-gold/70" />
                </div>
                <div className="mt-3 font-display text-3xl text-white">{stat.value}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_1fr]">
          <form onSubmit={submitCar} className="rounded-3xl border border-white/[0.07] bg-carbon p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-gold/30 bg-gold/10">
                <Plus size={16} className="text-gold" />
              </span>
              <div>
                <h2 className="font-display text-2xl uppercase leading-none text-white">Add a car</h2>
                <p className="mt-1 text-[11px] text-smoke">Appears instantly on the public fleet.</p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label-xs" htmlFor="car-name">Car name</label>
                <input
                  id="car-name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="e.g. Mahindra Scorpio N"
                  className="field"
                />
              </div>

              <div>
                <label className="label-xs" htmlFor="car-category">Category</label>
                <select
                  id="car-category"
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value as CarCategory })}
                  className="field"
                >
                  {CAR_CATEGORIES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-xs" htmlFor="car-price">Price / day (₹)</label>
                <input
                  id="car-price"
                  type="number"
                  min={1}
                  value={form.pricePerDay}
                  onChange={(event) => setForm({ ...form, pricePerDay: Number(event.target.value) })}
                  className="field"
                />
              </div>

              <div>
                <label className="label-xs" htmlFor="car-seats">Seats</label>
                <input
                  id="car-seats"
                  type="number"
                  min={1}
                  max={12}
                  value={form.seats}
                  onChange={(event) => setForm({ ...form, seats: Number(event.target.value) })}
                  className="field"
                />
              </div>

              <div>
                <label className="label-xs" htmlFor="car-transmission">Transmission</label>
                <select
                  id="car-transmission"
                  value={form.transmission}
                  onChange={(event) =>
                    setForm({ ...form, transmission: event.target.value as Transmission })
                  }
                  className="field"
                >
                  {TRANSMISSIONS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-xs" htmlFor="car-fuel">Fuel</label>
                <select
                  id="car-fuel"
                  value={form.fuel}
                  onChange={(event) => setForm({ ...form, fuel: event.target.value as FuelType })}
                  className="field"
                >
                  {FUELS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-xs" htmlFor="car-status">Status</label>
                <select
                  id="car-status"
                  value={form.available ? "yes" : "no"}
                  onChange={(event) => setForm({ ...form, available: event.target.value === "yes" })}
                  className="field"
                >
                  <option value="yes">Available</option>
                  <option value="no">Booked</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="label-xs" htmlFor="car-interior">Interior cabin (auto-detected)</label>
                <select
                  id="car-interior"
                  value={form.interior}
                  onChange={(event) => setForm({ ...form, interior: event.target.value })}
                  className="field"
                >
                  <option value="auto">Auto-detect from name &amp; category</option>
                  {INTERIOR_LAYOUTS.map((layout) => (
                    <option key={layout.id} value={layout.id}>
                      {layout.title}
                    </option>
                  ))}
                </select>
                <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/[0.07] bg-black/25 p-3">
                  <div className="w-[76px] shrink-0">
                    <InteriorCutaway layout={interiorPreview.layout} compact />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {interiorPreview.reason}
                    </p>
                    <p className="mt-1 text-xs text-white">{interiorPreview.layout.title}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                      {interiorPreview.layout.cockpit}
                    </p>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="label-xs" htmlFor="car-tagline">Tagline</label>
                <input
                  id="car-tagline"
                  value={form.tagline}
                  onChange={(event) => setForm({ ...form, tagline: event.target.value })}
                  placeholder="One line that sells the drive"
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label-xs" htmlFor="car-features">
                  Features <span className="normal-case tracking-normal text-white/25">(comma separated)</span>
                </label>
                <input
                  id="car-features"
                  value={form.features}
                  onChange={(event) => setForm({ ...form, features: event.target.value })}
                  placeholder="Sunroof, 4x4, Fast charging"
                  className="field"
                />
              </div>
            </div>

            <div className="mt-6">
              <span className="label-xs">Photo</span>
              <div className="flex gap-2 rounded-xl border border-white/10 bg-black/30 p-1">
                {(
                  [
                    { id: "url", label: "Image URL", icon: Link2 },
                    { id: "upload", label: "Upload", icon: Upload },
                    { id: "preset", label: "Presets", icon: ImagePlus },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon;
                  const active = imageMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setImageMode(mode.id)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                        active ? "bg-gold text-obsidian" : "text-white/50 hover:text-white"
                      }`}
                    >
                      <Icon size={12} /> {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3">
                {imageMode === "url" && (
                  <div>
                    <input
                      value={form.image}
                      onChange={(event) => setForm({ ...form, image: event.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      maxLength={2048}
                      inputMode="url"
                      className="field"
                    />
                    {form.image.trim() && !isSafeImageUrl(form.image) && (
                      <p className="mt-2 text-[11px] text-amber-400/80">
                        Only https:// image links are accepted.
                      </p>
                    )}
                  </div>
                )}

                {imageMode === "upload" && (
                  <div>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(event) => handleUpload(event.target.files?.[0])}
                    />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-black/30 py-6 text-center transition hover:border-gold/50"
                    >
                      <Upload size={18} className="text-gold" />
                      <span className="text-[11px] uppercase tracking-[0.16em] text-white/60">
                        Choose a photo
                      </span>
                      <span className="text-[10px] text-white/30">JPG or PNG · under 1.4 MB</span>
                    </button>
                  </div>
                )}

                {imageMode === "preset" && (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {PRESET_PHOTOS.map((preset) => {
                      const active = form.image === preset.url;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setForm({ ...form, image: preset.url })}
                          className={`group relative aspect-[4/3] overflow-hidden rounded-lg border transition ${
                            active ? "border-gold ring-2 ring-gold/30" : "border-white/10 hover:border-white/30"
                          }`}
                          title={preset.label}
                        >
                          <Image
                            src={preset.url}
                            alt={preset.label}
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                          {active && (
                            <span className="absolute inset-0 grid place-items-center bg-obsidian/50">
                              <Check size={16} className="text-gold" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {form.image && (
                <div className="relative mt-3 h-36 overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={carImageUrl(form.image, 700)}
                    alt="Selected car preview"
                    fill
                    sizes="480px"
                    className="object-cover"
                    unoptimized={form.image.startsWith("data:")}
                  />
                </div>
              )}
            </div>

            {formError && (
              <p className="mt-4 rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2 text-[11px] text-red-300">
                {formError}
              </p>
            )}

            <button type="submit" className="btn-gold mt-6 w-full">
              <Plus size={15} /> Add to fleet
            </button>
          </form>

          <div className="space-y-6">
            <form onSubmit={savePhone} className="rounded-3xl border border-white/[0.07] bg-carbon p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10">
                  <WhatsAppIcon size={16} className="text-emerald-400" />
                </span>
                <div>
                  <h2 className="font-display text-2xl uppercase leading-none text-white">
                    Booking number
                  </h2>
                  <p className="mt-1 text-[11px] text-smoke">All reservation buttons send here.</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-white/30">+</span>
                  <input
                    value={phoneDraft}
                    onChange={(event) => setPhoneDraft(sanitizePhoneDigits(event.target.value))}
                    placeholder="91 98765 43210"
                    inputMode="tel"
                    maxLength={15}
                    className="field pl-7"
                  />
                </div>
                <button type="submit" className="btn-gold shrink-0 !px-6">
                  {phoneSaved ? <Check size={15} /> : <Settings2 size={15} />}
                  {phoneSaved ? "Saved" : "Save"}
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/25 px-4 py-3">
                <span className="text-[10px] uppercase tracking-[0.16em] text-smoke">Live target</span>
                <span className="font-mono text-xs text-white/80">wa.me/{normalizePhone(whatsapp)}</span>
              </div>

              <a
                href={buildWhatsAppLink(whatsapp, buildQuickChatMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-emerald-400/80 transition hover:text-emerald-300"
              >
                Send a test message <ChevronRight size={12} />
              </a>
            </form>

            <div className="rounded-3xl border border-white/[0.07] bg-carbon p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl uppercase leading-none text-white">Fleet status</h2>
                  <p className="mt-1 text-[11px] text-smoke">Toggle availability or remove a car.</p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("Reset the fleet to the six default cars?")) {
                      resetFleet();
                      setToast("Fleet reset to defaults");
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-white/35 transition hover:text-gold"
                >
                  <RotateCcw size={11} /> Reset
                </button>
              </div>

              {!hydrated ? (
                <div className="flex items-center justify-center gap-2 py-12 text-sm text-smoke">
                  <Loader2 size={15} className="animate-spin" /> Loading fleet…
                </div>
              ) : cars.length === 0 ? (
                <p className="py-10 text-center text-sm text-smoke">
                  No cars yet. Add your first one on the left.
                </p>
              ) : (
                <ul className="mt-5 space-y-2.5">
                  <AnimatePresence initial={false}>
                    {cars.map((car) => (
                      <motion.li
                        key={car.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-black/25 p-2.5"
                      >
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={carImageUrl(car.image, 240)}
                            alt={car.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                            unoptimized={car.image.startsWith("data:")}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-white">{car.name}</div>
                          <div className="mt-0.5 flex items-center gap-2 text-[10px] text-smoke">
                            <span>{car.category}</span>
                            <span className="h-2.5 w-px bg-white/15" />
                            <span>{formatINR(car.pricePerDay)}/day</span>
                          </div>
                        </div>

                        <button
                          onClick={() => toggleAvailability(car.id)}
                          role="switch"
                          aria-checked={car.available}
                          aria-label={`Toggle ${car.name} availability`}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                            car.available ? "bg-emerald-400/80" : "bg-white/15"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                              car.available ? "left-[22px]" : "left-0.5"
                            }`}
                          />
                        </button>

                        <button
                          onClick={() => {
                            if (armedDelete === car.id) {
                              deleteCar(car.id);
                              setArmedDelete(null);
                              setToast("Car removed");
                            } else {
                              setArmedDelete(car.id);
                            }
                          }}
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition ${
                            armedDelete === car.id
                              ? "border-red-400/60 bg-red-400/15 text-red-300"
                              : "border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-300"
                          }`}
                          aria-label={`Delete ${car.name}`}
                          title={armedDelete === car.id ? "Click again to confirm" : "Delete car"}
                        >
                          <Trash2 size={13} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              <p className="mt-4 text-[10px] leading-relaxed text-white/25">
                Changes are saved to this browser&apos;s localStorage and sync live across tabs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full border border-gold/30 bg-carbon px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
