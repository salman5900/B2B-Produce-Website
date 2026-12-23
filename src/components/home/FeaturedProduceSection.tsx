import { ArrowRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCE_ITEMS, type ProduceItem } from '../../data/produce';
import { RevealItem, ScrollBlurSection } from '../motion/ScrollBlurSection';
import { ProduceCard } from '../produce/ProduceCard';
import type { OriginRect } from '../produce/ProduceDetailModal';

interface FeaturedProduceSectionProps {
  selectedId?: string | null;
  modalOpen?: boolean;
  onInspectItem: (item: ProduceItem, rect: OriginRect) => void;
}

const AUTO_SPEED_PX_PER_SEC = -58;
const DRAG_MULTIPLIER = 1.25;
const FLING_GAIN = 0.95;
const MAX_FLING_PX_PER_SEC = 950;
const FRICTION = 0.94;
const DRAG_THRESHOLD_PX = 6;
const STALE_FLING_MS = 90;

/** Always maps x continuously into [-2*period, -period) so the 3-copy track never shows an edge or vanishes. */
function wrapOffset(value: number, period: number): number {
  if (period <= 0) return 0;
  return (((value % period) - period) % period) - period;
}

/**
 * Infinite bi-directional GPU-transform carousel (3 seamless copies).
 * - All DOM transforms happen exclusively inside rAF (zero fight with touchmove vsync).
 * - Exponential moving average velocity eliminates sticky stops on finger lift.
 * - Velocity is safely capped so flicks stay brisk, silky, and controllable.
 * - Uses touch-action: pan-y + overscroll-x-contain for native vertical scroll & no edge bounce.
 */
export function FeaturedProduceSection({
  selectedId,
  modalOpen = false,
  onInspectItem,
}: FeaturedProduceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const periodRef = useRef(0);
  const velocityRef = useRef(0);
  const hoverRef = useRef(false);
  const pausedRef = useRef(false);

  const dragRef = useRef<{
    active: boolean;
    horizontal: boolean | null;
    startX: number;
    startY: number;
    lastX: number;
    lastTs: number;
    vel: number;
    moved: boolean;
  }>({
    active: false,
    horizontal: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTs: 0,
    vel: 0,
    moved: false,
  });

  const featuredItems = useMemo(() => {
    const featured = PRODUCE_ITEMS.filter((item) => item.featured);
    return featured.length > 0 ? featured : PRODUCE_ITEMS.slice(0, 12);
  }, []);

  useEffect(() => {
    pausedRef.current = userPaused || modalOpen;
  }, [userPaused, modalOpen]);

  useLayoutEffect(() => {
    const w = copyRef.current?.offsetWidth ?? 0;
    if (w > 0) {
      periodRef.current = w;
      offsetRef.current = -w;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
    }
  }, [featuredItems.length]);

  useEffect(() => {
    let lastRenderedX = Number.NaN;
    const applyTransform = () => {
      const el = trackRef.current;
      const x = offsetRef.current;
      if (el && x !== lastRenderedX) {
        el.style.transform = `translate3d(${x}px, 0, 0)`;
        lastRenderedX = x;
      }
    };

    const measure = () => {
      const w = copyRef.current?.offsetWidth ?? 0;
      if (w > 0 && Math.abs(w - periodRef.current) > 0.5) {
        periodRef.current = w;
        offsetRef.current = wrapOffset(offsetRef.current, w);
        applyTransform();
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (copyRef.current) ro.observe(copyRef.current);

    let rafId = 0;
    let lastTs = performance.now();

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        lastTs = performance.now();
        velocityRef.current = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const tick = (now: number) => {
      // Clamp dt tightly so tab switches or route changes never cause a jump
      const dt = Math.min(0.032, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      const period = periodRef.current;

      if (period > 0) {
        if (!dragRef.current.active) {
          const hasInertia = Math.abs(velocityRef.current) > 4;
          if (hasInertia) {
            offsetRef.current += velocityRef.current * dt;
            velocityRef.current *= Math.pow(FRICTION, dt * 60);
            if (Math.abs(velocityRef.current) <= 4) velocityRef.current = 0;
          } else if (!pausedRef.current && !hoverRef.current && !prefersReducedMotion) {
            offsetRef.current += AUTO_SPEED_PX_PER_SEC * dt;
          }
          offsetRef.current = wrapOffset(offsetRef.current, period);
        }
        // Single vsync-synced GPU transform write for both drag and glide
        applyTransform();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
    };
  }, [prefersReducedMotion]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    velocityRef.current = 0;
    dragRef.current = {
      active: true,
      horizontal: null,
      startX: t.clientX,
      startY: t.clientY,
      lastX: t.clientX,
      lastTs: performance.now(),
      vel: 0,
      moved: false,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const t = e.touches[0];
    if (!drag.active || !t) return;

    const totalDx = t.clientX - drag.startX;
    const totalDy = t.clientY - drag.startY;

    if (drag.horizontal === null) {
      if (Math.abs(totalDx) < DRAG_THRESHOLD_PX && Math.abs(totalDy) < DRAG_THRESHOLD_PX) {
        return;
      }
      drag.horizontal = Math.abs(totalDx) >= Math.abs(totalDy);
      if (!drag.horizontal) {
        drag.active = false;
        return;
      }
      drag.lastX = t.clientX;
      drag.lastTs = performance.now();
      drag.moved = true;
      return;
    }

    const now = performance.now();
    const dx = t.clientX - drag.lastX;
    const dt = (now - drag.lastTs) / 1000;
    const scaledDx = dx * DRAG_MULTIPLIER;

    const period = periodRef.current;
    if (period > 0) {
      offsetRef.current = wrapOffset(offsetRef.current + scaledDx, period);
    }

    if (dt >= 0.004) {
      const instantVel = scaledDx / dt;
      drag.vel = drag.vel * 0.4 + instantVel * 0.6;
      drag.lastTs = now;
    }
    drag.lastX = t.clientX;
  };

  const handleTouchEnd = () => {
    const drag = dragRef.current;
    if (!drag.active && !drag.moved) return;

    const idleMs = performance.now() - drag.lastTs;
    if (drag.moved && idleMs < STALE_FLING_MS) {
      velocityRef.current = Math.max(
        -MAX_FLING_PX_PER_SEC,
        Math.min(MAX_FLING_PX_PER_SEC, drag.vel * FLING_GAIN),
      );
    } else {
      velocityRef.current = 0;
    }

    drag.active = false;
    drag.horizontal = null;
    drag.vel = 0;

    if (drag.moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <ScrollBlurSection
      id="featured-catalog"
      className="bg-gradient-to-b from-[#EEF7E1] via-[#E5F4D5] to-[#F6FBF0] py-18 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <RevealItem delay={0} className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B]">
            Featured Wholesale Produce
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#3E5C44]">
            Swipe left or right to browse, or tap any item to inspect wholesale details.
          </p>
        </RevealItem>

        <RevealItem delay={0.06} className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-pressed={userPaused}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#CBE5B0] bg-white px-4 py-2 font-display text-xs sm:text-sm font-bold text-[#16301B] shadow-xs transition-colors hover:bg-[#EEF7E1] cursor-pointer"
          >
            {userPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#457A4C]" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#457A4C]" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>

          <Link
            to="/products"
            className="btn-wipe-cobalt inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs sm:text-sm font-bold shadow-sm"
          >
            <span>Browse All Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </RevealItem>
      </div>

      {/* Seamless 3-copy bi-directional GPU carousel (impossible to vanish on fast swipe) */}
      <RevealItem delay={0.1} y={14} className="relative mt-10 w-full py-3">
        <div
          aria-label="Featured produce scrolling carousel"
          className="relative w-full overflow-hidden touch-pan-y overscroll-x-contain select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onClickCapture={handleClickCapture}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') hoverRef.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') hoverRef.current = false;
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-20 bg-gradient-to-r from-[#E5F4D5] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-20 bg-gradient-to-l from-[#E5F4D5] to-transparent"
          />

          <div
            ref={trackRef}
            className="flex flex-row flex-nowrap w-max will-change-transform backface-hidden"
          >
            {[0, 1, 2].map((dupIndex) => (
              <div
                key={dupIndex}
                ref={dupIndex === 0 ? copyRef : undefined}
                aria-hidden={dupIndex !== 1 || undefined}
                className="flex shrink-0 flex-row flex-nowrap items-stretch gap-5 pr-5 backface-hidden"
              >
                {featuredItems.map((item) => (
                  <div
                    key={`${dupIndex}-${item.id}`}
                    className="w-[276px] sm:w-[308px] shrink-0 backface-hidden [contain:layout_style]"
                  >
                    <ProduceCard
                      item={item}
                      isSelected={selectedId === item.id}
                      headingAs={dupIndex === 1 ? 'h3' : 'p'}
                      eager
                      onInspect={onInspectItem}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </RevealItem>
    </ScrollBlurSection>
  );
}
