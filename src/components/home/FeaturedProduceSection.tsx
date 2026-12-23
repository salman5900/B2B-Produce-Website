import { ArrowRight, Pause, Play } from 'lucide-react';
import { useMemo, useState } from 'react';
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

/**
 * Pure GPU-composited infinite horizontal marquee (.produce-marquee-track).
 * Eliminates JS requestAnimationFrame scrollLeft mutations for silky 60fps
 * performance on both desktop and low-end mobile devices.
 */
export function FeaturedProduceSection({
  selectedId,
  modalOpen = false,
  onInspectItem,
}: FeaturedProduceSectionProps) {
  const [userPaused, setUserPaused] = useState(false);

  const featuredItems = useMemo(() => {
    const featured = PRODUCE_ITEMS.filter((item) => item.featured);
    return featured.length > 0 ? featured : PRODUCE_ITEMS.slice(0, 12);
  }, []);

  const isPaused = userPaused || modalOpen;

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
            Hover or tap pause to inspect any item, or add lines directly to your Quote List.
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
            <span>Browse All {CATALOG_STATS.total} Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </RevealItem>
      </div>

      {/* GPU-composited infinite carousel (overflow-x-auto lets touch users scroll naturally too) */}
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

          <div className="no-scrollbar w-full overflow-x-auto overflow-y-hidden">
            <div
              data-paused={isPaused ? 'true' : 'false'}
              className="produce-marquee-track flex flex-row flex-nowrap w-max"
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
        </div>
      </RevealItem>
    </ScrollBlurSection>
  );
}
