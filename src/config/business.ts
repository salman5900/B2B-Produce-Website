import type { PackUnit, ProduceItem } from '../data/produce';

/**
 * Centralized B2B client contact & dispatch configuration.
 * Update placeholder values below once final client details are confirmed.
 */
export const BUSINESS_CONFIG = {
  brandShort: 'KN Produce',
  legalName: 'Kanhaiya Nishad Veg. & Fruits',
  // TODO: Replace with client's live WhatsApp Business number (country code + digits, no '+' or spaces)
  whatsappNumber: '971500000000',
  phoneDisplay: '+971 50 000 0000',
  email: 'sales@knproduce-wholesale.example',
  marketAddress: 'Central Wholesale Produce Market — Update Bay & City in src/config/business.ts',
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
    `Hello ${BUSINESS_CONFIG.legalName} team,`,
    '',
    'I would like to request today’s wholesale Daily Market Rate sheet and dispatch availability.',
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
  const lines = [
    `Hello ${BUSINESS_CONFIG.legalName},`,
    '',
    `Please share today's Daily Market Rate and dispatch availability for:`,
    `- Produce Item: ${item.name} (${item.category === 'fruits' ? 'Fresh Fruits' : 'Fresh Vegetables'})`,
    `- Origin / Grade: ${item.origin} · ${item.grade}`,
    `- Requested Volume: ${quantity} x ${packUnit} (${item.packSpec})`,
    `- Minimum Order Reference: ${item.moq}`,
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
      `${index + 1}. ${entry.item.name} — ${entry.quantity} ${entry.packUnit}${entry.quantity > 1 ? 's' : ''} (${entry.item.packSpec} · Origin: ${entry.item.origin})`,
  );

  const message = [
    `Hello ${BUSINESS_CONFIG.legalName},`,
    '',
    'Please share today’s Daily Market Rates and dispatch schedule for our Quote List:',
    '',
    ...itemRows,
  ];

  if (buyerNote?.trim()) {
    message.push('', `Buyer / Delivery Notes: ${buyerNote.trim()}`);
  }

  return message.join('\n');
}
