import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, ChefHat, ShoppingCart, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

const FEATURE_SHOTS = [
  {
    image: '/assets/facility/wrapped-apple-crates.webp',
    alt: 'Wrapped fresh apples and pear cartons staged for hotel and restaurant morning crates',
    title: 'Hotels & Restaurants',
    subtitle: 'Sorted daily crates',
    objectPos: 'object-bottom',
  },
  {
    image: '/assets/facility/main-chilled-aisle.webp',
    alt: 'Wide chilled aisle stocked with papaya, cantaloupe, citrus, and apple export cartons on rolling carts',
    title: 'Supermarkets & Catering',
    subtitle: 'Carton & pallet loads',
    objectPos: 'object-center',
  },
];

const SECTORS = [
  {
    icon: Building2,
    title: 'Hotels & Resorts',
    detail: 'Calibrated fruit sizing, banquet garnishes, and breakfast citrus for daily receiving.',
    linkTo: '/products?category=fruits',
  },
  {
    icon: ChefHat,
    title: 'Restaurants & Cafes',
    detail: 'Conditioned avocados, vine tomatoes, crisp Romaine, and herbs packed for prep.',
    linkTo: '/products?category=vegetables',
  },
  {
    icon: ShoppingCart,
    title: 'Supermarkets & Retail',
    detail: 'Display-grade apples, punnets, and pallet-ready cartons built for fast shelf turns.',
    linkTo: '/products',
  },
  {
    icon: Truck,
    title: 'Commercial Catering',
    detail: 'Bulk onions, washed carrots, bananas, and staples on predictable wholesale MOQs.',
    linkTo: '/contact',
  },
];

export function SectorsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollBlurSection className="bg-gradient-to-b from-[#F6FBF0] via-[#FFFFFF] to-[#EEF7E1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B]">
              Built for Commercial Buyers
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E5C44]">
              From five-star hospitality kitchens to supermarket aisles, every order is packed for how you handle stock.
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

        {/* 2-Column Landscape Facility Feature Photos */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURE_SHOTS.map((shot, idx) => (
            <motion.div
              key={shot.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px 80px 0px' }}
              transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#16301B]/10 bg-[#EEF7E1] shadow-sm"
            >
              <img
                src={shot.image}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover ${shot.objectPos}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="font-display text-lg sm:text-xl font-extrabold leading-tight">
                  {shot.title}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-white/90">
                  {shot.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean 2x2 Buyer-Sector Text Grid (No Duplicated Thumbnails) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.title}
                className="flex flex-col justify-between rounded-3xl border border-[#CBE5B0] bg-[#F6FBF0] p-6 transition-[background-color,border-color] duration-200 hover:border-[#457A4C]/35 hover:bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#457A4C] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-extrabold text-[#16301B]">
                      {sector.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#3E5C44]">
                      {sector.detail}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end border-t border-[#CBE5B0]/70 pt-3">
                  <Link
                    to={sector.linkTo}
                    className="inline-flex min-h-10 items-center gap-1 font-display text-xs font-bold text-[#457A4C] hover:text-[#16301B]"
                  >
                    <span>View Lines</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollBlurSection>
  );
}
