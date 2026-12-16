import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, ChefHat, ShoppingCart, Truck } from 'lucide-react';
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

export function SectorsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollBlurSection className="bg-white py-20 sm:py-28 border-t border-[#DCE4F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1E45]">
              Built for Commercial Buyers
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E82]">
              From five-star hospitality kitchens to high-turnover supermarket aisles, we grade and pack every shipment around how each buyer handles stock.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex min-h-11 self-start md:self-auto items-center gap-2 rounded-full border border-[#DCE4F0] bg-[#F6F8FB] px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-[#0B1E45] transition-colors hover:bg-[#EEF3FB]"
          >
            <span>Explore Bulk Pack Formats</span>
            <ArrowRight className="h-4 w-4 text-[#153A8A]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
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
                className="group flex flex-col justify-between rounded-3xl border border-[#DCE4F0] bg-[#F6F8FB] p-6 sm:p-7 transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#153A8A]/35 hover:bg-white hover:shadow-[0_18px_40px_rgba(11,30,69,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#153A8A] text-white shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-[#0B1E45]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5E82]">
                      {sector.detail}
                    </p>
                  </div>

                  <div
                    className={`hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${sector.thumbBg} p-2.5 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <img
                      src={sector.thumb}
                      alt={sector.thumbAlt}
                      loading="lazy"
                      className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(11,30,69,0.16)]"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE4F0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B1E45] border border-[#DCE4F0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={sector.linkTo}
                    className="inline-flex min-h-11 items-center gap-1 font-display text-xs font-bold text-[#153A8A] hover:text-[#0B1E45] whitespace-nowrap"
                  >
                    <span>View Lines</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ScrollBlurSection>
  );
}
