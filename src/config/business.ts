import type { PackUnit, ProduceItem } from '../data/produce';

/**
 * Centralized B2B client contact & dispatch configuration.
 */
export const BUSINESS_CONFIG = {
  brandShort: 'KN Fruits',
  legalName: 'Kanhaiya Nishad Vegetables & Fruits Trading L.L.C',
  whatsappNumber: '971585039199',
  whatsappDisplay: '+971 58 503 9199',
  phoneDisplay: '04 320 9958',
  phoneHref: 'tel:+97143209958',
  email: 'sales@knproduce-wholesale.example',
  marketAddress: 'Shop No. 158, Block No. 4, Central Fruit & Vegetable Market, Al Aweer, Dubai, UAE',
  googleMapsUrl:
    "https://www.google.com/maps/place/25%C2%B010'39.4%22N+55%C2%B023'24.4%22E/@25.177599,55.3875466,17z/data=!3m1!4b1!4m4!3m3!8m2!3d25.177599!4d55.3901215?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  dispatchHours: 'Daily · 04:00 AM – 08:00 PM',
  serviceSectors: 'HoReCa, Supermarkets, Catering Kitchens & Wholesale Trade',
  responseNote: 'Direct wholesale rate desk responds across morning & evening buying windows',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function formatGeneralInquiryMessage(): string {
  return [
    `Hello ${BUSINESS_CONFIG.legalName},`,
    '',
    'I would like to inquire about today’s availability and wholesale rates.',
    '',
    'Business / Buyer Name:',
    'Delivery Area:',
  ].join('\n');
}

export function formatSingleItemInquiry(
  item: ProduceItem,
  quantity: number,
  packUnit: PackUnit,
  note?: string,
): string {
  const categoryLabel =
    item.category === 'fruits'
      ? 'Fresh Fruits'
      : item.category === 'eggs'
        ? 'Fresh Eggs'
        : 'Fresh Vegetables';
  const lines = [
    `Hello ${BUSINESS_CONFIG.legalName},`,
    '',
    `I would like to inquire about:`,
    `- Product: ${item.name} (${categoryLabel})`,
    `- Requested Quantity: ${quantity} ${packUnit}${quantity > 1 ? 's' : ''}`,
  ];
  if (note?.trim()) {
    lines.push(`- Notes: ${note.trim()}`);
  }
  return lines.join('\n');
}

export interface QuoteListInquiryLine {
  item: ProduceItem;
  quantity: number;
  packUnit: PackUnit;
}

export function formatQuoteListInquiry(
  lines: QuoteListInquiryLine[],
  buyerNote?: string,
): string {
  const itemRows = lines.map(
    (entry, index) =>
      `${index + 1}. ${entry.item.name} — ${entry.quantity} ${entry.packUnit}${entry.quantity > 1 ? 's' : ''}`,
  );

  const message = [
    `Hello ${BUSINESS_CONFIG.legalName},`,
    '',
    'I would like to inquire about today’s availability and wholesale rates for:',
    '',
    ...itemRows,
  ];

  if (buyerNote?.trim()) {
    message.push('', `Buyer / Delivery Notes: ${buyerNote.trim()}`);
  }

  return message.join('\n');
}
