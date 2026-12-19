import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  MessageCircle,
  PackageCheck,
  Sprout,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { CATALOG_STATS } from '../../data/produce';
import { rectFromEvent, type OriginRect } from '../produce/ProduceDetailModal';

interface HeroCardData {
  id: string;
  image: string;
  alt: string;
  pillTitle: string;
  title: string;
  subtitle?: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  ctaTo: string;
  badgeColor: string;
  icon: typeof PackageCheck;
  iconColor: string;
  bgClass: string;
}

const HERO_CARDS: HeroCardData[] = [
  {
    id: 'fruits-collection',
    image: '/assets/facility/citrus-pears-aisle.webp',
    alt: 'Chilled wholesale citrus and pear cartons staged inside KN Produce cold room at Al Aweer',
    pillTitle: 'Fresh Fruits',
    title: 'Fresh Orchard & Tropical Fruits',
    subtitle: `${CATALOG_STATS.fruits} Export & Table Lines`,
    summary:
      'Sun-ripened Alphonso mangoes, Navel oranges, crisp Royal Gala apples, Valencia juicing oranges, ruby pomegranates, berries, and table grapes — size-calibrated and Brix-checked before dispatch.',
    highlights: [
      `${CATALOG_STATS.fruits} active fruit lines packed daily in ventilated cartons`,
      'Ripeness-staged for hotel breakfast buffets, pastry & juicing kitchens',
      'Live market rates confirmed directly via WhatsApp per carton or pallet',
    ],
    ctaLabel: `Browse ${CATALOG_STATS.fruits} Fruit Lines`,
    ctaTo: '/products?category=fruits',
    badgeColor: 'bg-[#FFF6DC] text-[#9A4E04]',
    icon: PackageCheck,
    iconColor: 'text-[#457A4C]',
    bgClass: 'bg-[#FFF9E8]',
  },
  {
    id: 'vegetables-collection',
    image: '/assets/editorial/storefront-shop158-clean.webp',
    alt: 'Kanhaiya Nishad Vegetables and Fruits Trading L.L.C — Shop No. 158, Al Aweer Central Market, Dubai',
    pillTitle: 'Shop 158',
    title: 'Kanhaiya Nishad Wholesale Bay 158',
    subtitle: 'Al Aweer Central Market · Dubai',
    summary:
      'Visit or order directly from Shop No. 158, Block No. 4 at Central Fruit & Vegetable Market, Al Aweer — staging hydrocooled greens, bulk root staples, fruits, and eggs daily.',
    highlights: [
      '0–2 °C leafy greens & brassicas; 4–7 °C conditioned vine & salad crops',
      'Packed in perforated crates, 20 kg bulk mesh sacks, or loose prep cartons',
      'Consistent morning bay dispatch for restaurants, caterers & supermarkets',
    ],
    ctaLabel: `Browse ${CATALOG_STATS.vegetables} Vegetable Lines`,
    ctaTo: '/products?category=vegetables',
    badgeColor: 'bg-[#E7F7ED] text-[#146C34]',
    icon: Sprout,
    iconColor: 'text-[#059669]',
    bgClass: 'bg-[#EAF7EE]',
  },
  {
    id: 'harvest-mixed',
    image: '/assets/editorial/hero-fruits-calm.webp',
    alt: 'Fresh citrus fruits, oranges, lemons, and orchard apples arranged in warm market light',
    pillTitle: 'Bulk Packs',
    title: 'Graded Crate & Carton Supply',
    subtitle: 'Mixed HoReCa & Retail Runs',
    summary:
      'Build combined fruit and vegetable orders across kg, Crate, Carton, and full Pallet formats — inspected manually prior to morning or evening receiving dock dispatch.',
    highlights: [
      `Consolidate ${CATALOG_STATS.total} fresh lines into a single WhatsApp Quote List`,
      'Flexible wholesale MOQs tailored to commercial kitchens & retail shelves',
      'Indicative catalog rates with final confirmation directly on WhatsApp',
    ],
    ctaLabel: `Open ${CATALOG_STATS.total}-Item Catalog`,
    ctaTo: '/products',
    badgeColor: 'bg-[#EEF7E1] text-[#457A4C]',
    icon: Truck,
    iconColor: 'text-[#457A4C]',
    bgClass: 'bg-[#EEF4FD]',
  },
];

// Desktop rotating 3-card collage slots
const SLOTS = [
  {
    name: 'main',
    left: '0%',
    top: '6%',
    width: '57%',
    height: '82%',
    zIndex: 30,
    scale: 1,
    opacity: 1,
  },
  {
    name: 'backRight',
    left: '48%',
    top: '0%',
    width: '52%',
    height: '45%',
    zIndex: 10,
    scale: 0.96,
    opacity: 0.96,
  },
  {
    name: 'bottomRight',
    left: '50%',
    top: '54%',
    width: '50%',
    height: '45%',
    zIndex: 20,
    scale: 0.98,
    opacity: 1,
  },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const generalWaUrl = buildWhatsAppUrl(formatGeneralInquiryMessage());
  const [step, setStep] = useState(0);
  const [mouseHovered, setMouseHovered] = useState(false);

  const [inspected, setInspected] = useState<{
    card: HeroCardData;
    originRect: OriginRect;
  } | null>(null);

  // Auto-rotate every 2.4s across desktop & mobile (never stops on touch or scroll)
  useEffect(() => {
    if (prefersReducedMotion || mouseHovered || inspected) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % HERO_CARDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, mouseHovered, inspected]);

  useEffect(() => {
    if (!inspected) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [inspected]);

  const handleCardClick = (card: HeroCardData, e: MouseEvent<HTMLButtonElement>) => {
    setInspected({ card, originRect: rectFromEvent(e) });
  };

  const originOffset = (() => {
    if (!inspected || typeof window === 'undefined') return { x: 0, y: 12 };
    const rawX =
      inspected.originRect.left + inspected.originRect.width / 2 - window.innerWidth / 2;
    const rawY =
      inspected.originRect.top + inspected.originRect.height / 2 - window.innerHeight / 2;
    return {
      x: Math.max(-24, Math.min(24, rawX * 0.08)),
      y: Math.max(-20, Math.min(20, rawY * 0.08)),
    };
  })();

  return (
    <section
      aria-label="Wholesale fresh produce overview"
      className="relative flex min-h-[100svh] items-center overflow-x-clip bg-lagoon-hero pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Concise Heading + 2 Short Sentences + Ghost Scroll CTA + WhatsApp CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#16301B] leading-[1.06]">
            Fresh Wholesale Produce, Packed Daily.
          </h1>

          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[#3E5C44]">
            Graded fruits and vegetables supplied daily to hotels, restaurants, and retail shelves. Request live market rates in one tap over WhatsApp.
          </p>

          <div className="mt-7 flex flex-col items-start gap-3.5">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('wholesale-standards')
                  ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#CBE5B0] bg-white/85 px-6 py-2.5 font-display text-sm font-bold text-[#16301B] transition-colors duration-200 hover:border-[#457A4C]/40 hover:bg-[#EEF7E1] cursor-pointer"
            >
              <span>Start Exploring</span>
              <ArrowDown className="h-4 w-4 text-[#457A4C]" aria-hidden="true" />
            </button>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wipe-tangerine inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-sm sm:text-base font-bold shadow-md shadow-[#16301B]/25"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Start WhatsApp Inquiry</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Rotating 3-Card Staggered Photo Collage (Desktop & Mobile) */}
        <div className="lg:col-span-7">
          <div
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setMouseHovered(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setMouseHovered(false);
            }}
            className="relative mx-auto w-full max-w-[520px] h-[340px] sm:h-[410px] lg:h-[440px]"
          >
            {HERO_CARDS.map((card, idx) => {
              const slotIdx = (idx - step + HERO_CARDS.length) % HERO_CARDS.length;
              const slot = SLOTS[slotIdx];
              const isMain = slotIdx === 0;
              const isBackRight = slotIdx === 1;
              const Icon = card.icon;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={(e) => handleCardClick(card, e)}
                  aria-label={`View details for ${card.title}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          left: slot.left,
                          top: slot.top,
                          width: slot.width,
                          height: slot.height,
                          scale: slot.scale * 0.95,
                          opacity: 0,
                        }
                  }
                  animate={{
                    left: slot.left,
                    top: slot.top,
                    width: slot.width,
                    height: slot.height,
                    scale: slot.scale,
                    opacity: slot.opacity,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ zIndex: slot.zIndex }}
                  className={`group absolute overflow-hidden rounded-2xl sm:rounded-3xl ${card.bgClass} text-left shadow-[0_20px_44px_rgba(22,48,27,0.16)] ring-4 ring-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#457A4C]`}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center transform-gpu transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
                  />

                  <div
                    className={`absolute rounded-xl sm:rounded-2xl bg-white/95 px-2 py-1 sm:px-3 sm:py-2 backdrop-blur-sm shadow-sm ${
                      isMain
                        ? 'bottom-2 left-2 sm:bottom-3.5 sm:left-3.5 max-w-[88%] sm:max-w-[82%]'
                        : isBackRight
                          ? 'top-2 right-2 sm:top-3 sm:right-3 max-w-[86%] sm:max-w-[82%]'
                          : 'inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3'
                    }`}
                  >
                    <div className="flex items-center gap-1 sm:gap-1.5 text-xs font-bold text-[#16301B]">
                      <Icon className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 ${card.iconColor}`} aria-hidden="true" />
                      <span
                        className={`truncate font-display font-extrabold ${
                          isMain ? 'text-[11px] sm:text-sm' : 'text-[10px] sm:text-[11px]'
                        }`}
                      >
                        {card.pillTitle}
                      </span>
                    </div>
                    {isMain && card.subtitle && (
                      <p className="mt-0.5 truncate text-[9px] sm:text-xs font-semibold text-[#457A4C]">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Detail Modal */}
      <AnimatePresence>
        {inspected && (
          <div
            className="fixed inset-0 z-50 flex items-start md:items-center justify-center pt-[5.25rem] pb-4 px-3.5 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={inspected.card.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.2 }}
              onClick={() => setInspected(null)}
              className="fixed inset-0 bg-[#16301B]/55"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: originOffset.x, y: originOffset.y, scale: 0.94 }
              }
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: originOffset.x * 0.6, y: originOffset.y * 0.6, scale: 0.95 }
              }
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="no-scrollbar transform-gpu will-change-transform relative z-10 max-h-[calc(100dvh-6.25rem)] md:max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-xl border border-[#CBE5B0]"
            >
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Close category overview"
                className="absolute right-3.5 top-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#16301B] shadow-md border border-[#CBE5B0] hover:bg-[#EEF7E1] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className={`h-44 sm:h-52 w-full shrink-0 overflow-hidden ${inspected.card.bgClass}`}>
                <img
                  src={inspected.card.image}
                  alt={inspected.card.alt}
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-5 sm:p-8">
                {inspected.card.subtitle && (
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${inspected.card.badgeColor}`}
                  >
                    {inspected.card.subtitle}
                  </span>
                )}

                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#16301B]">
                  {inspected.card.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E5C44]">
                  {inspected.card.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#CBE5B0] pt-4 text-xs sm:text-sm font-medium text-[#16301B]">
                  {inspected.card.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#457A4C]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Link
                    to={inspected.card.ctaTo}
                    onClick={() => setInspected(null)}
                    className="btn-wipe-cobalt inline-flex min-h-11 w-full sm:w-auto sm:flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold shadow-sm"
                  >
                    <span>{inspected.card.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-5 py-3 font-display text-sm font-bold text-[#16301B] hover:bg-[#EEF7E1]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
