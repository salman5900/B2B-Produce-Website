# KN Fruits — Wholesale Produce Website

Frontend web application for **Kanhaiya Nishad Vegetables & Fruits Trading L.L.C** (**KN Fruits**), a B2B wholesale fresh fruits, vegetables, and farm fresh eggs supplier based at Al Aweer Central Market, Dubai, UAE.

**Live Site:** [https://knfruits.com](https://knfruits.com)

## Key Features
- **Wholesale Produce Catalog (`/products`)**: Deduplicated catalog of fruits, vegetables, and eggs with category/pack-unit filtering, search, and swipeable multi-variant product detail modals.
- **Featured Produce Carousel**: Seamless infinite bi-directional GPU-accelerated carousel with touch drag, inertia glide, and pause/resume controls.
- **WhatsApp Quote List & Direct Inquiry**: Add multiple items with pack unit and quantity to a Quote List and send formatted wholesale inquiries directly to WhatsApp (`+971 58 503 9199`).
- **About & Facility Gallery (`/about` & Footer)**: Grading/packing standards, interactive fanned Shop No. 158 & warehouse photo deck with smooth mobile touch swipe and desktop controls.
- **Contact & Location (`/contact`)**: Shop No. 158, Block No. 4, Central Fruit & Vegetable Market, Al Aweer, Dubai, UAE — interactive map preview with Google Maps directions, landline (`04 320 9958`), and WhatsApp desk.

## Tech Stack
- **React** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **Motion (Framer Motion)** for GPU-composited transitions and gestures
- **Cloudflare Pages** (auto-deployed from `main`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npx tsc --noEmit && npm run build
npm run preview
```
