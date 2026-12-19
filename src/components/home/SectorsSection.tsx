import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, ChefHat, ShoppingCart, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

const SECTORS = [
  {
    icon: Building2,
    title: 'Hotels & Resorts',
    detail:
      'Consistent calibrated fruit sizing, banquet garnishes, and breakfast juicing citrus staged for daily morning receiving docks.',
    tags: ['Vent Cartons', 'Calibrated Sizing', 'Daily Receiving'],
    thumb: '/assets/produce/alphonso-mango.webp',
    thumbAlt: 'Calibrated export mangoes',
    thumbBg: 'bg-[#FFF6DC]',
    linkTo: '/products?category=fruits',
  },
  {
    icon: ChefHat,
    title: 'Restaurants & Cafes',
    detail:
      'Conditioned Hass avocados, aromatic vine tomatoes, crisp Romaine hearts, and culinary staples ready for prep service.',
    tags: ['Small-Batch Lots', 'Mixed Crates', 'Ripeness Staged'],
    thumb: '/assets/produce/hass-avocado.webp',
    thumbAlt: 'Conditioned Hass avocados',
    thumbBg: 'bg-[#E7F7ED]',
    linkTo: '/products?category=vegetables',
  },
  {
    icon: ShoppingCart,
    title: 'Supermarkets & Retail',
    detail:
      'High-finish apples, breathable punnets, and pallet-ready cartons packed for high-turnover shelf replenishment.',
    tags: ['Full Pallets', 'Display Cartons', 'Uniform Grade'],
    thumb: '/assets/produce/red-gala-apple.webp',
    thumbAlt: 'Display-grade Gala apples',
    thumbBg: 'bg-[#FFF6DC]',
    linkTo: '/products',
  },
  {
    icon: Truck,
    title: 'Commercial Catering',
    detail:
      'High-yield bulk staples including onions, washed carrots, bananas, and field crates built around predictable MOQs.',
    tags: ['20 kg Bulk Sacks', 'Field Crates', 'Scheduled Dispatch'],
    thumb: '/assets/produce/fresh-carrot.webp',
    thumbAlt: 'Bulk washed carrots',
    thumbBg: 'bg-[#E7F7ED]',
    linkTo: '/contact',
  },
];

// 4-card mobile stack: front card centered, 3 cards behind peek off-left
const MOBILE_SECTOR_SLOTS = [
  { x: 0, y: 0, scale: 1, zIndex: 40, opacity: 1 },
  { x: -12, y: -10, scale: 0.96, zIndex: 30, opacity: 0.96 },
  { x: -24, y: -20, scale: 0.92, zIndex: 20, opacity: 0.92 },
  { x: -36, y: -30, scale: 0.88, zIndex: 10, opacity: 0.88 },
] as const;

export function SectorsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [mobileIndex, setMobileIndex] = useState(0);
  const [droppingIdx, setDroppingIdx] = useState<number | null>(null);

  const handleAdvanceDeck = () => {
    setDroppingIdx(mobileIndex);
    setMobileIndex((prev) => (prev + 1) % SECTORS.length);
  };

  return (
    <ScrollBlurSection className="bg-gradient-to-b from-[#F6FBF0] via-[#FFFFFF] to-[#EEF7E1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B]">
              Built for Commercial Buyers
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E5C44]">
              From five-star hospitality kitchens to high-turnover supermarket aisles, we grade and pack every shipment around how each buyer handles stock.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex min-h-11 self-start md:self-auto items-center gap-2 rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-[#16301B] transition-colors hover:bg-[#EEF7E1]"
          >
            <span>Explore Bulk Pack Formats</span>
            <ArrowRight className="h-4 w-4 text-[#457A4C]" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop & Tablet (md+): Clean 2x2 Grid */}
        <div className="mt-10 hidden md:grid gap-6 md:grid-cols-2">
          {SECTORS.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <motion.div
                key={sector.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between rounded-3xl border border-[#CBE5B0] bg-[#F6FBF0] p-6 sm:p-7 transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#457A4C]/35 hover:bg-white hover:shadow-[0_18px_40px_rgba(22,48,27,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#457A4C] text-white shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-[#16301B]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E5C44]">
                      {sector.detail}
                    </p>
                  </div>

                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl ${sector.thumbBg} p-2.5 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <img
                      src={sector.thumb}
                      alt={sector.thumbAlt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#CBE5B0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#16301B] border border-[#CBE5B0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={sector.linkTo}
                    className="inline-flex min-h-11 items-center gap-1 font-display text-xs font-bold text-[#457A4C] hover:text-[#16301B] whitespace-nowrap"
                  >
                    <span>View Lines</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Only (< md): Interactive Stacked Card Deck (Tap drops front card to back, next rises forward) */}
        <div className="md:hidden mt-14 flex flex-col items-center">
          <div
            className="relative ml-7 h-[320px] w-[288px]"
            aria-label="Commercial buyers interactive card stack"
          >
            {SECTORS.map((sector, idx) => {
              const offset = (idx - mobileIndex + SECTORS.length) % SECTORS.length;
              const slot = MOBILE_SECTOR_SLOTS[offset];
              const isFront = offset === 0;
              const isDropping = droppingIdx === idx && offset === SECTORS.length - 1;
              const Icon = sector.icon;

              return (
                <motion.div
                  key={sector.title}
                  animate={
                    prefersReducedMotion
                      ? { x: slot.x, y: slot.y, scale: slot.scale, opacity: slot.opacity }
                      : isDropping
                        ? {
                            x: [0, 10, slot.x],
                            y: [0, 80, slot.y],
                            scale: [1, 0.94, slot.scale],
                            opacity: [1, 0.18, slot.opacity],
                          }
                        : {
                            x: slot.x,
                            y: slot.y,
                            scale: slot.scale,
                            opacity: slot.opacity,
                          }
                  }
                  transition={
                    isDropping
                      ? { duration: 0.52, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.44, ease: [0.22, 1, 0.36, 1] }
                  }
                  style={{ zIndex: isDropping ? 5 : slot.zIndex }}
                  onClick={() => {
                    if (isFront) handleAdvanceDeck();
                    else {
                      setDroppingIdx(mobileIndex);
                      setMobileIndex(idx);
                    }
                  }}
                  role="button"
                  tabIndex={isFront ? 0 : -1}
                  onKeyDown={(e) => {
                    if (isFront && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleAdvanceDeck();
                    }
                  }}
                  aria-label={
                    isFront
                      ? `${sector.title} — tap to view next buyer sector`
                      : `Bring ${sector.title} to front`
                  }
                  className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#CBE5B0] bg-[#F6FBF0] p-5 shadow-[0_18px_40px_rgba(22,48,27,0.14)] cursor-pointer select-none"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#457A4C] text-white shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl ${sector.thumbBg} p-2`}
                      >
                        <img
                          src={sector.thumb}
                          alt={sector.thumbAlt}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-extrabold text-[#16301B]">
                      {sector.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3E5C44]">
                      {sector.detail}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#CBE5B0] pt-3">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#16301B] border border-[#CBE5B0]">
                      {sector.tags[0]}
                    </span>
                    <Link
                      to={sector.linkTo}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-10 items-center gap-1 font-display text-xs font-bold text-[#457A4C] hover:text-[#16301B]"
                    >
                      <span>View Lines</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-4 text-xs font-semibold text-[#3E5C44]">
            Tap card to cycle ({mobileIndex + 1} / {SECTORS.length})
          </p>
        </div>
      </div>
    </ScrollBlurSection>
  );
}
