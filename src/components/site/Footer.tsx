"use client";

import Link from "next/link";
import { ArrowUpRight, Lock, Mail, MapPin, Phone } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const LINKS = [
  { label: "The Fleet", id: "fleet" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#050506]">
      <div className="container-x pt-16">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 font-display text-lg text-gold">
                A
              </span>
              <div className="leading-none">
                <div className="font-display text-2xl tracking-[0.08em] text-white">AJAY</div>
                <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.38em] text-gold">
                  Car Rental
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-smoke">
              A small, obsessive rental house for people who care how the drive feels.
              Self-drive and chauffeur options, delivered to your door.
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold transition hover:text-goldSoft"
            >
              WhatsApp concierge <ArrowUpRight size={13} />
            </a>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/50">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-white/70 transition hover:text-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/50">
              Categories
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>SUV · 4x4</li>
              <li>Sedan · Executive</li>
              <li>Hatchback · City</li>
              <li>MUV · Family</li>
              <li>Electric · Silent</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/50">
              Reach us
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-gold" />
                <a href="tel:+919876543210" className="transition hover:text-gold">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-gold" />
                <a href="mailto:hello@ajaycarrental.in" className="transition hover:text-gold">
                  hello@ajaycarrental.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  MG Road, Bengaluru
                  <br />
                  Karnataka 560001
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline" />

        <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
            © {new Date().getFullYear()} Ajay Car Rental · All rights reserved
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
              Crafted for the road
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 transition hover:text-gold"
            >
              <Lock size={11} /> Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden">
        <div className="container-x">
          <div className="-mb-4 text-center font-display text-[clamp(4rem,16vw,15rem)] uppercase leading-[0.75] tracking-[0.02em] text-white/[0.035]">
            Ajay Car Rental
          </div>
        </div>
      </div>
    </footer>
  );
}
