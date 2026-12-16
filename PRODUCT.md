# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + Tailwind CSS + Motion (`motion/react`) with TypeScript and React Router; code-first implementation using Impeccable strictly for automated UI slop detection (`impeccable detect`); standard root SPA deployment target (Vercel recommended).

## Users

Regional B2B wholesale fresh-produce buyers — HoReCa (hotels, restaurants, cafes), supermarkets/hypermarkets, catering companies, and wholesale traders — sourcing fresh fruits and vegetables daily or weekly on desktop and mobile.

## Product Purpose

Showcase Kanhaiya Nishad Veg. & Fruits' wholesale catalog of 18+ fresh fruits and vegetables and convert browsing into fast, structured WhatsApp rate inquiries via either instant single-item inquiry or a multi-item Quote List dispatched as one consolidated WhatsApp message. Success means a B2B procurement buyer can immediately see the wholesale produce lineup, inspect specs, and send a structured WhatsApp Inquiry in under a minute without login or checkout friction.

## Positioning

A kinetic, modern B2B wholesale fresh-produce showcase modeled on real daily-rate procurement — pairing punchy category-first visual energy with wholesale pack-unit specs (`Origin`, `Grade`, `Pack Unit`, `Seasonality`, `MOQ`) and direct single- or multi-item WhatsApp RFQ dispatch, deliberately omitting static retail prices.

## Operating Context

Procurement buyers check availability and pack formats during morning/evening buying windows, assemble multi-item produce lists, and confirm daily market rates and dispatch schedules directly over WhatsApp. No backend database, online payments, checkout cart, or user authentication in v1.

## Capabilities and Constraints

- **4-page multi-route SPA:** Home (`/`), Products (`/products`), About & Quality (`/about`), and Contact (`/contact`).
- **6-section Home (`/`) flow:**
  1. Kinetic Hero (`FRUITS` ⇄ `VEGETABLES`) — full-viewport single-color hero stage with giant white `Raleway` display typography, flying transparent studio cutouts with an oversized center foreground piece, lower anchor cluster, and gentle continuous produce bobbing animating in immediately on website load; interactive `↑ / ↓` controls + Fruits/Vegetables switch + crisp back-to-back auto-glide (~2.4s, pausing on hover/interaction, non-blocking vertical scroll).
  2. About / Story Band — left editorial copy for Kanhaiya Nishad Veg. & Fruits + right multi-layer overlapping real-produce photography collage with subtle bobbing motion and accented produce cutouts, arriving smoothly with GPU-friendly blur-in motion and softening gracefully as you scroll.
  3. Featured Produce Lineup — interactive Fruits / Vegetables showcase displaying Origin, Grade, Pack Unit, Availability/Season, and MOQ (never static prices), origin-aware card-to-center pop-ups, instant WhatsApp button, and Quote List drawer actions.
  4. Sectors We Supply — Hotels & Resorts, Restaurants & Cafes, Supermarkets & Retail, Commercial Catering.
  5. Quality, Grading & Wholesale Process — 4 concise operational stages (`Pick Lines → Live WhatsApp Rate → Graded Packing by Crate/Carton/Pallet → Scheduled Dispatch`).
  6. Closing Contact & Direct Inquiry Band — Royal Cobalt Blue band pairing editable contact/dispatch hours on the left with a commanding WhatsApp Inquiry + Quote List CTA block on the right.
- **Dual WhatsApp Inquiry flow:** instant per-item WhatsApp button on every Produce Item card/modal + lightweight client-side Quote List drawer (persisted locally) dispatching one formatted `wa.me` message.
- **18 curated Produce Items:** 9 Fresh Fruits + 9 Fresh Vegetables with Origin, Grade, Pack Unit (`kg`, `Crate`, `Carton`, `Pallet`), Seasonality, and MOQ (`Daily Market Rate — Inquire on WhatsApp`).
- **Language:** English-only for v1 (Arabic RTL out of scope for v1).
- Domain vocabulary is locked in `GLOSSARY.md`; the code-first pivot and WhatsApp RFQ architecture are recorded in `docs/adr/`.

## Brand Commitments

- Legal brand name: **Kanhaiya Nishad Veg. & Fruits** (used in footer, About, and Contact sections).
- Short navbar wordmark: **KN Produce** (displayed beside the transparent emblem in the navbar).
- Logo asset: Transparent central emblem extracted from the client logo (`public/assets/brand/kn-emblem.webp`) — orange cupped hands cradling the green scalloped `KN` badge flanked by green laurel leaves (solid blue rectangle background, Arabic arc, and bottom ribbon removed).
- Color system:
  - Hero `FRUITS` slide: **Sunburst Mango Gold** (`#F9B618` / `#FFA600`) canvas with pure white monumental typography and deep navy CTA (`#0B1E45`).
  - Hero `VEGETABLES` slide: **Market Emerald Green** (`#1A9647` / `#15803D`) canvas with pure white monumental typography and high-contrast ink CTA.
  - Below-the-fold & Brand Authority: Crisp **Pure White (`#FFFFFF`)** and **Soft Mist (`#F7F8FA`)** surfaces anchored by **Royal Cobalt Blue (`#153A8A` / `#0B1E45`)** from the KN emblem for display ink, scrolled navbar contrast, and the closing contact band, using Mango Gold/Orange accents for Fruits and Market Emerald accents for Vegetables.
- Typography (user-pinned): **Raleway** (variable `100–900`, self-hosted) for headings, navigation, hero display, and section titles paired with **Figtree** (self-hosted) for dense B2B product specs, tables, and body copy.
- Navbar behavior (user-pinned): Left emblem + `KN Produce`, center links (`Home`, `Products`, `About`, `Contact`), right primary button (`WhatsApp Inquiry` + Quote List badge); completely naked/transparent over the hero at `scrollY = 0`, transitioning smoothly on scroll into a multi-layer bottom-fading progressive refractive blur (enhanced optical depth, zero hard bottom line).
- Motion commitments (user-pinned): Immediate kinetic hero entrance animation upon page load (no splash/welcome curtain); `FRUITS` ⇄ `VEGETABLES` flying-cutout choreography (~2.4s auto-glide) with gentle continuous produce bobbing; GPU-composited blur-in / gentle fade choreography with overlapping real-photo collage bobbing below the hero; origin-aware card-to-center product detail pop-ups; strict `prefers-reduced-motion` support.

## Evidence on Hand

- Client logo source: `assets/raw/kn-logo-source.jpg` -> transparent emblem `assets/brand/kn-emblem.png` -> `public/assets/brand/kn-emblem.webp`.
- Studio produce cutouts: 18 transparent WebP produce assets under `public/assets/produce/*.webp`.
- **Absences not to fabricate:** Real WhatsApp phone number, warehouse/market street address, business email, dispatch hours, years operating, testimonials, client logos, and third-party food-safety certifications have not yet been supplied. All business contact fields live in `src/config/business.ts` using city-neutral placeholders (`Central Wholesale Produce Market`, etc.); never fabricate testimonials, client logos, prices, or certifications.

## Product Principles

- **Energy Meets B2B Clarity:** Let vibrant category-first produce photography and bold typography draw buyers in while keeping wholesale specs scannable in seconds.
- **One-Tap Inquiry Everywhere:** Dispatching a single-item or multi-item WhatsApp Inquiry is one click away from every Produce Item and page.
- **Honest Placeholder Discipline:** Unsupplied client facts stay isolated in one editable config file with zero invented social proof or claims.
- **Smooth Non-Blocking Motion:** Animations enhance spatial polish at 60fps and gracefully simplify under `prefers-reduced-motion` without trapping scroll.

## Accessibility & Inclusion

WCAG 2.1 AA contrast (`>= 4.5:1` body, `>= 3:1` large text/controls), full keyboard navigation (hero switcher, filters, modal focus trapping, Quote List drawer), semantic HTML landmarks, and `prefers-reduced-motion` fallbacks for all animations.
