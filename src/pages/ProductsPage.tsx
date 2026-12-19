import { motion, useReducedMotion } from 'motion/react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProduceCard } from '../components/produce/ProduceCard';
import {
  ProduceDetailModal,
  type OriginRect,
} from '../components/produce/ProduceDetailModal';
import { useQuoteList } from '../context/QuoteListContext';
import {
  PACK_UNITS,
  PRODUCE_ITEMS,
  type PackUnit,
  type ProduceItem,
} from '../data/produce';

type CategoryFilter = 'all' | 'fruits' | 'vegetables' | 'eggs';

export function ProductsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const { totalCount, openDrawer } = useQuoteList();

  const initialCat = searchParams.get('category');
  const category: CategoryFilter =
    initialCat === 'fruits' || initialCat === 'vegetables' || initialCat === 'eggs'
      ? initialCat
      : 'all';

  const [packUnit, setPackUnit] = useState<PackUnit | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<{
    item: ProduceItem;
    originRect: OriginRect;
  } | null>(null);

  const setCategory = (next: CategoryFilter) => {
    const updated = new URLSearchParams(searchParams);
    if (next === 'all') {
      updated.delete('category');
    } else {
      updated.set('category', next);
    }
    setSearchParams(updated, { replace: true });
  };

  const categoryCounts = useMemo(() => {
    let fruits = 0;
    let vegetables = 0;
    let eggs = 0;
    for (const item of PRODUCE_ITEMS) {
      if (item.category === 'fruits') fruits += 1;
      else if (item.category === 'vegetables') vegetables += 1;
      else if (item.category === 'eggs') eggs += 1;
    }
    return { all: PRODUCE_ITEMS.length, fruits, vegetables, eggs };
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCE_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (packUnit !== 'all' && item.defaultPackUnit !== packUnit) return false;
      if (
        q &&
        !`${item.name} ${item.itemNumber ?? ''} ${item.origin} ${item.grade} ${item.packSpec}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, packUnit, query]);

  const resetFilters = () => {
    setCategory('all');
    setPackUnit('all');
    setQuery('');
  };

  return (
    <main className="min-h-screen bg-lagoon-canvas pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 border-b border-[#CBE5B0] pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16301B]">
              Wholesale Produce Catalog
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#3E5C44]">
              All {PRODUCE_ITEMS.length} active fruit, vegetable, and farm fresh egg lines with verified pack weights, live AED unit rates, and WhatsApp trade dispatch.
            </p>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex min-h-11 self-start items-center gap-2 rounded-full bg-[#457A4C] px-5 py-3 font-display text-sm font-bold text-white shadow-sm hover:bg-[#16301B] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Open Quote List ({totalCount})</span>
          </button>
        </motion.div>

        {/* Filter Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All Produce (${categoryCounts.all})`],
                ['fruits', `Fresh Fruits (${categoryCounts.fruits})`],
                ['vegetables', `Fresh Vegetables (${categoryCounts.vegetables})`],
                ['eggs', `Eggs (${categoryCounts.eggs})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`min-h-11 rounded-full px-4 py-2 font-display text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  category === key
                    ? key === 'fruits'
                      ? 'bg-[#F59E0B] text-[#16301B]'
                      : key === 'eggs'
                        ? 'bg-[#D97706] text-white'
                        : key === 'vegetables'
                          ? 'bg-[#10B981] text-white'
                          : 'bg-[#457A4C] text-white'
                    : 'border border-[#CBE5B0] bg-white text-[#3E5C44] hover:text-[#16301B]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E5C44]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search produce by name, origin, or pack unit"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search produce or origin..."
                className="min-h-11 w-full sm:w-64 rounded-full border border-[#CBE5B0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#16301B] placeholder:text-[#3E5C44]/70"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => setPackUnit('all')}
                className={`min-h-11 rounded-full px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  packUnit === 'all'
                    ? 'bg-[#16301B] text-white'
                    : 'border border-[#CBE5B0] bg-white text-[#3E5C44] hover:text-[#16301B]'
                }`}
              >
                All Units
              </button>
              {PACK_UNITS.filter((u) => u !== 'Pallet').map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setPackUnit(unit)}
                  className={`min-h-11 rounded-full px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    packUnit === unit
                      ? 'bg-[#16301B] text-white'
                      : 'border border-[#CBE5B0] bg-white text-[#3E5C44] hover:text-[#16301B]'
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Active Count */}
        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#3E5C44] tabular-nums">
          Showing {filteredItems.length} of {PRODUCE_ITEMS.length} Produce Items
        </p>

        {/* Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#CBE5B0] bg-white px-6 py-16 text-center">
            <h2 className="font-display text-xl font-extrabold text-[#16301B]">
              No matching Produce Items found
            </h2>
            <p className="mt-2 text-sm text-[#3E5C44]">
              Adjust your search keyword or reset category and Pack Unit filters to see all 18 lines.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#457A4C] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[#16301B] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="h-full">
                <ProduceCard
                  item={item}
                  isSelected={selected?.item.id === item.id}
                  onInspect={(targetItem, originRect) =>
                    setSelected({ item: targetItem, originRect })
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <ProduceDetailModal
        item={selected?.item ?? null}
        originRect={selected?.originRect ?? null}
        onClose={() => setSelected(null)}
      />
    </main>
  );
}
