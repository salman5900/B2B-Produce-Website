import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

const FACILITY_SLIDES = [
  {
    src: '/assets/editorial/storefront-shop158-clean.webp',
    title: 'Shop No. 158 · Al Aweer Market',
    caption: 'Block No. 4, Central Fruit & Vegetable Market, Dubai',
  },
  {
    src: '/assets/facility/pallet-racking-stock.webp',
    title: 'Multi-Tier Pallet Racking',
    caption: 'Bulk import apple and seasonal fruit cartons in cold storage',
  },
  {
    src: '/assets/facility/main-chilled-aisle.webp',
    title: 'Main Chilled Produce Aisle',
    caption: 'Export cartons of papaya, cantaloupe, citrus & apples',
  },
  {
    src: '/assets/facility/citrus-pears-aisle.webp',
    title: 'Citrus & Pear Pallet Bays',
    caption: 'High-volume citrus & pear lines in chilled bays',
  },
  {
    src: '/assets/facility/apple-cold-staging.webp',
    title: 'Cold-Room Apple Staging',
    caption: 'Stainless steel racking behind PVC chiller curtains',
  },
  {
    src: '/assets/facility/wrapped-apple-crates.webp',
    title: 'Wrapped Daily Order Crates',
    caption: 'Sorted produce prepared for morning kitchen dispatch',
  },
  {
    src: '/assets/facility/forklift-dispatch.webp',
    title: 'Pallet Loading & Dispatch',
    caption: 'Forklift staging for bulk pallet & catering orders',
  },
  {
    src: '/assets/facility/cold-bay-corridor.webp',
    title: 'Temperature-Controlled Corridor',
    caption: 'Insulated cold-room bays keeping produce crisp',
  },
] as const;

// Resting fan rotation & offset angles behind the front card
const STACK_POSE = [
  { rotate: 0, x: 0, y: 0, scale: 1, zIndex: 40, opacity: 1 },
  { rotate: -6, x: -18, y: 6, scale: 0.96, zIndex: 30, opacity: 0.97 },
  { rotate: 5, x: 16, y: 10, scale: 0.93, zIndex: 20, opacity: 0.94 },
  { rotate: -2.5, x: -8, y: 14, scale: 0.9, zIndex: 10, opacity: 0.88 },
  { rotate: 2, x: 6, y: 18, scale: 0.87, zIndex: 5, opacity: 0.7 },
] as const;

interface FacilityGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FacilityGalleryModal({ isOpen, onClose }: FacilityGalleryModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [order, setOrder] = useState<number[]>(() =>
    FACILITY_SLIDES.map((_, i) => i),
  );
  const [throwing, setThrowing] = useState<{ idx: number; dir: 1 | -1 } | null>(null);

  const cycleNext = useCallback(
    (dir: 1 | -1 = 1) => {
      if (throwing) return;
      const topIdx = order[0];
      setThrowing({ idx: topIdx, dir });
      window.setTimeout(() => {
        setOrder((prev) => [...prev.slice(1), prev[0]]);
        setThrowing(null);
      }, prefersReducedMotion ? 120 : 240);
    },
    [order, throwing, prefersReducedMotion],
  );

  const cyclePrev = useCallback(() => {
    if (throwing) return;
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }, [throwing]);

  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') cycleNext(1);
      if (event.key === 'ArrowLeft') cyclePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isOpen, onClose, cycleNext, cyclePrev]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -75 || info.velocity.x < -450) {
      cycleNext(-1);
    } else if (info.offset.x > 75 || info.velocity.x > 450) {
      cycleNext(1);
    }
  };

  const activeIdx = order[0];
  const activeSlide = FACILITY_SLIDES[activeIdx];
  const visibleOrder = order.slice(0, 5);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-label="Shop and Warehouse Facility Card Deck"
        >
          {/* Frosted Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.14 : 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D1E10]/70 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Top-right Close Button */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close facility card deck"
            className="fixed right-5 top-5 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[#16301B] shadow-lg hover:bg-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Interactive Fanned Card Stack */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-[440px] flex-col items-center"
          >
            <div className="relative h-[430px] w-[300px] sm:h-[490px] sm:w-[356px]">
              {/* Desktop Floating Left/Right Buttons */}
              <button
                type="button"
                onClick={cyclePrev}
                aria-label="Previous card"
                className="hidden sm:inline-flex absolute -left-16 top-1/2 -translate-y-1/2 z-50 h-12 w-12 items-center justify-center rounded-full bg-white/92 text-[#16301B] shadow-xl hover:bg-white hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => cycleNext(1)}
                aria-label="Next card"
                className="hidden sm:inline-flex absolute -right-16 top-1/2 -translate-y-1/2 z-50 h-12 w-12 items-center justify-center rounded-full bg-white/92 text-[#16301B] shadow-xl hover:bg-white hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {visibleOrder.map((slideIdx, stackPos) => {
                const slide = FACILITY_SLIDES[slideIdx];
                const pose = STACK_POSE[stackPos];
                const isFront = stackPos === 0;
                const isBeingThrown = throwing?.idx === slideIdx;

                return (
                  <motion.div
                    key={slideIdx}
                    drag={isFront && !prefersReducedMotion ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.8}
                    onDragEnd={isFront ? handleDragEnd : undefined}
                    onClick={isFront ? () => cycleNext(1) : undefined}
                    whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                    animate={
                      isBeingThrown
                        ? {
                            x: throwing.dir * 420,
                            y: 28,
                            rotate: throwing.dir * 22,
                            opacity: 0,
                            scale: 0.94,
                          }
                        : {
                            rotate: pose.rotate,
                            x: pose.x,
                            y: pose.y,
                            scale: pose.scale,
                            opacity: pose.opacity,
                          }
                    }
                    transition={
                      isBeingThrown
                        ? { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                    }
                    style={{ zIndex: isBeingThrown ? 45 : pose.zIndex }}
                    className={`absolute inset-0 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.42)] ring-1 ring-white/40 select-none ${
                      isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.title}
                      draggable={false}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm tabular-nums">
                        {slideIdx + 1} / {FACILITY_SLIDES.length}
                      </span>
                      <p className="mt-2 font-display text-lg font-extrabold leading-tight">
                        {slide.title}
                      </p>
                      <p className="mt-0.5 text-xs text-white/85">
                        {slide.caption}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Controls + Hint */}
            <div className="mt-10 flex items-center gap-4">
              <button
                type="button"
                onClick={cyclePrev}
                aria-label="Previous card"
                className="sm:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#16301B] shadow-md cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <p className="text-xs font-semibold tracking-wide text-white/85">
                {activeIdx + 1} / {FACILITY_SLIDES.length} ·{' '}
                <span className="sm:hidden">Swipe card or tap arrows</span>
                <span className="hidden sm:inline">Click, drag, or use arrows</span>
                {' · '}
                {activeSlide.title}
              </p>

              <button
                type="button"
                onClick={() => cycleNext(1)}
                aria-label="Next card"
                className="sm:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#16301B] shadow-md cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
