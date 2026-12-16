# Code-First Kinetic React Hero & Studio WebP Cutouts

Status: accepted

Static comp-first full-page PNG mockups cannot accurately express layered transparent cutouts, dynamic `FRUITS` ⇄ `VEGETABLES` slide transitions, or scroll-linked refractive blur choreography. We pivoted from generating full-website PNG mockups to building directly in React, TypeScript, Tailwind CSS v4, and `motion/react`, reserving image generation strictly for isolated transparent studio WebP cutouts of the 18 Produce Items and using `impeccable detect` solely as an automated anti-slop code quality gate.

## Consequences

- Hero composition, responsive scaling, progressive navbar refraction, and scroll-linked blur reveals are tuned live in code and verified directly in real desktop and mobile browsers.
- Individual studio fruit and vegetable cutouts (`public/assets/produce/*.webp`) are reusable across the kinetic hero slides, About layer, product cards, and origin-aware detail pop-ups.
