import { ArrowRight, CheckCircle2, PackageCheck, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

const PILLARS = [
  '18+ graded fruit & vegetable lines sourced across peak seasonal regions',
  'Flexible wholesale Pack Units in kg, Crate, Carton & full Pallet runs',
  'Direct WhatsApp rate desk with no stale pricing tables or checkout delays',
];

const CAPABILITIES = [
  {
    icon: ThermometerSnowflake,
    title: 'Temperature-Segmented Staging',
    copy: 'Leafy greens, brassicas, citrus, and tropical fruits held across calibrated cold rooms before dispatch.',
  },
  {
    icon: PackageCheck,
    title: 'Trade-Ready Pack Formats',
    copy: 'Uniformly calibrated sizing shipped in ventilated export cartons, perforated crates, and full pallets.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Live Market Quoting',
    copy: 'Zero static markups — check specifications online and confirm live daily rates directly on WhatsApp.',
  },
];

export function AboutStorySection() {
  return (
    <ScrollBlurSection
      id="wholesale-standards"
      className="scroll-mt-20 bg-gradient-to-b from-[#F6FBF0] via-[#FFFFFF] to-[#EEF7E1] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Template-style Editorial Copy */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B] leading-[1.1]">
            Wholesale fresh produce built around kitchen and shelf reality.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3E5C44]">
            {BUSINESS_CONFIG.legalName} supplies hotels, restaurants, catering kitchens, and retail supermarkets with consistent daily harvests. Because wholesale produce markets move hour by hour, we skip static price sheets and quote live rates directly over WhatsApp.
          </p>

          <ul className="mt-7 space-y-3.5">
            {PILLARS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#16301B]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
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
              View Full 18-Item Catalog
            </Link>
          </div>
        </div>

        {/* Right: Clean Template-Style Capabilities Stack */}
        <div className="lg:col-span-6 space-y-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="flex items-start gap-4 rounded-2xl border border-[#CBE5B0] bg-[#F6FBF0] p-5 sm:p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#457A4C]/25 hover:bg-[#EEF7E1] hover:shadow-sm"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#457A4C] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#16301B]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3E5C44]">
                    {cap.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollBlurSection>
  );
}
