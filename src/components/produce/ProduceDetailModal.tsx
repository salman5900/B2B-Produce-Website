import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, MessageCircle, Minus, Plus, Snowflake, Thermometer, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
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

  const [packUnit, setPackUnit] = useState<PackUnit>('Carton');
  const [quantity, setQuantity] = useState(15);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!item) return;
    setPackUnit(item.defaultPackUnit);
    setQuantity(item.moqNumeric);
    setAddedFeedback(false);
  }, [item]);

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
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [item, onClose]);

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

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center pt-[5.25rem] pb-4 px-3.5 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.name} wholesale specifications`}
        >
          {/* Lightweight translucent scrim (no full-screen animated backdrop-blur) */}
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
            className="no-scrollbar transform-gpu will-change-transform relative z-10 max-h-[calc(100dvh-6.25rem)] md:max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-xl border border-[#CBE5B0]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#16301B] shadow-md border border-[#CBE5B0] hover:bg-[#EEF7E1] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-12">
              {/* Left Produce Stage */}
              <div
                className={`md:col-span-5 flex flex-col items-center justify-center p-7 ${
                  isFruit
                    ? 'bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]'
                    : isEgg
                      ? 'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]'
                      : 'bg-gradient-to-br from-[#ECFDF5] to-[#A7F3D0]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  decoding="async"
                  className={
                    item.image.includes('navel-orange') ||
                    item.image.includes('farm-fresh-eggs') ||
                    item.image.includes('green-apple') ||
                    item.image.includes('coconut') ||
                    item.image.includes('lemon-lime') ||
                    item.image.includes('green-lime') ||
                    item.image.includes('grapefruit') ||
                    item.image.includes('watermelon') ||
                    item.image.includes('potato') ||
                    item.image.includes('mushrooms') ||
                    item.image.includes('ginger-garlic') ||
                    item.image.includes('cauliflower') ||
                    item.image.includes('sweet-corn') ||
                    item.image.includes('papaya') ||
                    item.image.includes('cantaloupe') ||
                    item.image.includes('fresh-herbs') ||
                    item.image.includes('beetroot') ||
                    item.image.includes('dragon-fruit') ||
                    item.image.includes('figs') ||
                    item.image.includes('red-grapes') ||
                    item.image.includes('mandarin') ||
                    item.image.includes('cherry-tomato')
                      ? 'h-56 w-full rounded-2xl object-cover shadow-md'
                      : 'max-h-56 w-auto object-contain'
                  }
                />
                <span
                  className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${
                    isFruit ? 'bg-[#D97706]' : isEgg ? 'bg-[#B45309]' : 'bg-[#059669]'
                  }`}
                >
                  {isFruit ? 'Fresh Fruits' : isEgg ? 'Farm Fresh Eggs' : 'Fresh Vegetables'}
                </span>
              </div>

              {/* Right Wholesale Specs & Actions */}
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16301B] pr-8">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E5C44]">
                    {item.summary}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#CBE5B0] py-4 text-xs sm:text-sm">
                    <div>
                      <dt className="font-medium text-[#3E5C44]">Origin</dt>
                      <dd className="mt-0.5 font-semibold text-[#16301B]">{item.origin}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#3E5C44]">Commercial Grade</dt>
                      <dd className="mt-0.5 font-semibold text-[#16301B]">{item.grade}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#3E5C44]">Seasonality</dt>
                      <dd className="mt-0.5 font-semibold text-[#16301B]">{item.seasonality}</dd>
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
                      <dd className="mt-0.5 font-semibold text-[#16301B] tabular-nums">{item.storageTemp}</dd>
                    </div>
                  </dl>

                  {item.variations && item.variations.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#3E5C44]">
                        Available Variations
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.variations.map((variant) => (
                          <span
                            key={variant}
                            className="rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-3 py-1 text-xs font-semibold text-[#16301B]"
                          >
                            {variant}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pack Unit & Volume Selector */}
                  <div className="mt-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#3E5C44]">
                          Pack Unit
                        </span>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {PACK_UNITS.map((unit) => (
                            <button
                              key={unit}
                              type="button"
                              onClick={() => setPackUnit(unit)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                                packUnit === unit
                                  ? 'bg-[#16301B] text-white'
                                  : 'bg-[#F6FBF0] text-[#16301B] hover:bg-[#CBE5B0]'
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
                        <div className="mt-1.5 inline-flex items-center rounded-lg border border-[#CBE5B0] bg-[#F6FBF0]">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                            className="p-2 text-[#16301B] hover:bg-[#CBE5B0] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-12 px-2 text-center text-sm font-bold text-[#16301B] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQuantity((q) => q + 5)}
                            className="p-2 text-[#16301B] hover:bg-[#CBE5B0] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-medium text-[#3E5C44]">
                      Daily Market Rate — Quoted live upon WhatsApp Inquiry
                    </p>
                  </div>
                </div>

                {/* Primary & Secondary Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      formatSingleItemInquiry(item, quantity, packUnit),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wipe-cobalt inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 font-display text-sm font-bold shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Inquiry</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(item, quantity, packUnit);
                      setAddedFeedback(true);
                    }}
                    className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-3 font-display text-sm font-bold transition-colors cursor-pointer ${
                      addedFeedback || isInList(item.id)
                        ? 'border-[#10B981] bg-[#E7F7ED] text-[#146C34]'
                        : 'border-[#CBE5B0] bg-[#F6FBF0] text-[#16301B] hover:bg-[#CBE5B0]'
                    }`}
                  >
                    {(addedFeedback || isInList(item.id)) && (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {addedFeedback
                        ? 'Added to Quote'
                        : isInList(item.id)
                          ? 'Update Quote'
                          : 'Add to Quote'}
                    </span>
                  </button>
                </div>

                {addedFeedback && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openDrawer();
                    }}
                    className="self-end text-xs font-bold text-[#457A4C] underline underline-offset-4 hover:text-[#16301B] cursor-pointer"
                  >
                    Review Quote List & Send Consolidated Inquiry →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
