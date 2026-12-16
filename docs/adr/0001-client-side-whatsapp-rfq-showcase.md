# Client-Side Quote List With WhatsApp Inquiry Dispatch (No Backend or Static Pricing)

Status: accepted

Wholesale produce rates fluctuate daily, and regional B2B procurement happens directly in WhatsApp threads rather than through self-serve e-commerce checkouts. Instead of building a backend CMS, user accounts, or static pricing tables that go stale within hours, the showcase is a zero-backend React SPA with a client-side **Quote List** that formats and dispatches single- or multi-item **WhatsApp Inquiries** (`wa.me`) and omits fixed pricing altogether.

## Consequences

- Buyers cannot pay online or store server-side order history; every inquiry hands off to WhatsApp with structured pack quantities, units, and **Origin** notes.
- Business contact numbers, hours, and market address must stay isolated in `src/config/business.ts` so the client can swap placeholders without touching component logic.
- Moving to an automated RFQ backend later requires adding an API submission adapter behind the **Quote List** drawer while keeping catalog discovery unchanged.
