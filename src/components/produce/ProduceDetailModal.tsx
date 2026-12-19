import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  Snowflake,
  Thermometer,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import {
  buildWhatsAppUrl,
  formatSingleItemInquiry,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';
import { PACK_UNITS, type PackUnit, type ProduceItem } from '../../data/produce';

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function rectFromEvent(event: MouseEvent<HTMLElement>): OriginRect {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

const CUTOUT_IMAGES = new Set([
  '/assets/produce/red-gala-apple.webp',
  '/assets/produce/hass-avocado.webp',
  '/assets/produce/cavendish-banana.webp',
  '/assets/produce/green-grapes.webp',
  '/assets/produce/green-kiwi.webp',
  '/assets/produce/valencia-orange.webp',
  '/assets/produce/alphonso-mango.webp',
  '/assets/produce/sweet-pineapple.webp',
  '/assets/produce/ruby-pomegranate.webp',
  '/assets/produce/fresh-strawberry.webp',
  '/assets/produce/red-onion.webp',
  '/assets/produce/fresh-carrot.webp',
  '/assets/produce/hero-tri-peppers.webp',
  '/assets/produce/bell-pepper.webp',
  '/assets/produce/vine-tomato.webp',
  '/assets/produce/dutch-cucumber.webp',
  '/assets/produce/purple-eggplant.webp',
  '/assets/produce/crisp-romaine.webp',
  '/assets/produce/emerald-broccoli.webp',
]);

interface ProduceDetailModalProps {
  item: ProduceItem | null;
  originRect: OriginRect | null;
  onClose: () => void;
}

export function ProduceDetailModal({
  item,
  originRect,
  onClose,
}: ProduceDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const { addItem, isInList, openDrawer } = useQuoteList();
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [packUnit, setPackUnit] = useState<PackUnit>('Carton');
  const [quantity, setQuantity] = useState(15);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [variantIdx, setVariantIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  const variants = useMemo(() => {
    if (!item) return [];
    if (item.variantItems && item.variantItems.length > 0) return item.variantItems;
    return [];
  }, [item]);

  const hasVariants = variants.length > 1;
  const activeVariant = hasVariants ? variants[variantIdx] ?? variants[0] : null;

  const displayName = activeVariant?.name ?? item?.name ?? '';
  const displayOrigin = activeVariant?.origin ?? item?.origin ?? '';
  const displayGrade = activeVariant?.grade ?? item?.grade ?? '';
  const displaySummary = activeVariant?.summary ?? item?.summary ?? '';
  const displayImage = activeVariant?.image ?? item?.image ?? '';
  const isFullBleed = !CUTOUT_IMAGES.has(displayImage);

  useEffect(() => {
    if (!item) return;
    setPackUnit(item.defaultPackUnit);
    setQuantity(item.moqNumeric);
    setAddedFeedback(false);
    setVariantIdx(0);
    setSlideDir(1);
  }, [item]);

  const stepVariant = useCallback(
    (dir: 1 | -1) => {
      if (!hasVariants) return;
      setSlideDir(dir);
      setVariantIdx((prev) => (prev + dir + variants.length) % variants.length);
    },
    [hasVariants, variants.length],
  );

  const selectVariant = (idx: number) => {
    if (idx === variantIdx) return;
    setSlideDir(idx > variantIdx ? 1 : -1);
    setVariantIdx(idx);
  };

  useEffect(() => {
    if (!item) return;

    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') stepVariant(1);
      if (event.key === 'ArrowLeft') stepVariant(-1);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [item, onClose, stepVariant]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasVariants || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      stepVariant(dx < 0 ? 1 : -1);
    }
  };

  const originOffset = (() => {
    if (prefersReducedMotion || typeof window === 'undefined' || !originRect) {
      return { x: 0, y: prefersReducedMotion ? 0 : 12 };
    }
    const rawX = originRect.left + originRect.width / 2 - window.innerWidth / 2;
    const rawY = originRect.top + originRect.height / 2 - window.innerHeight / 2;
    return {
      x: Math.max(-24, Math.min(24, rawX * 0.08)),
      y: Math.max(-20, Math.min(20, rawY * 0.08)),
    };
  })();

  const isFruit = item?.category === 'fruits';
  const isEgg = item?.category === 'eggs';

  const inquiryItem: ProduceItem | null = item
    ? {
        ...item,
        name: displayName,
        origin: displayOrigin,
        grade: displayGrade,
        summary: displaySummary,
        image: displayImage,
      }
    : null;

  return (
    <AnimatePresence>
      {item && inquiryItem && (
        <div
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center pt-[5.25rem] pb-4 px-3.5 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${displayName} wholesale specifications`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.14 : 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#16301B]/60"
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: originOffset.x, y: originOffset.y, scale: 0.94 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: originOffset.x * 0.6,
                    y: originOffset.y * 0.6,
                    scale: 0.95,
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0.14 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="no-scrollbar transform-gpu relative z-10 max-h-[calc(100dvh-6.25rem)] md:max-h-[90vh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-xl border border-[#CBE5B0]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#16301B] shadow-md border border-[#CBE5B0] hover:bg-[#EEF7E1] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-12">
              {/* Left Produce Stage (Swipeable & Arrow-Navigable when variants exist) */}
              <div
                className={`relative md:col-span-5 flex flex-col items-center justify-center p-6 sm:p-7 overflow-hidden ${
                  isFruit
                    ? 'bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]'
                    : isEgg
                      ? 'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]'
                      : 'bg-gradient-to-br from-[#ECFDF5] to-[#A7F3D0]'
                }`}
              >
                {hasVariants && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepVariant(-1)}
                      aria-label="Previous variant"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#16301B] shadow-md border border-[#CBE5B0] hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepVariant(1)}
                      aria-label="Next variant"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#16301B] shadow-md border border-[#CBE5B0] hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${item.id}-img-${variantIdx}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: slideDir * 44 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: slideDir * -44 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full items-center justify-center"
                  >
                    <img
                      src={displayImage}
                      alt={displayName}
                      decoding="async"
                      className={
                        isFullBleed
                          ? 'h-56 w-full rounded-2xl object-cover shadow-md'
                          : 'max-h-56 w-auto object-contain'
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${
                      isFruit ? 'bg-[#D97706]' : isEgg ? 'bg-[#B45309]' : 'bg-[#059669]'
                    }`}
                  >
                    {isFruit ? 'Fresh Fruits' : isEgg ? 'Farm Fresh Eggs' : 'Fresh Vegetables'}
                  </span>
                  {hasVariants && (
                    <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-[#16301B] tabular-nums shadow-xs">
                      {variantIdx + 1} / {variants.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Wholesale Specs & Actions */}
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden">
                <div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${item.id}-meta-${variantIdx}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: slideDir * 28 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: slideDir * -28 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16301B] pr-10">
                        {displayName}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#3E5C44]">
                        {displaySummary}
                      </p>

                      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#CBE5B0] py-4 text-xs sm:text-sm">
                        <div>
                          <dt className="font-medium text-[#3E5C44]">Origin</dt>
                          <dd className="mt-0.5 font-semibold text-[#16301B]">
                            {displayOrigin}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-[#3E5C44]">Commercial Grade</dt>
                          <dd className="mt-0.5 font-semibold text-[#16301B]">
                            {displayGrade}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-[#3E5C44]">Seasonality</dt>
                          <dd className="mt-0.5 font-semibold text-[#16301B]">
                            {item.seasonality}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-[#3E5C44] inline-flex items-center gap-1">
                            {item.storageTemp.includes('Ambient') ? (
                              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            Cold Storage
                          </dt>
                          <dd className="mt-0.5 font-semibold text-[#16301B] tabular-nums">
                            {item.storageTemp}
                          </dd>
                        </div>
                      </dl>
                    </motion.div>
                  </AnimatePresence>

                  {hasVariants && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#3E5C44]">
                          Switch Variant ({variants.length})
                        </p>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => stepVariant(-1)}
                            aria-label="Previous variant"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#CBE5B0] bg-[#F6FBF0] text-[#16301B] hover:bg-[#DCEFC4] cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepVariant(1)}
                            aria-label="Next variant"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#CBE5B0] bg-[#F6FBF0] text-[#16301B] hover:bg-[#DCEFC4] cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
                        {variants.map((variant, idx) => (
                          <button
                            key={`${variant.name}-${idx}`}
                            type="button"
                            onClick={() => selectVariant(idx)}
                            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              idx === variantIdx
                                ? 'bg-[#16301B] text-white'
                                : 'border border-[#CBE5B0] bg-[#F6FBF0] text-[#16301B] hover:bg-[#EEF7E1]'
                            }`}
                          >
                            {variant.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pack Unit & Volume Selector */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#3E5C44]">
                        Pack Unit
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {PACK_UNITS.map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => setPackUnit(unit)}
                            className={`min-h-9 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              packUnit === unit
                                ? 'bg-[#16301B] text-white'
                                : 'bg-[#EEF7E1] text-[#16301B] hover:bg-[#CBE5B0]'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#3E5C44]">
                        Quantity
                      </span>
                      <div className="mt-2 inline-flex items-center rounded-full border border-[#CBE5B0] bg-[#F6FBF0] p-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#16301B] hover:bg-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-12 text-center text-sm font-bold text-[#16301B] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQuantity((q) => q + 5)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#16301B] hover:bg-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing note + Dual Flow Actions */}
                <div className="space-y-3 pt-1">
                  <p className="text-xs font-medium text-[#3E5C44]">
                    Daily Market Rate — Quoted live upon WhatsApp Inquiry
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        formatSingleItemInquiry(inquiryItem, quantity, packUnit),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wipe-tangerine inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold shadow-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Inquiry</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        addItem(inquiryItem, quantity, packUnit);
                        setAddedFeedback(true);
                        window.setTimeout(() => setAddedFeedback(false), 1800);
                      }}
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-5 py-3 font-display text-sm font-bold text-[#16301B] transition-colors hover:bg-[#CBE5B0] cursor-pointer"
                    >
                      {addedFeedback || isInList(item.id) ? (
                        <>
                          <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                          <span>{addedFeedback ? 'Added!' : 'Update Quote'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add to Quote</span>
                        </>
                      )}
                    </button>
                  </div>

                  {addedFeedback && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        openDrawer();
                      }}
                      className="w-full text-center text-xs font-bold text-[#457A4C] hover:text-[#16301B] underline underline-offset-4 cursor-pointer"
                    >
                      Open Quote List to review &amp; send consolidated inquiry
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
