"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const BMW_IMAGE =
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&h=1200&crop=entropy&q=80";

export default function HeroScroll({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const cardsWrap = cardsRef.current;
    if (!root || !stage || !cardsWrap) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gsap.utils.toArray<HTMLElement>("[data-deal]", cardsWrap);
    const img = imgRef.current;

    const refresh = () => ScrollTrigger.refresh();
    if (img && !img.complete) img.addEventListener("load", refresh);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(stage);
      const smoke = q("[data-smoke]") as HTMLElement[];
      const hud = q("[data-hud]") as HTMLElement[];
      const copy = q("[data-copy]") as HTMLElement[];
      const car = q("[data-car]")[0] as HTMLElement;
      const lights = q("[data-light]") as HTMLElement[];
      const beam = q("[data-beam]")[0] as HTMLElement;
      const floor = q("[data-floor]")[0] as HTMLElement;
      const emblem = q("[data-emblem]")[0] as HTMLElement;
      const ring = q("[data-ring]")[0] as HTMLElement;
      const inner = q("[data-inner]")[0] as HTMLElement;

      gsap.set(lights, { xPercent: -50, yPercent: -50 });
      gsap.set(emblem, { xPercent: -50, yPercent: -50 });

      if (reduced) {
        gsap.set(smoke, { opacity: 0 });
        gsap.set([car, beam, floor, emblem, ...copy], { opacity: 1, clearProps: "transform,filter" });
        gsap.set(hud, { opacity: 0 });
        gsap.set(cards, { opacity: 1 });
        return;
      }

      gsap.set(smoke, { opacity: 1 });
      gsap.set(car, { opacity: 0, scale: 0.35, yPercent: 6, filter: "blur(18px)" });
      gsap.set(lights, { opacity: 0, scale: 0.4 });
      gsap.set(beam, { opacity: 0 });
      gsap.set(floor, { opacity: 0 });
      gsap.set(emblem, { opacity: 0, scale: 2.5, rotate: -16, filter: "blur(20px)" });
      gsap.set(ring, { opacity: 0, scale: 0.55 });
      gsap.set(copy, { opacity: 0, y: 26 });

      let dealt = false;

      const deal = gsap.timeline({
        paused: true,
        defaults: { duration: 1.05, ease: "power3.out" },
      });

      if (cards.length) {
        deal.fromTo(
          cards,
          {
            opacity: 0,
            yPercent: 12,
            z: -360,
            rotateX: 24,
            rotateY: -30,
            scale: 0.92,
            transformPerspective: 1300,
            filter: "blur(12px)",
          },
          {
            opacity: 1,
            yPercent: 0,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            filter: "blur(0px)",
            stagger: 0.1,
            clearProps: "transform,opacity,filter",
          },
        );
      }

      const playDeal = () => {
        if (dealt || !cards.length) return;
        dealt = true;
        deal.play(0);
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            const top = cardsWrap.getBoundingClientRect().top;
            if (self.progress > 0.4 && top < window.innerHeight * 0.9) playDeal();
          },
          onUpdate: (self) => {
            if (barRef.current) gsap.set(barRef.current, { scaleX: self.progress });
          },
        },
      });

      tl
        // smoke drifts apart and clears
        .to(smoke[0], { xPercent: -64, yPercent: -62, scale: 1.2, opacity: 0, duration: 0.62 }, 0)
        .to(smoke[1], { xPercent: -36, yPercent: -44, scale: 1.3, opacity: 0, duration: 0.7 }, 0.04)
        .to(smoke[2], { xPercent: -52, yPercent: -40, scale: 1.45, opacity: 0, duration: 0.55 }, 0.08)
        .to(hud, { opacity: 0, duration: 0.3 }, 0.3)
        // the sedan pushes out of the dark
        .to(car, { opacity: 0.45, scale: 0.58, filter: "blur(10px)", duration: 0.42, ease: "sine.out" }, 0.14)
        .to(car, { opacity: 1, scale: 1, yPercent: 0, filter: "blur(0px)", duration: 0.55, ease: "power2.out" }, 0.52)
        .to(floor, { opacity: 1, duration: 0.4, ease: "sine.out" }, 0.5)
        // headlights ignite
        .to(lights, { opacity: 0.35, scale: 0.9, duration: 0.03 }, 0.74)
        .to(lights, { opacity: 1, scale: 1, duration: 0.06, stagger: 0.02 }, 0.78)
        .to(beam, { opacity: 1, duration: 0.26, ease: "power2.out" }, 0.8)
        .to(car, { scale: 1.05, duration: 0.7, ease: "sine.inOut" }, 0.95)
        // emblem punch
        .to(emblem, { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)", duration: 0.5, ease: "expo.out" }, 1.08)
        .to(ring, { opacity: 0.7, duration: 0.02 }, 1.1)
        .to(ring, { scale: 2.5, opacity: 0, duration: 0.42, ease: "power2.out" }, 1.1)
        .to(emblem, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.inOut" }, 1.58)
        // caption + hand-off to the grid
        .to(copy, { opacity: 1, y: 0, duration: 0.32, stagger: 0.09, ease: "power2.out" }, 1.42)
        .to(inner, { opacity: 0, scale: 0.985, duration: 0.26, ease: "power1.in" }, 1.92);

      ScrollTrigger.create({
        trigger: cardsWrap,
        start: "top 86%",
        once: true,
        onEnter: playDeal,
        onRefresh: (self) => {
          if (self.progress > 0 || cardsWrap.getBoundingClientRect().top < window.innerHeight * 0.86) {
            playDeal();
          }
        },
      });
    }, root);

    return () => {
      if (img) img.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative bg-black">
      <div
        ref={stageRef}
        className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-black"
      >
        <div data-inner className="relative flex h-full w-full items-center justify-center">
          {/* atmosphere */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute bottom-[-16%] left-1/2 -translate-x-1/2">
              <div
                data-floor
                className="h-[42vh] w-[130vw] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.18),rgba(245,158,11,0)_62%)] blur-2xl"
              />
            </div>

            <div className="absolute left-[16%] top-[34%] -translate-x-1/2 -translate-y-1/2">
              <div
                data-smoke
                className="h-[58vmax] w-[58vmax] rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.24),rgba(226,232,240,0)_62%)] blur-[52px] mix-blend-screen"
              />
            </div>
            <div className="absolute left-[78%] top-[48%] -translate-x-1/2 -translate-y-1/2">
              <div
                data-smoke
                className="h-[66vmax] w-[66vmax] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.22),rgba(148,163,184,0)_60%)] blur-[60px] mix-blend-screen"
              />
            </div>
            <div className="absolute left-[52%] top-[76%] -translate-x-1/2 -translate-y-1/2">
              <div
                data-smoke
                className="h-[46vmax] w-[86vmax] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),rgba(255,255,255,0)_66%)] blur-[44px] mix-blend-screen"
              />
            </div>
          </div>

          {/* the sedan */}
          <div className="relative z-10 w-[166vw] sm:w-[min(1080px,88vw)] lg:w-[min(1140px,82vw)]">
            <div
              data-car
              className="relative will-change-transform"
              style={{
                maskImage:
                  "radial-gradient(ellipse 54% 58% at 64% 47%, #000 28%, rgba(0,0,0,0.88) 56%, transparent 88%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 54% 58% at 64% 47%, #000 28%, rgba(0,0,0,0.88) 56%, transparent 88%)",
              }}
            >
              {/* light halo thrown by the headlights */}
              <span
                data-beam
                className="pointer-events-none absolute left-[64%] top-[42%] h-[86%] w-[128%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),rgba(255,214,150,0.12)_42%,rgba(255,255,255,0)_72%)] blur-3xl"
              />
              <img
                ref={imgRef}
                src={BMW_IMAGE}
                alt="Black BMW sedan emerging from the dark"
                draggable={false}
                className="relative w-full select-none"
                style={{ filter: "brightness(0.44) contrast(1.24) saturate(0.32)" }}
              />
              {/* deepen the darkness around the car */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_52%_at_66%_46%,transparent_30%,rgba(0,0,0,0.6)_66%,#000_92%)]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-black via-black/75 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-black via-black/60 to-transparent" />
              {/* headlight blooms */}
              <span
                data-light
                className="pointer-events-none absolute left-[61.8%] top-[43.5%] h-[8%] w-[10%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(191,219,254,0.5)_42%,rgba(255,255,255,0)_72%)] mix-blend-screen blur-[6px]"
              />
              <span
                data-light
                className="pointer-events-none absolute left-[91%] top-[40.5%] h-[8%] w-[10%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),rgba(191,219,254,0.45)_42%,rgba(255,255,255,0)_72%)] mix-blend-screen blur-[6px]"
              />
            </div>
          </div>

          {/* vignette */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.55)_78%,#000_100%)]" />

          {/* emblem */}
          <div className="pointer-events-none absolute left-1/2 top-[38%] z-20" aria-hidden>
            <div data-emblem className="grid place-items-center">
              <span
                data-ring
                className="absolute h-40 w-40 rounded-full border border-gold/40 sm:h-56 sm:w-56"
              />
              <div className="relative grid h-24 w-24 place-items-center rounded-full border border-gold/50 bg-black/60 shadow-[0_0_90px_rgba(245,158,11,0.35)] backdrop-blur-md sm:h-28 sm:w-28">
                <span className="absolute inset-1.5 rounded-full border border-gold/20" />
                <span className="font-display text-5xl leading-none text-gold sm:text-6xl">
                  A
                </span>
              </div>
            </div>
          </div>

          {/* hud */}
          <div
            data-hud
            className="pointer-events-none absolute inset-x-0 top-28 z-30 hidden items-center justify-between px-10 text-[9px] font-semibold uppercase tracking-[0.34em] text-white/35 sm:flex"
          >
            <span>The Arrival — 01</span>
            <span className="hidden sm:inline">Scroll to ignite</span>
          </div>

          {/* caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[7%] z-30 flex flex-col items-center px-6 text-center">
            <p data-copy className="eyebrow text-[9px] sm:text-[10px]">
              Obsidian Series
            </p>
            <h2 data-copy className="display-md mt-4 text-white">
              Silence, then <span className="gold-text italic">signature.</span>
            </h2>
            <p
              data-copy
              className="mt-4 text-[10px] uppercase tracking-[0.32em] text-white/35"
            >
              Keep scrolling — the garage opens
            </p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-30 h-px bg-white/10">
          <span
            ref={barRef}
            className="block h-full origin-left scale-x-0 bg-gold"
          />
        </div>
      </div>

      <div ref={cardsRef} className="container-x pb-12 pt-16 sm:pt-24">
        {children}
      </div>
    </div>
  );
}
