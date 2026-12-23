import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';
import { CATALOG_STATS } from '../../data/produce';
import { RevealItem, ScrollBlurSection } from '../motion/ScrollBlurSection';

const PILLARS = [
  `${CATALOG_STATS.total} graded produce lines across temperature-controlled bays`,
  'Packed in kg, Crate, Carton & full Pallet formats',
  'Direct live market rates quoted on WhatsApp',
];

export function AboutStorySection() {
  return (
    <ScrollBlurSection
      id="wholesale-standards"
      className="scroll-mt-20 bg-gradient-to-b from-[#F6FBF0] via-[#FFFFFF] to-[#EEF7E1] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Concise Editorial Copy */}
        <div className="lg:col-span-6">
          <RevealItem delay={0}>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B] leading-[1.1]">
              Wholesale fresh produce built around kitchen and shelf reality.
            </h2>
          </RevealItem>

          <RevealItem delay={0.05}>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3E5C44]">
              {BUSINESS_CONFIG.legalName} supplies hotels, restaurants, catering kitchens, and supermarkets with consistent daily harvests. Request live daily market rates directly on WhatsApp.
            </p>
          </RevealItem>

          <ul className="mt-7 space-y-3.5">
            {PILLARS.map((point, idx) => (
              <li key={point}>
                <RevealItem
                  delay={0.08 + idx * 0.045}
                  y={10}
                  className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#16301B]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </RevealItem>
              </li>
            ))}
          </ul>

          <RevealItem delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="btn-wipe-cobalt inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold shadow-sm"
            >
              <span>Our Quality &amp; Supply Standards</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center px-2 font-display text-sm font-bold text-[#457A4C] underline underline-offset-4 hover:text-[#16301B]"
            >
              View Full {CATALOG_STATS.total}-Item Catalog
            </Link>
          </RevealItem>
        </div>

        {/* Right: Featured Real Pallet-Racking Warehouse Photo */}
        <RevealItem delay={0.08} className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[460px] aspect-[3/4] max-h-[540px] overflow-hidden rounded-3xl border border-[#16301B]/10 bg-[#EEF7E1] shadow-sm">
            <img
              src="/assets/facility/pallet-racking-stock.webp"
              alt="Multi-tier pallet racking stocked with fresh apple and import fruit cartons inside the KN Fruits warehouse"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-white/92 px-3.5 py-1.5 font-display text-xs font-extrabold text-[#16301B] backdrop-blur-sm shadow-sm">
              Al Aweer · Cold Storage
            </span>
          </div>
        </RevealItem>
      </div>
    </ScrollBlurSection>
  );
}
