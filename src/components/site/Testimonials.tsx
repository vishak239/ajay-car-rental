"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    quote:
      "Booked the Thar for a Spiti run. Delivered spotless at 5am, full tank, zero drama. The WhatsApp flow took two minutes.",
    name: "Rohan Mehta",
    city: "Delhi",
    car: "Mahindra Thar 4x4",
  },
  {
    quote:
      "The Creta was practically new. Ajay personally walked me through everything and even suggested the best coastal route.",
    name: "Ananya Iyer",
    city: "Bengaluru",
    car: "Hyundai Creta SX",
  },
  {
    quote:
      "We needed a 7-seater for a family wedding. Innova arrived early, driver was a pro, and the final bill matched the quote exactly.",
    name: "Karan Shetty",
    city: "Mumbai",
    car: "Toyota Innova Crysta",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0A0A0D] py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Guest Stories</span>
            <h2 className="display-lg mt-5 max-w-xl text-white">
              Rated by people who <span className="gold-text italic">actually drove.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-smoke">
              4.9 · 480+ reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex h-full flex-col rounded-2xl border border-white/[0.07] bg-carbon p-7 transition hover:border-gold/30"
            >
              <Quote size={26} className="text-gold/60" />
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-white/75">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/10 font-display text-lg text-gold">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{review.name}</div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-smoke">
                    {review.city} · {review.car}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
