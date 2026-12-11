"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCars } from "@/components/providers/CarsProvider";
import { buildQuickChatMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function WhatsAppFloat() {
  const { whatsapp } = useCars();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-5 right-5 z-[90] sm:bottom-7 sm:right-7"
        >
          <div
            className="flex items-center"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <AnimatePresence>
              {hovered && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-carbon/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-xl backdrop-blur sm:block"
                >
                  Chat with the concierge
                </motion.span>
              )}
            </AnimatePresence>

            <a
              href={buildWhatsAppLink(whatsapp, buildQuickChatMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-obsidian shadow-[0_16px_40px_-10px_rgba(37,211,102,0.7)] transition hover:scale-105"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/60" />
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/40 [animation-delay:0.9s]" />
              <WhatsAppIcon size={26} className="relative" />
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-obsidian bg-gold" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
