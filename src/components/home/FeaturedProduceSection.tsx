import { ArrowRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATALOG_STATS, PRODUCE_ITEMS, type ProduceItem } from '../../data/produce';
import { RevealItem, ScrollBlurSection } from '../motion/ScrollBlurSection';
import { ProduceCard } from '../produce/ProduceCard';
import type { OriginRect } from '../produce/ProduceDetailModal';

interface FeaturedProduceSectionProps {
  selectedId?: string | null;
  modalOpen?: boolean;
  onInspectItem: (item: ProduceItem, rect: OriginRect) => void;
}

export function FeaturedProduceSection({
  selectedId,
  modalOpen = false,
  onInspectItem,
}: FeaturedProduceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const isTouchingRef = useRef(false);
  const isMouseHoverRef = useRef(false);
  const touchResumeTimerRef = useRef<number | null>(null);

  const featuredItems = useMemo(() => {
    const featured = PRODUCE_ITEMS.filter((item) => item.featured);
    return featured.length > 0 ? featured : PRODUCE_ITEMS.slice(0, 10);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || prefersReducedMotion) return;

    // Seed slightly ahead of 0 so user can immediately swipe right or left without hitting 0 wall
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0 && el.scrollLeft === 0) {
      el.scrollLeft = 24;
      posRef.current = 24;
    }

    let rafId = 0;
    let lastTs = performance.now();
    const SPEED_PX_PER_SEC = 48;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const paused =
        isTouchingRef.current ||
        isMouseHoverRef.current ||
        userPaused ||
        modalOpen;

      if (!paused) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          posRef.current += SPEED_PX_PER_SEC * dt;
          if (posRef.current >= half) {
            posRef.current -= half;
          }
          el.scrollLeft = posRef.current;
        }
      } else {
        posRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (touchResumeTimerRef.current) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, [prefersReducedMotion, userPaused, modalOpen]);

  const handleTouchStart = () => {
    if (touchResumeTimerRef.current) {
      window.clearTimeout(touchResumeTimerRef.current);
      touchResumeTimerRef.current = null;
    }
    isTouchingRef.current = true;
    if (scrollerRef.current) {
      posRef.current = scrollerRef.current.scrollLeft;
    }
  };

  const handleTouchEnd = () => {
    if (touchResumeTimerRef.current) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    touchResumeTimerRef.current = window.setTimeout(() => {
      if (scrollerRef.current) {
        posRef.current = scrollerRef.current.scrollLeft;
      }
      isTouchingRef.current = false;
    }, 350);
  };

  const handleManualScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;

    if (el.scrollLeft >= half) {
      el.scrollLeft -= half;
    } else if (el.scrollLeft <= 1 && isTouchingRef.current) {
      el.scrollLeft += half;
    }
    posRef.current = el.scrollLeft;
  };

  return (
    <ScrollBlurSection
      id="featured-catalog"
      className="bg-gradient-to-b from-[#EEF7E1] via-[#E5F4D5] to-[#F6FBF0] py-18 sm:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <RevealItem delay={0} className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B]">
            Featured Wholesale Produce
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#3E5C44]">
            Swipe or hover any item to inspect specifications, or add lines directly to your Quote List.
          </p>
        </RevealItem>

        <RevealItem delay={0.06} className="flex flex-wrap items-center gap-3">
          {/* Compact Pause/Resume Control (Desktop & Mobile) */}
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
            <span>Browse All {CATALOG_STATS.total} Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </RevealItem>
      </div>

      {/* Wide 1D Infinite Horizontal Carousel supporting touch swipe & desktop hover-pause */}
      <RevealItem delay={0.1} y={14} className="relative mt-10 w-full py-3">
        <div aria-label="Featured produce scrolling carousel">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-20 bg-gradient-to-r from-[#E5F4D5] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-20 bg-gradient-to-l from-[#E5F4D5] to-transparent"
        />

        <div
          ref={scrollerRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onScroll={handleManualScroll}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') isMouseHoverRef.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') isMouseHoverRef.current = false;
          }}
          className="no-scrollbar flex w-full overflow-x-auto touch-pan-x touch-pan-y select-none"
        >
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1 || undefined}
              className="flex shrink-0 items-stretch gap-5 pr-5"
            >
              {featuredItems.map((item) => (
                <div
                  key={`${dupIndex}-${item.id}`}
                  className="w-[280px] sm:w-[308px] shrink-0"
                >
                  <ProduceCard
                    item={item}
                    isSelected={selectedId === item.id}
                    headingAs={dupIndex === 1 ? 'p' : 'h3'}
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
