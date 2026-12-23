import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';

const NAV_LINKS = [
  { label: 'Home', to: '/', num: '01' },
  { label: 'Products', to: '/products', num: '02' },
  { label: 'About', to: '/about', num: '03' },
  { label: 'Contact', to: '/contact', num: '04' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { totalCount, isDrawerOpen, openDrawer, closeDrawer } = useQuoteList();
  const [scrollY, setScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pillExpanded = mobileOpen || isDrawerOpen;
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const leftPillRef = useRef<HTMLDivElement>(null);
  const rightPillRef = useRef<HTMLDivElement>(null);
  const [pillMetrics, setPillMetrics] = useState<{ barW: number; leftW: number; rightW: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const barW = mobileBarRef.current?.offsetWidth;
      const leftW = leftPillRef.current?.offsetWidth;
      const rightW = rightPillRef.current?.offsetWidth;
      if (!barW || !leftW || !rightW) return;
      setPillMetrics((prev) =>
        prev && prev.barW === barW && prev.leftW === leftW && prev.rightW === rightW
          ? prev
          : { barW, leftW, rightW }
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (mobileBarRef.current) ro.observe(mobileBarRef.current);
    if (leftPillRef.current) ro.observe(leftPillRef.current);
    if (rightPillRef.current) ro.observe(rightPillRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [totalCount]);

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
      if (e.key === 'Escape') {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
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
      {/* Desktop Progressive Bottom-Fading Optical Refraction Backdrop */}
      <div
        aria-hidden="true"
        className={`hidden md:block nav-refraction-shell transition-opacity duration-300 ${
          showRefraction ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="nav-refraction-layer nav-refraction-tint-light" />
        <div className="nav-refraction-layer nav-refraction-layer-1" />
        <div className="nav-refraction-layer nav-refraction-layer-2" />
        <div className="nav-refraction-layer nav-refraction-layer-3" />
      </div>

      {/* Desktop & Tablet Header */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-50 h-20">
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link
            to="/"
            className="flex min-h-11 items-center gap-2.5 rounded-md pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#457A4C]"
          >
            <img
              src="/assets/brand/kn-emblem.webp"
              alt={BUSINESS_CONFIG.legalName}
              width={48}
              height={35}
              loading="eager"
              fetchPriority="high"
              className="h-9 sm:h-10 w-auto drop-shadow-[0_2px_6px_rgba(22,48,27,0.16)]"
            />
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#16301B]">
              {BUSINESS_CONFIG.brandShort}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex absolute left-1/2 -translate-x-1/2 items-center md:gap-6 lg:gap-7 xl:gap-10"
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
                      ? 'text-[#457A4C] after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:bg-[#457A4C]'
                      : 'text-[#16301B]/85 hover:text-[#457A4C]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open Quote List (${totalCount} items)`}
              className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF7E1] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#16301B] transition-colors duration-200 hover:bg-[#DCEFC4] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Quote List</span>
              {totalCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#059669] px-1.5 text-[11px] font-bold text-white tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#457A4C] px-4 xl:px-5 py-2 font-display text-xs sm:text-sm font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#16301B] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">WhatsApp Inquiry</span>
              <span className="xl:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Split Sticky Pills -> Extend & Connect into One Pill on Open */}
      <div className="md:hidden fixed top-4 inset-x-4 z-[100]">
        <div
          ref={mobileBarRef}
          className="relative flex h-14 w-full items-center justify-between"
        >
          {/* Left Pill Shell extending rightward toward center */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              width: pillExpanded
                ? Math.ceil((pillMetrics?.barW ?? 360) / 2) + 18
                : (pillMetrics?.leftW ?? 'auto'),
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : pillExpanded
                  ? { duration: 0.4, ease: [0.32, 1.15, 0.6, 1] }
                  : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-[#CBE5B0] bg-white/94 shadow-[0_8px_24px_rgba(22,48,27,0.1)] backdrop-blur-xl"
          />

          {/* Right Pill Shell extending leftward toward center */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              width: pillExpanded
                ? Math.ceil((pillMetrics?.barW ?? 360) / 2) + 18
                : (pillMetrics?.rightW ?? 'auto'),
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : pillExpanded
                  ? { duration: 0.4, ease: [0.32, 1.15, 0.6, 1] }
                  : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            className="pointer-events-none absolute inset-y-0 right-0 rounded-full border border-[#CBE5B0] bg-white/94 shadow-[0_8px_24px_rgba(22,48,27,0.1)] backdrop-blur-xl"
          />

          {/* Unified Seamless Pill Frame once both sides connect */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: pillExpanded ? 1 : 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.16,
              delay: pillExpanded && !prefersReducedMotion ? 0.2 : 0,
            }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#CBE5B0] bg-white/98 shadow-[0_14px_34px_rgba(22,48,27,0.16)] backdrop-blur-xl"
          />

          {/* Left Sticky Logo Content */}
          <div
            ref={leftPillRef}
            className="relative z-10 flex h-14 items-center rounded-full px-3"
          >
            <Link
              to="/"
              onClick={() => {
                setMobileOpen(false);
                closeDrawer();
              }}
              className="flex min-h-11 items-center gap-2 pr-1 rounded-full focus-visible:outline-2 focus-visible:outline-[#457A4C]"
            >
              <motion.img
                src="/assets/brand/kn-emblem.webp"
                alt={BUSINESS_CONFIG.legalName}
                width={36}
                height={26}
                loading="eager"
                fetchPriority="high"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: pillExpanded ? 10 : 0, scale: pillExpanded ? 1.05 : 1 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-7 w-auto"
              />
              <span className="font-display text-sm font-extrabold tracking-tight text-[#16301B] whitespace-nowrap">
                {BUSINESS_CONFIG.brandShort}
              </span>
            </Link>
          </div>

          {/* Right Action Content (Quote List + Morphing Menu/Close Button) */}
          <div
            ref={rightPillRef}
            className="relative z-10 flex h-14 items-center gap-1.5 rounded-full p-1.5"
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (isDrawerOpen) {
                  closeDrawer();
                } else {
                  openDrawer();
                }
              }}
              aria-label={
                isDrawerOpen
                  ? 'Close Quote List'
                  : `Open Quote List (${totalCount} items)`
              }
              aria-pressed={isDrawerOpen}
              className={`relative inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full px-2.5 transition-colors cursor-pointer ${
                isDrawerOpen
                  ? 'bg-[#457A4C] text-white'
                  : 'bg-[#EEF7E1] text-[#16301B] hover:bg-[#DCEFC4]'
              }`}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#059669] px-1 text-[10px] font-bold text-white tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              ref={mobileToggleRef}
              id="mobileMenuToggle"
              type="button"
              onClick={() => {
                if (isDrawerOpen) {
                  closeDrawer();
                } else {
                  setMobileOpen((prev) => !prev);
                }
              }}
              aria-expanded={pillExpanded}
              aria-controls={isDrawerOpen ? undefined : 'mobile-menu-overlay'}
              aria-label={
                isDrawerOpen
                  ? 'Close Quote List'
                  : mobileOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#457A4C] text-white transition-colors hover:bg-[#35613B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#457A4C]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <motion.line
                  x1="2"
                  y1="5"
                  x2="14"
                  y2="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={false}
                  style={{ transformOrigin: '8px 5px' }}
                  animate={pillExpanded ? { y: 3, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.24, ease: [0.42, 0, 0.58, 1] }}
                />
                <motion.line
                  x1="2"
                  y1="8"
                  x2="14"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ opacity: pillExpanded ? 0 : 1 }}
                  transition={{ duration: 0.14 }}
                />
                <motion.line
                  x1="2"
                  y1="11"
                  x2="14"
                  y2="11"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={false}
                  style={{ transformOrigin: '8px 11px' }}
                  animate={pillExpanded ? { y: -3, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.24, ease: [0.42, 0, 0.58, 1] }}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay & Floating Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[90] md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#16301B]/45 backdrop-blur-[3px]"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, scale: 0.85 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -8,
                      scale: 0.92,
                      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.14 }
                  : { duration: 0.44, delay: 0.16, ease: [0.34, 1.25, 0.64, 1] }
              }
              style={{ transformOrigin: 'top center' }}
              className="fixed top-[5.25rem] inset-x-4 mx-auto max-w-md rounded-2xl border border-[#CBE5B0] bg-white p-2 shadow-[0_24px_56px_rgba(22,48,27,0.2)]"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, transition: { duration: 0.1 } }
                    }
                    transition={{
                      duration: 0.26,
                      delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={idx > 0 ? 'border-t border-[#CBE5B0]' : ''}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex min-h-12 items-center justify-between px-4 py-3 font-display text-base font-bold transition-colors ${
                          idx === 0 ? 'rounded-t-xl' : ''
                        } ${idx === NAV_LINKS.length - 1 ? 'rounded-b-xl' : ''} ${
                          isActive
                            ? 'bg-[#EEF7E1] text-[#457A4C]'
                            : 'text-[#16301B] hover:bg-[#F6FBF0] hover:text-[#457A4C]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs font-semibold tabular-nums text-[#3E5C44] group-hover:text-[#457A4C]">
                        {item.num}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-2 border-t border-[#CBE5B0] pt-2.5 px-1 pb-1">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wipe-cobalt flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-bold shadow-xs"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
