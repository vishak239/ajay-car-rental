# Ajay Car Rental

Luxury car-rental marketing site: Next.js 15 (App Router), TypeScript, Tailwind,
GSAP + ScrollTrigger, Framer Motion, Lenis.

## Commands

- `npm run dev -- -p 12000` — dev server (preview host expects port 12000)
- `npm run build` / `npm start`
- `./node_modules/.bin/tsc --noEmit` — typecheck (fast, reliable)
- `npm run lint`

Stop the dev server before `npm run build`; both write to `.next`, and a build
during a dev session leaves the dev server serving `React Client Manifest`
errors and unstyled pages until `.next` is deleted and dev restarted.

## Structure

- `src/app` — routes (`/`, `/admin`), layout holds `next/font` variables
- `src/components/site` — Home sections; `Fleet.tsx` owns filters/search and
  renders `HeroScroll` > grid of `CarCard`
- `src/components/site/HeroScroll.tsx` — GSAP pinned black stage above the fleet
  grid: smoke, car reveal, headlight ignition, emblem punch, then a staggered 3D
  card deal-in. Timeline is scrubbed; the card deal is a paused timeline played
  once by a `ScrollTrigger` on the cards wrapper. `CarCard` takes `dealIn={false}`
  so GSAP owns its transform/opacity before the deal plays.
- `src/components/providers` — `CarsProvider` (fleet store, admin edits) and
  `SmoothScrollProvider` (Lenis + ScrollTrigger wiring, `window.__lenis`)
- `src/lib/cars.ts` — `Car` type, categories, seed fleet
- `src/lib/interiorMatcher.ts` — name/category/seat keyword matcher that picks a cabin layout
  (open-top 4x4, 3-row MPV, sedan, SUV, hatch, EV); `Car.interior` overrides it from `/admin`
- `src/components/site/InteriorCutaway.tsx` — SVG bird's-eye cutaway driven by that layout
  (used by the admin form preview; the public spotlight is exterior-only)

## Conventions

- Obsidian theme tokens live in `app/globals.css` (`--obsidian`, `--gold`
  `#f59e0b`); use `container-x`, `card-lux`, `eyebrow`, `display-md` helpers
  instead of ad-hoc spacing/typography.
- GSAP must not animate nodes that carry Tailwind `translate-*` classes; set
  centering with `xPercent`/`yPercent` inside the tween instead.
- Fleet data persists to `localStorage`; admin PIN gate is client-side only.
- Everything read back from `localStorage` goes through `sanitizeFleet` /
  `normalizePhone` in `src/lib/{cars,whatsapp}.ts`; `src/lib/security.ts` holds
  the shared validators (image URLs must be `https:` or raster `data:image/*`,
  never `javascript:`/SVG).
- Security headers live in `next.config.ts` (`headers()`); `/admin` sets
  `robots: { index: false, follow: false }` and locks the PIN form for 2 minutes
  after 5 wrong attempts.

## Known quirks

- "Hydration mismatch on `<html>`" in this workspace comes from a browser
  extension adding `idc0_343` to the html class — not from app code.
