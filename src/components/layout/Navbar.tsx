import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { totalCount, openDrawer } = useQuoteList();
  const [scrollY, setScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrollY(window.scrollY);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const showRefraction = scrollY > 12;
  const generalWaUrl = buildWhatsAppUrl(formatGeneralInquiryMessage());

  return (
    <>
      {/* Progressive bottom-fading optical refraction backdrop */}
      <div
        aria-hidden="true"
        className={`nav-refraction-shell transition-opacity duration-300 ${
          showRefraction ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="nav-refraction-layer nav-refraction-tint-light" />
        <div className="nav-refraction-layer nav-refraction-layer-1" />
        <div className="nav-refraction-layer nav-refraction-layer-2" />
        <div className="nav-refraction-layer nav-refraction-layer-3" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 h-20">
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Cleaned Transparent Emblem + Short Wordmark */}
          <Link
            to="/"
            className="flex min-h-11 items-center gap-2.5 rounded-md pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#153A8A]"
          >
            <img
              src="/assets/brand/kn-emblem.webp"
              alt={BUSINESS_CONFIG.legalName}
              width={48}
              height={35}
              className="h-9 sm:h-10 w-auto drop-shadow-[0_2px_6px_rgba(11,30,69,0.16)]"
            />
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0B1E45]">
              {BUSINESS_CONFIG.brandShort}
            </span>
          </Link>

          {/* True Viewport Center: Navigation Links (Desktop & Tablet) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center md:gap-6 lg:gap-7 xl:gap-10"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'inline-flex min-h-11 items-center font-display text-sm xl:text-[15px] font-bold tracking-wide transition-colors duration-200 relative whitespace-nowrap',
                    isActive
                      ? 'text-[#153A8A] after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:bg-[#153A8A]'
                      : 'text-[#0B1E45]/85 hover:text-[#153A8A]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Quote List Button + WhatsApp Inquiry CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open Quote List (${totalCount} items)`}
              className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF3FB] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B1E45] transition-colors duration-200 hover:bg-[#DCE6F7] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Quote List</span>
              {totalCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#15803D] px-1.5 text-[11px] font-bold text-white tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-11 items-center gap-2 rounded-full bg-[#153A8A] px-4 xl:px-5 py-2 font-display text-xs sm:text-sm font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#0B1E45] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">WhatsApp Inquiry</span>
              <span className="xl:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF3FB] text-[#0B1E45] transition-colors hover:bg-[#DCE6F7] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Left Slide-In Navigation Drawer (4-button stack animating cleanly from left) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-start md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B1E45]/55"
              aria-hidden="true"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: '0%' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={{
                duration: prefersReducedMotion ? 0.14 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between bg-white shadow-2xl border-r border-[#DCE4F0]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DCE4F0] px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/brand/kn-emblem.webp"
                      alt={BUSINESS_CONFIG.legalName}
                      width={40}
                      height={30}
                      className="h-8 w-auto"
                    />
                    <span className="font-display text-lg font-extrabold text-[#0B1E45]">
                      {BUSINESS_CONFIG.brandShort}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F8FB] text-[#0B1E45] hover:bg-[#DCE4F0] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Clean 4-Button Navigation Stack */}
                <nav
                  aria-label="Mobile navigation"
                  className="grid grid-cols-1 gap-2.5 p-5"
                >
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 font-display text-base font-bold transition-colors ${
                          isActive
                            ? 'border-[#153A8A]/25 bg-[#EEF3FB] text-[#153A8A]'
                            : 'border-[#DCE4F0] bg-[#F6F8FB] text-[#0B1E45] hover:bg-[#EEF3FB]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#DCE4F0] bg-[#F6F8FB] p-5 space-y-3">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wipe-cobalt flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold shadow-md"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
                <p className="text-center text-xs text-[#4A5E82]">
                  {BUSINESS_CONFIG.dispatchHours}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
