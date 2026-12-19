import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  formatQuoteListInquiry,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';
import { PACK_UNITS, type PackUnit } from '../../data/produce';

export function QuoteListDrawer() {
  const prefersReducedMotion = useReducedMotion();
  const {
    entries,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    updatePackUnit,
    removeItem,
    clearList,
  } = useQuoteList();
  const [buyerNote, setBuyerNote] = useState('');

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isDrawerOpen, closeDrawer]);

  const waUrl = buildWhatsAppUrl(formatQuoteListInquiry(entries, buyerNote));

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-[90] md:z-50 flex justify-start"
          role="dialog"
          aria-modal="true"
          aria-label="Wholesale Quote List"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.14 : 0.24 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#0F295C]/45 backdrop-blur-[3px] md:backdrop-blur-none md:bg-[#0F295C]/55"
            aria-hidden="true"
          />

          <motion.aside
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -16, scale: 0.86 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 28,
                    scale: 0.94,
                    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : { duration: 0.44, delay: 0.16, ease: [0.34, 1.25, 0.64, 1] }
            }
            style={{ transformOrigin: 'top center' }}
            className="fixed top-[5.25rem] inset-x-3 bottom-3 md:static md:inset-auto z-10 flex md:h-full md:w-full md:max-w-md flex-col rounded-3xl md:rounded-none border border-[#DBEAFE] md:border-y-0 md:border-l-0 md:border-r bg-white shadow-[0_24px_56px_rgba(15,41,92,0.22)] md:shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-[#DBEAFE] px-5 py-4 md:px-6 md:py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <h2 className="font-display text-lg font-extrabold text-[#0F295C]">
                  Quote List ({entries.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close Quote List"
                className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0F295C] hover:bg-[#DBEAFE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {entries.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0F295C]">
                  Your Quote List is empty
                </h3>
                <p className="mt-2 max-w-xs text-sm text-[#475569]">
                  Add Produce Items from the catalog to send one consolidated wholesale rate request on WhatsApp.
                </p>
                <Link
                  to="/products"
                  onClick={closeDrawer}
                  className="mt-6 rounded-full bg-[#2563EB] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#0F295C]"
                >
                  Browse 18 Produce Items
                </Link>
              </div>
            ) : (
              <>
                <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {entries.map(({ item, quantity, packUnit }) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 rounded-2xl border border-[#DBEAFE] bg-[#F8FBFF] p-3.5"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 border border-[#DBEAFE]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display text-sm font-bold text-[#0F295C] truncate">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from Quote List`}
                            onClick={() => removeItem(item.id)}
                            className="text-[#475569] hover:text-red-600 p-1 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#475569]">{item.origin}</p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#DBEAFE] bg-white">
                            <button
                              type="button"
                              aria-label={`Decrease quantity for ${item.name}`}
                              onClick={() => updateQuantity(item.id, Math.max(1, quantity - 5))}
                              className="p-1.5 text-[#0F295C] hover:bg-[#EFF6FF] rounded-l-lg cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-9 px-1.5 text-center text-xs font-bold text-[#0F295C] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity for ${item.name}`}
                              onClick={() => updateQuantity(item.id, quantity + 5)}
                              className="p-1.5 text-[#0F295C] hover:bg-[#EFF6FF] rounded-r-lg cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <label className="sr-only" htmlFor={`unit-${item.id}`}>
                            Pack Unit for {item.name}
                          </label>
                          <select
                            id={`unit-${item.id}`}
                            value={packUnit}
                            onChange={(e) =>
                              updatePackUnit(item.id, e.target.value as PackUnit)
                            }
                            className="rounded-lg border border-[#DBEAFE] bg-white px-2 py-1 text-xs font-semibold text-[#0F295C]"
                          >
                            {PACK_UNITS.map((unit) => (
                              <option key={unit} value={unit}>
                                {unit}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#DBEAFE] bg-[#F8FBFF] px-6 py-5 space-y-4">
                  <div>
                    <label
                      htmlFor="quote-buyer-note"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                    >
                      Business Name / Delivery Note (Optional)
                    </label>
                    <input
                      id="quote-buyer-note"
                      type="text"
                      value={buyerNote}
                      onChange={(e) => setBuyerNote(e.target.value)}
                      placeholder="e.g., Harbor Hotel Kitchen — Morning Delivery"
                      className="mt-1.5 w-full rounded-xl border border-[#DBEAFE] bg-white px-3.5 py-2.5 text-sm text-[#0F295C] placeholder:text-[#475569]/60"
                    />
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wipe-cobalt flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 font-display text-sm font-bold shadow-md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Consolidated WhatsApp Inquiry</span>
                  </a>

                  <button
                    type="button"
                    onClick={clearList}
                    className="w-full text-center text-xs font-semibold text-[#475569] hover:text-[#0F295C] cursor-pointer"
                  >
                    Clear Quote List
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
