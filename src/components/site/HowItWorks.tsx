"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KeyRound, MessageCircle, MousePointerClick } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Choose Your Ride",
    copy: "Browse the fleet, filter by body style, and open the reservation sheet. Live pricing per day — no hidden fees, no call centre loops.",
    meta: "01 · Browse",
  },
  {
    icon: MessageCircle,
    title: "Confirm on WhatsApp",
    copy: "Pick your dates and your total is calculated instantly. One tap sends the full booking summary straight to our concierge on WhatsApp.",
    meta: "02 · Confirm",
  },
  {
    icon: KeyRound,
    title: "Drive Away",
    copy: "We deliver the car detailed and fuelled, hand over the keys after a quick walkthrough, and stay one message away for the whole trip.",
    meta: "03 · Drive",
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hiw-heading > *",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".hiw-heading", start: "top 82%" },
        }
      );

      gsap.fromTo(
        ".hiw-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".hiw-steps",
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".hiw-step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 54 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 82%" },
          }
        );
        gsap.fromTo(
          step.querySelector(".hiw-dot"),
          { scale: 0 },
          {
            scale: 1,
            duration: 0.7,
            ease: "back.out(2)",
            scrollTrigger: { trigger: step, start: "top 82%" },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={root} className="relative overflow-hidden border-y border-white/[0.06] bg-[#0A0A0D] py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-gold/[0.05] blur-[120px]" />
      <div className="container-x relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="hiw-heading lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">How It Works</span>
          <h2 className="display-lg mt-5 text-white">
            Keys in hand in <span className="gold-text italic">three moves.</span>
          </h2>
          <p className="body-muted mt-5 max-w-md">
            No paperwork marathons. No opaque pricing. A booking flow designed around your
            time — and a human on the other end of the chat.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={() => scrollToSection("fleet")} className="btn-gold">
              Start Booking
            </button>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 py-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                Avg. reply · 2 min
              </span>
            </div>
          </div>

          <div className="mt-14 hidden overflow-hidden rounded-2xl border border-white/[0.07] lg:block">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-smoke">Concierge hours</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold">24 / 7</span>
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-smoke">Delivery</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/80">Doorstep · Free</span>
            </div>
          </div>
        </div>

        <div className="hiw-steps relative pl-10 sm:pl-14">
          <div className="absolute bottom-6 left-[13px] top-2 w-px bg-white/[0.08] sm:left-[21px]" />
          <div className="hiw-progress absolute bottom-6 left-[13px] top-2 w-px bg-gradient-to-b from-gold via-gold to-gold/20 sm:left-[21px]" />

          <div className="flex flex-col gap-14">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="hiw-step relative">
                  <span className="hiw-dot absolute -left-10 top-1 grid h-7 w-7 place-items-center rounded-full border border-gold/40 bg-obsidian sm:-left-14">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/80">
                    {step.meta}
                  </span>
                  <h3 className="mt-3 flex items-center gap-3 font-display text-3xl uppercase text-white sm:text-4xl">
                    <Icon size={24} className="text-gold" strokeWidth={1.5} />
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-smoke">{step.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
