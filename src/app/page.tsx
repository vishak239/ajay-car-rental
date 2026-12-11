"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Car, SpotlightOrigin } from "@/lib/cars";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Fleet from "@/components/site/Fleet";
import HowItWorks from "@/components/site/HowItWorks";
import Experience from "@/components/site/Experience";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import CarSpotlight from "@/components/site/CarSpotlight";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";

export default function HomePage() {
  const [spotlight, setSpotlight] = useState<{ car: Car; origin: SpotlightOrigin } | null>(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Fleet onOpen={(car, origin) => setSpotlight({ car, origin })} />
        <HowItWorks />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <AnimatePresence>
        {spotlight && (
          <CarSpotlight
            car={spotlight.car}
            origin={spotlight.origin}
            onClose={() => setSpotlight(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
