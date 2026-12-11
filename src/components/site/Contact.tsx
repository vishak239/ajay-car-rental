"use client";

import { motion } from "framer-motion";
import { Clock4, MapPin, Phone } from "lucide-react";
import { useCars } from "@/components/providers/CarsProvider";
import { buildQuickChatMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const CONTACTS = [
  {
    icon: Phone,
    label: "Call the desk",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: MapPin,
    label: "Pickup hub",
    value: "Ajay Car Rental, MG Road, Bengaluru 560001",
    href: "https://maps.google.com/?q=MG+Road+Bengaluru",
  },
  {
    icon: Clock4,
    label: "Concierge",
    value: "Open 24 hours · 7 days a week",
    href: null,
  },
];

export default function Contact() {
  const { whatsapp } = useCars();
  const waLink = buildWhatsAppLink(whatsapp, buildQuickChatMessage());

  return (
    <section id="contact" className="relative overflow-hidden bg-obsidian py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 bg-radial-fade" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="eyebrow justify-center">Reservations</span>
          <h2 className="display-lg mt-6 text-white">
            Your next drive <span className="gold-text italic">starts here.</span>
          </h2>
          <p className="body-muted mx-auto mt-5 max-w-xl">
            Tell us the dates and the car. We&apos;ll confirm availability, share the
            handover details, and have it waiting.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <WhatsAppIcon size={16} />
              Chat on WhatsApp
            </a>
            <a href="tel:+919876543210" className="btn-ghost">
              <Phone size={15} />
              +91 98765 43210
            </a>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {CONTACTS.map((item, index) => {
            const Icon = item.icon;
            const body = (
              <>
                <Icon size={18} className="text-gold" strokeWidth={1.6} />
                <div className="mt-4 text-[9px] font-semibold uppercase tracking-[0.24em] text-smoke">
                  {item.label}
                </div>
                <div className="mt-2 text-sm leading-relaxed text-white/85">{item.value}</div>
              </>
            );
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.07 }}
                className="rounded-2xl border border-white/[0.07] bg-carbon/70 p-6 transition hover:border-gold/30"
              >
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="block">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
