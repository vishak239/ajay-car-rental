"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, Clock4, MapPin, Sparkles } from "lucide-react";
import { EXPERIENCE_IMAGE } from "@/lib/cars";
import { scrollToSection } from "@/lib/scroll";

const FEATURES = [
  { icon: BadgeCheck, title: "Sanitised & inspected", copy: "128-point check before every handover." },
  { icon: Clock4, title: "On-time, every time", copy: "Doorstep delivery within city limits." },
  { icon: MapPin, title: "Unlimited kilometres", copy: "On rentals of three days or more." },
  { icon: Sparkles, title: "Detailing on arrival", copy: "Showroom finish, inside and out." },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-image",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".exp-copy > *",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".exp-copy", start: "top 78%" },
        }
      );

      gsap.fromTo(
        ".exp-feature",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".exp-grid", start: "top 85%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="relative overflow-hidden bg-obsidian py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="absolute -inset-3 rounded-[28px] border border-gold/20" />
          <div className="relative h-[420px] overflow-hidden rounded-[24px] sm:h-[520px]">
            <div className="exp-image absolute -inset-y-12 inset-x-0">
              <Image
                src={EXPERIENCE_IMAGE}
                alt="Detailed luxury car interior and exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 rounded-2xl border border-white/10 bg-obsidian/70 p-5 backdrop-blur-xl">
              <div>
                <div className="font-display text-4xl leading-none text-gold">4.9</div>
                <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-smoke">
                  Average guest rating
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/70">Since 2014</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-smoke">
                  Ajay Car Rental
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="exp-copy">
          <span className="eyebrow">The Ajay Standard</span>
          <h2 className="display-lg mt-5 text-white">
            Luxury without <span className="gold-text italic">the ledger.</span>
          </h2>
          <p className="body-muted mt-5 max-w-xl">
            We keep the fleet small on purpose. Fewer cars means every one of them is
            maintained like our own — and every guest gets a concierge who knows the
            vehicle by heart.
          </p>

          <div className="exp-grid mt-9 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="exp-feature group rounded-2xl border border-white/[0.07] bg-carbon/60 p-5 transition hover:border-gold/35 hover:bg-carbon"
                >
                  <Icon size={20} className="text-gold" strokeWidth={1.6} />
                  <h3 className="mt-4 text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-smoke">{feature.copy}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button onClick={() => scrollToSection("fleet")} className="btn-gold">
              Reserve Your Car
            </button>
            <span className="text-[10px] uppercase tracking-[0.18em] text-smoke">
              Free cancellation up to 24h
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
