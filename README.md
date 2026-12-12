# Ajay Car Rental

A cinematic, luxury car rental site for Ajay Car Rental — built with Next.js 15 (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, and Lenis.

## Highlights

- Obsidian-and-gold visual system (`#070709` canvas, `#111116` cards, `#F59E0B` accents)
- Full-viewport hero with staggered headline reveal, parallax and kinetic marquee
- Scroll-triggered three-step "How It Works" flow
- Six-car Indian fleet (Thar, Creta, Swift, Innova Crysta, City, Nexon EV) with category filters and live search
- 3D-tilt car cards and Framer Motion micro-interactions
- WhatsApp booking modal with live day/price calculation, plus a pulsing quick-chat button
- PIN-protected admin panel (`/admin`, PIN `1234`) to add cars (URL, upload, or preset photo), toggle availability, delete cars, and update the receiving WhatsApp number

## Getting started

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Configuration

- Default receiving number: `src/lib/cars.ts` → `DEFAULT_WHATSAPP`
- Default fleet: `src/lib/cars.ts` → `DEFAULT_CARS`
- Admin PIN: `src/lib/cars.ts` → `ADMIN_PIN` (client-side gate; 5 wrong attempts locks the form for 2 minutes)

Admin changes (fleet and booking number) persist in the browser's `localStorage` under `ajay.fleet.v1` and `ajay.whatsapp.v1`; both are re-validated on load so tampered payloads fall back to the seed fleet.
