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
    image: '/assets/editorial/hero-fruits-calm.webp',
    alt: 'Fresh citrus fruits, oranges, lemons, and orchard apples arranged in warm market light',
    pillTitle: 'Fresh Fruits',
    title: 'Fresh Orchard & Tropical Fruits',
    subtitle: '9 Export & Table Lines',
    summary:
      'Sun-ripened Alphonso mangoes, crisp Royal Gala apples, Valencia juicing oranges, ruby pomegranates, berries, and table grapes — size-calibrated and Brix-checked before dispatch.',
    highlights: [
      '9 active fruit lines packed daily in 4.5 kg–18 kg ventilated cartons',
      'Ripeness-staged for hotel breakfast buffets, pastry & juicing kitchens',
      'Live market rates quoted directly via WhatsApp per carton or pallet',
    ],
    ctaLabel: 'Browse 9 Fruit Lines',
    ctaTo: '/products?category=fruits',
    badgeColor: 'bg-[#FFF6DC] text-[#9A4E04]',
    icon: PackageCheck,
    iconColor: 'text-[#153A8A]',
    bgClass: 'bg-[#FFF9E8]',
  },
  {
    id: 'vegetables-collection',
    image: '/assets/editorial/hero-veg-calm.webp',
    alt: 'Overhead culinary arrangement of fresh heirloom vegetables, broccoli, and greens',
    pillTitle: 'Fresh Vegetables',
    title: 'Fresh Field & Hydrocooled Vegetables',
    subtitle: '9 Chilled & Bulk Lines',
    summary:
      'Hydrocooled broccoli crowns, conditioned Hass avocados, vine-ripened tomatoes, crisp Romaine hearts, tri-color bell peppers, and bulk root staples staged across calibrated cold zones.',
    highlights: [
      '0–2 °C leafy greens & brassicas; 4–7 °C conditioned vine & salad crops',
      'Packed in perforated crates, 20 kg bulk mesh sacks, or loose prep cartons',
      'Consistent morning bay dispatch for restaurants, caterers & supermarkets',
    ],
    ctaLabel: 'Browse 9 Vegetable Lines',
    ctaTo: '/products?category=vegetables',
    badgeColor: 'bg-[#E7F7ED] text-[#146C34]',
    icon: Sprout,
    iconColor: 'text-[#15803D]',
    bgClass: 'bg-[#EAF7EE]',
  },
  {
    id: 'harvest-mixed',
    image: '/assets/editorial/hero-harvest-calm.webp',
    alt: 'Fresh green cucumbers, golden tomatoes, and culinary herbs on natural wood',
    pillTitle: 'Crate & Carton Packs',
    title: 'Graded Crate & Carton Supply',
    subtitle: 'Mixed HoReCa & Retail Runs',
    summary:
      'Build combined fruit and vegetable orders across kg, Crate, Carton, and full Pallet formats — inspected manually prior to morning or evening receiving dock dispatch.',
    highlights: [
      'Consolidate 18+ fresh lines into a single WhatsApp Quote List',
      'Flexible wholesale MOQs tailored to commercial kitchens & retail shelves',
      'Direct rate confirmation with zero stale catalog tables',
    ],
    ctaLabel: 'Open Full 18-Item Catalog',
    ctaTo: '/products',
    badgeColor: 'bg-[#EEF3FB] text-[#153A8A]',
    icon: Truck,
    iconColor: 'text-[#153A8A]',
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

// Mobile centered card stack with back cards peeking off-left
const MOBILE_STACK_SLOTS = [
  { x: 0, y: 0, scale: 1, zIndex: 30, opacity: 1 },
  { x: -16, y: -12, scale: 0.95, zIndex: 20, opacity: 0.96 },
  { x: -32, y: -24, scale: 0.9, zIndex: 10, opacity: 0.9 },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const generalWaUrl = buildWhatsAppUrl(formatGeneralInquiryMessage());
  const [step, setStep] = useState(0);
  const [mouseHovered, setMouseHovered] = useState(false);

  // Mobile interactive deck state
  const [mobileIndex, setMobileIndex] = useState(0);
  const [droppingIdx, setDroppingIdx] = useState<number | null>(null);

  const [inspected, setInspected] = useState<{
    card: HeroCardData;
    originRect: OriginRect;
  } | null>(null);

  // Desktop auto-rotate every 2.4s (never stops on touch or scroll)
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

  const handleDesktopCardClick = (card: HeroCardData, e: MouseEvent<HTMLButtonElement>) => {
    setInspected({ card, originRect: rectFromEvent(e) });
  };

  const handleMobileDeckAdvance = () => {
    setDroppingIdx(mobileIndex);
    setMobileIndex((prev) => (prev + 1) % HERO_CARDS.length);
  };

  const originOffset = (() => {
    if (!inspected || typeof window === 'undefined') return { x: 0, y: 24 };
    const maxShiftX = Math.min(window.innerWidth * 0.24, 180);
    const maxShiftY = Math.min(window.innerHeight * 0.24, 160);
    const rawX =
      inspected.originRect.left + inspected.originRect.width / 2 - window.innerWidth / 2;
    const rawY =
      inspected.originRect.top + inspected.originRect.height / 2 - window.innerHeight / 2;
    return {
      x: Math.max(-maxShiftX, Math.min(maxShiftX, rawX * 0.6)),
      y: Math.max(-maxShiftY, Math.min(maxShiftY, rawY * 0.6)),
    };
  })();

  return (
    <section
      aria-label="Wholesale fresh produce overview"
      className="relative flex min-h-[100svh] items-center overflow-x-clip bg-gradient-to-b from-[#F6F9FF] via-white to-white pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Concise Heading + 2 Short Sentences + Ghost Scroll CTA + WhatsApp CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0B1E45] leading-[1.06]">
            Fresh Wholesale Produce, Packed Daily.
          </h1>

          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[#4A5E82]">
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
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#DCE4F0] bg-white/85 px-6 py-2.5 font-display text-sm font-bold text-[#0B1E45] transition-colors duration-200 hover:border-[#153A8A]/40 hover:bg-[#EEF3FB] cursor-pointer"
            >
              <span>Start Exploring</span>
              <ArrowDown className="h-4 w-4 text-[#153A8A]" aria-hidden="true" />
            </button>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wipe-cobalt inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-sm sm:text-base font-bold shadow-md"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Start WhatsApp Inquiry</span>
            </a>
          </div>
        </motion.div>

        {/* Right Desktop (md+): Rotating 3-Card Staggered Photo Collage */}
        <div className="hidden md:block lg:col-span-7">
          <div
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setMouseHovered(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setMouseHovered(false);
            }}
            className="relative mx-auto w-full max-w-[520px] h-[410px] lg:h-[440px]"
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
                  onClick={(e) => handleDesktopCardClick(card, e)}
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
                  className={`group absolute overflow-hidden rounded-3xl ${card.bgClass} text-left shadow-[0_20px_44px_rgba(11,30,69,0.16)] ring-4 ring-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#153A8A]`}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="h-full w-full object-cover object-center transform-gpu transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />

                  <div
                    className={`absolute rounded-2xl bg-white/95 px-3 py-2 backdrop-blur-sm shadow-sm ${
                      isMain
                        ? 'bottom-3.5 left-3.5 max-w-[82%]'
                        : isBackRight
                          ? 'top-3 right-3 max-w-[82%]'
                          : 'inset-x-3 bottom-3'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1E45]">
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${card.iconColor}`} aria-hidden="true" />
                      <span
                        className={`truncate font-display font-extrabold ${
                          isMain ? 'text-sm' : 'text-[11px]'
                        }`}
                      >
                        {card.pillTitle}
                      </span>
                    </div>
                    {isMain && card.subtitle && (
                      <p className="mt-0.5 truncate text-xs font-semibold text-[#153A8A]">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile Only (< md): Centered Interactive Card Stack (Back cards peek off-left; tap cycles front down to back) */}
        <div className="md:hidden mt-4 flex flex-col items-center">
          <div
            className="relative ml-6 h-[350px] w-[276px]"
            aria-label="Tap card to cycle produce categories"
          >
            {HERO_CARDS.map((card, idx) => {
              const offset = (idx - mobileIndex + HERO_CARDS.length) % HERO_CARDS.length;
              const slot = MOBILE_STACK_SLOTS[offset];
              const isFront = offset === 0;
              const isDropping = droppingIdx === idx && offset === HERO_CARDS.length - 1;
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.id}
                  animate={
                    prefersReducedMotion
                      ? { x: slot.x, y: slot.y, scale: slot.scale, opacity: slot.opacity }
                      : isDropping
                        ? {
                            x: [0, 10, slot.x],
                            y: [0, 76, slot.y],
                            scale: [1, 0.93, slot.scale],
                            opacity: [1, 0.2, slot.opacity],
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
                  className={`absolute inset-0 overflow-hidden rounded-3xl ${card.bgClass} shadow-[0_20px_44px_rgba(11,30,69,0.2)] ring-4 ring-white`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isFront) handleMobileDeckAdvance();
                      else {
                        setDroppingIdx(mobileIndex);
                        setMobileIndex(idx);
                      }
                    }}
                    aria-label={
                      isFront
                        ? `Show next card after ${card.pillTitle}`
                        : `Bring ${card.pillTitle} to front`
                    }
                    className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#153A8A]"
                  >
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="h-full w-full object-cover object-center"
                    />
                  </button>

                  {isFront && (
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-white/95 px-3 py-2.5 backdrop-blur-sm shadow-md">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1E45]">
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${card.iconColor}`} aria-hidden="true" />
                          <span className="truncate font-display text-sm font-extrabold">
                            {card.pillTitle}
                          </span>
                        </div>
                        {card.subtitle && (
                          <p className="mt-0.5 truncate text-[11px] font-semibold text-[#153A8A]">
                            {card.subtitle}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspected({ card, originRect: rectFromEvent(e) });
                        }}
                        className="shrink-0 rounded-full bg-[#0B1E45] px-3 py-1.5 font-display text-[11px] font-bold text-white cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
          <p className="mt-3 text-xs font-semibold text-[#4A5E82]">
            Tap card to cycle ({mobileIndex + 1} / {HERO_CARDS.length})
          </p>
        </div>
      </div>

      {/* Category Detail Modal */}
      <AnimatePresence>
        {inspected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={inspected.card.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.22 }}
              onClick={() => setInspected(null)}
              className="fixed inset-0 bg-[#0B1E45]/55"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: originOffset.x, y: originOffset.y, scale: 0.82 }
              }
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: originOffset.x * 0.8, y: originOffset.y * 0.8, scale: 0.86 }
              }
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#DCE4F0]"
            >
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Close category overview"
                className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0B1E45] shadow-md border border-[#DCE4F0] hover:bg-[#EEF3FB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className={`h-48 sm:h-56 w-full overflow-hidden ${inspected.card.bgClass}`}>
                <img
                  src={inspected.card.image}
                  alt={inspected.card.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                {inspected.card.subtitle && (
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${inspected.card.badgeColor}`}
                  >
                    {inspected.card.subtitle}
                  </span>
                )}

                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0B1E45]">
                  {inspected.card.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E82]">
                  {inspected.card.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#DCE4F0] pt-4 text-xs sm:text-sm font-medium text-[#0B1E45]">
                  {inspected.card.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#153A8A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={inspected.card.ctaTo}
                    onClick={() => setInspected(null)}
                    className="btn-wipe-cobalt inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold shadow-sm"
                  >
                    <span>{inspected.card.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#DCE4F0] bg-[#F6F8FB] px-5 py-3 font-display text-sm font-bold text-[#0B1E45] hover:bg-[#EEF3FB]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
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
