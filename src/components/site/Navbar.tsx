"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const LINKS = [
  { label: "Fleet", id: "fleet" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), 60);
  };

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gold"
      />
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.06] bg-obsidian/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" aria-label="Ajay Car Rental home">
            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-gold/50">
              <span className="font-display text-lg leading-none text-gold">A</span>
              <span className="absolute inset-0 rounded-full bg-gold/10 blur-md transition group-hover:bg-gold/25" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[22px] tracking-[0.08em] text-white">
                AJAY
              </span>
              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.38em] text-gold">
                Car Rental
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 lg:flex">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className="group relative text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-gold md:flex"
            >
              <Phone size={14} className="text-gold" />
              +91 98765 43210
            </a>
            <button onClick={() => go("fleet")} className="btn-gold hidden sm:inline-flex">
              Book Now
            </button>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-obsidian/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <span className="font-display text-2xl tracking-[0.08em]">AJAY CAR RENTAL</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <div className="container-x mt-10 flex flex-col gap-2">
              {LINKS.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(link.id)}
                  className="border-b border-white/[0.07] py-5 text-left font-display text-4xl uppercase tracking-wide text-white"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                href="tel:+919876543210"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5 }}
                className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-gold"
              >
                <Phone size={16} /> +91 98765 43210
              </motion.a>
              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                onClick={() => go("fleet")}
                className="btn-gold mt-6 w-full"
              >
                Reserve a Car
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
