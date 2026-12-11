"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import { HERO_IMAGE } from "@/lib/cars";
import { scrollToSection } from "@/lib/scroll";

const LINES = ["DRIVE", "BEYOND", "ORDINARY"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [-40, 40]), { stiffness: 60, damping: 20 });
  const glowY = useSpring(useTransform(my, [-0.5, 0.5], [-30, 30]), { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([".hero-eyebrow", ".hero-copy", ".hero-cta > *", ".hero-stat", ".hero-side"], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".hero-eyebrow", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, 0.15)
        .fromTo(
          ".hero-line span",
          { yPercent: 118, rotate: 3 },
          { yPercent: 0, rotate: 0, duration: 1.25, stagger: 0.13 },
          0.25
        )
        .fromTo(
          ".hero-rule",
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "left center", duration: 1 },
          0.9
        )
        .fromTo(".hero-copy", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 1)
        .fromTo(
          ".hero-cta > *",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          1.15
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
          1.35
        )
        .fromTo(".hero-side", { opacity: 0 }, { opacity: 1, duration: 1 }, 1.5);

      gsap.fromTo(
        bgRef.current,
        { scale: 1.16 },
        { scale: 1.04, duration: 2.6, ease: "power2.out" }
      );

      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-inner", {
        yPercent: -12,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={root}
      onMouseMove={handleMove}
      className="noise relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src={HERO_IMAGE}
          alt="Luxury car under cinematic studio light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-obsidian/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/70" />
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />

      <div className="hero-inner container-x relative z-10 flex flex-1 flex-col justify-center pb-16 pt-32">
        <div className="hero-eyebrow eyebrow mb-8">Premium Self-Drive &amp; Chauffeur Rentals</div>

        <h1 className="display-xl text-shadow-lux text-white">
          {LINES.map((line, index) => (
            <span key={line} className="hero-line block overflow-hidden pb-[0.06em]">
              <span
                className={`block will-change-transform ${
                  index === LINES.length - 1 ? "gold-text italic" : ""
                }`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero-rule mt-8 h-px w-40 bg-gradient-to-r from-gold via-gold/50 to-transparent" />

        <p className="hero-copy mt-7 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
          Handpicked machines, immaculate detailing, and a concierge that answers in
          minutes. From Himalayan switchbacks to city nights — your next chapter starts
          with the right keys.
        </p>

        <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
          <button onClick={() => scrollToSection("fleet")} className="btn-gold group">
            Explore the Fleet
            <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button onClick={() => scrollToSection("how-it-works")} className="btn-ghost">
            How It Works
          </button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-[11px] uppercase tracking-[0.18em] text-white/50">
          <span className="hero-stat flex items-center gap-2">
            <ShieldCheck size={15} className="text-gold" /> Fully insured
          </span>
          <span className="hero-stat flex items-center gap-2">
            <Star size={15} className="text-gold" /> 4.9 / 5 rated
          </span>
          <span className="hero-stat flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available today
          </span>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/[0.07] bg-obsidian/40 backdrop-blur-sm">
        <div className="container-x grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
          {[
            { value: "06", label: "Curated Cars" },
            { value: "24/7", label: "Concierge" },
            { value: "5K+", label: "Journeys" },
            { value: "4.9", label: "Guest Rating" },
          ].map((stat) => (
            <div key={stat.label} className="hero-stat">
              <div className="font-display text-3xl text-white sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-smoke">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollToSection("fleet")}
        className="hero-side absolute bottom-32 right-6 hidden flex-col items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/40 transition hover:text-gold lg:flex"
        aria-label="Scroll to fleet"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative grid h-12 w-6 place-items-start justify-center rounded-full border border-white/20 pt-1.5">
          <span className="h-1.5 w-1.5 animate-scroll-dot rounded-full bg-gold" />
        </span>
        <ArrowDown size={13} />
      </button>
    </section>
  );
}
