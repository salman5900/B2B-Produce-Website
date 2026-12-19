import { Check, MessageCircle, Plus } from 'lucide-react';
import type { MouseEvent } from 'react';
import {
  buildWhatsAppUrl,
  formatSingleItemInquiry,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';
import type { ProduceItem } from '../../data/produce';
import { rectFromEvent, type OriginRect } from './ProduceDetailModal';

interface ProduceCardProps {
  item: ProduceItem;
  isSelected?: boolean;
  onInspect: (item: ProduceItem, rect: OriginRect) => void;
}

const FULL_BLEED_IMAGES = new Set([
  '/assets/produce/navel-orange.webp',
  '/assets/produce/farm-fresh-eggs.webp',
  '/assets/produce/green-apple.webp',
  '/assets/produce/coconut-tender.webp',
  '/assets/produce/lemon-lime.webp',
  '/assets/produce/green-lime.webp',
  '/assets/produce/grapefruit.webp',
  '/assets/produce/watermelon.webp',
  '/assets/produce/potato.webp',
  '/assets/produce/mushrooms.webp',
  '/assets/produce/ginger-garlic.webp',
  '/assets/produce/cauliflower-cabbage.webp',
  '/assets/produce/sweet-corn.webp',
  '/assets/produce/papaya.webp',
  '/assets/produce/cantaloupe-melon.webp',
  '/assets/produce/fresh-herbs.webp',
  '/assets/produce/beetroot-radish.webp',
  '/assets/produce/dragon-fruit.webp',
]);

export function ProduceCard({
  item,
  isSelected = false,
  onInspect,
}: ProduceCardProps) {
  const { addItem, isInList } = useQuoteList();
  const inList = isInList(item.id);
  const isFruit = item.category === 'fruits';
  const isEgg = item.category === 'eggs';
  const isFullBleed = FULL_BLEED_IMAGES.has(item.image);

  const handleOpen = (event: MouseEvent<HTMLElement>) => {
    onInspect(item, rectFromEvent(event));
  };

  const quickWaUrl = buildWhatsAppUrl(
    formatSingleItemInquiry(item, item.moqNumeric, item.defaultPackUnit),
  );

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-3xl border border-[#CBE5B0] bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:border-[#457A4C]/35 hover:shadow-md ${
        isSelected ? 'opacity-45 pointer-events-none' : ''
      }`}
    >
      {/* Stretched accessible trigger for card-to-center pop-up */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`Inspect ${item.name} wholesale specifications`}
        className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#457A4C] cursor-pointer"
      />

      <div className="pointer-events-none flex flex-1 flex-col">
        <div
          className={`relative flex h-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl transition-colors duration-200 ${
            isFullBleed
              ? 'p-0 bg-[#F6FBF0]'
              : isFruit
                ? 'p-4 bg-[#FEF3C7] group-hover:bg-[#FDE68A]'
                : isEgg
                  ? 'p-4 bg-[#FFFBEB] group-hover:bg-[#FEF3C7]'
                  : 'p-4 bg-[#ECFDF5] group-hover:bg-[#D1FAE5]'
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className={
              isFullBleed
                ? 'h-full w-full object-cover transform-gpu transition-transform duration-300 ease-out group-hover:scale-[1.04]'
                : 'max-h-36 w-auto object-contain transform-gpu transition-transform duration-300 ease-out group-hover:scale-[1.04]'
            }
          />
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white ${
              isFruit ? 'bg-[#D97706]' : isEgg ? 'bg-[#B45309]' : 'bg-[#059669]'
            }`}
          >
            {isFruit ? 'Fruit' : isEgg ? 'Eggs' : 'Vegetable'}
          </span>
        </div>

        <div className="mt-4 flex flex-1 flex-col">
          <h3 className="font-display text-lg font-extrabold tracking-tight text-[#16301B]">
            {item.name}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#3E5C44]">
            {item.origin} · {item.grade}
          </p>

          <div className="mt-auto pt-3.5">
            <dl className="grid grid-cols-2 gap-2 border-t border-[#CBE5B0] pt-3 text-xs">
              <div>
                <dt className="text-[#3E5C44]">Pack / Weight</dt>
                <dd className="font-bold text-[#16301B]">{item.packSpec}</dd>
              </div>
              <div>
                <dt className="text-[#3E5C44]">Unit Price</dt>
                <dd className="font-bold text-[#457A4C] tabular-nums">
                  {item.unitPriceAed != null
                    ? `AED ${item.unitPriceAed.toFixed(2)}`
                    : 'Daily Rate'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Isolated inner controls sit above stretched card trigger (z-10) */}
      <div className="relative z-10 mt-4 flex items-center gap-2 pt-2">
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#16301B] px-3.5 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#457A4C]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inquire</span>
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addItem(item, item.moqNumeric, item.defaultPackUnit);
          }}
          aria-label={inList ? `${item.name} added to Quote List` : `Add ${item.name} to Quote List`}
          className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-full border px-3.5 py-2.5 font-display text-xs font-bold transition-colors cursor-pointer ${
            inList
              ? 'border-[#10B981] bg-[#E7F7ED] text-[#146C34]'
              : 'border-[#CBE5B0] bg-[#F6FBF0] text-[#16301B] hover:bg-[#CBE5B0]'
          }`}
        >
          {inList ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{inList ? 'In List' : 'Quote'}</span>
        </button>
      </div>
    </article>
  );
}
