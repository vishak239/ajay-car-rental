"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Car } from "@/lib/cars";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Fleet from "@/components/site/Fleet";
import HowItWorks from "@/components/site/HowItWorks";
import Experience from "@/components/site/Experience";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import BookingModal from "@/components/site/BookingModal";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";

export default function HomePage() {
  const [bookingCar, setBookingCar] = useState<Car | null>(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Fleet onBook={setBookingCar} />
        <HowItWorks />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <AnimatePresence>
        {bookingCar && <BookingModal car={bookingCar} onClose={() => setBookingCar(null)} />}
      </AnimatePresence>
    </>
  );
}
