import { motion, useReducedMotion } from 'motion/react';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatQuoteListInquiry,
} from '../config/business';
import { useQuoteList } from '../context/QuoteListContext';

const SECTORS = [
  'Hotel / Resort Kitchen',
  'Restaurant / Cafe',
  'Supermarket / Retail',
  'Commercial Catering',
  'Wholesale Trader',
];

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const { entries, openDrawer } = useQuoteList();
  const [buyerName, setBuyerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [sector, setSector] = useState(SECTORS[0]);
  const [requirements, setRequirements] = useState('');
  const [includeQuoteList, setIncludeQuoteList] = useState(true);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const parts = [
      `Hello ${BUSINESS_CONFIG.legalName},`,
      '',
      'New Wholesale Produce Inquiry:',
      `- Buyer Name: ${buyerName.trim() || 'Procurement Desk'}`,
      `- Business: ${companyName.trim() || 'Not specified'}`,
      `- Sector: ${sector}`,
    ];

    if (requirements.trim()) {
      parts.push(`- Requested Items / Notes: ${requirements.trim()}`);
    }

    if (includeQuoteList && entries.length > 0) {
      parts.push('', 'Attached Quote List:');
      parts.push(
        formatQuoteListInquiry(entries)
          .split('\n')
          .slice(4)
          .join('\n'),
      );
    }

    const url = buildWhatsAppUrl(parts.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="min-h-screen bg-[#F6F8FB] pt-28 pb-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Info Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1E45]">
              Contact Wholesale Desk
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E82]">
              Build a quick custom WhatsApp Inquiry below or review your saved Quote List to request live Daily Market Rates and bay dispatch slots.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE4F0] bg-white p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#153A8A]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-extrabold text-[#0B1E45]">
                  Market Address
                </h2>
                <p className="mt-0.5 text-sm text-[#4A5E82]">
                  {BUSINESS_CONFIG.marketAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#153A8A]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-extrabold text-[#0B1E45]">
                  Phone & WhatsApp
                </h2>
                <p className="mt-0.5 text-sm text-[#4A5E82] tabular-nums">
                  {BUSINESS_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#153A8A]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-extrabold text-[#0B1E45]">
                  Trade Email
                </h2>
                <p className="mt-0.5 text-sm text-[#4A5E82]">
                  {BUSINESS_CONFIG.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#153A8A]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-extrabold text-[#0B1E45]">
                  Dispatch Hours
                </h2>
                <p className="mt-0.5 text-sm text-[#4A5E82]">
                  {BUSINESS_CONFIG.dispatchHours}
                </p>
              </div>
            </div>
          </div>

          {entries.length > 0 && (
            <div className="rounded-3xl border border-[#1A9647]/35 bg-[#E7F7ED] p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-extrabold text-[#0B1E45]">
                  {entries.length} Produce Item{entries.length > 1 ? 's' : ''} in Quote List
                </p>
                <p className="text-xs text-[#146C34]">
                  Can be attached automatically to your inquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 font-display text-xs font-bold text-white cursor-pointer hover:bg-[#146C34] transition-colors"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit List</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Right Interactive WhatsApp Quick-Inquiry Builder */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#DCE4F0] bg-white p-6 sm:p-10 shadow-sm space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0B1E45]">
                WhatsApp Quick-Inquiry Builder
              </h2>
              <p className="mt-1 text-sm text-[#4A5E82]">
                Formats a clean procurement message and opens WhatsApp directly — no account required.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-buyer"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B1E45]"
                >
                  Your Name
                </label>
                <input
                  id="contact-buyer"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g., Chef Tariq / Sourcing Manager"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FB] px-4 py-3 text-sm text-[#0B1E45]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B1E45]"
                >
                  Business / Kitchen Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Harbor View Hotel"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FB] px-4 py-3 text-sm text-[#0B1E45]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-sector"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B1E45]"
              >
                Buyer Sector
              </label>
              <select
                id="contact-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FB] px-4 py-3 text-sm font-medium text-[#0B1E45]"
              >
                {SECTORS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-notes"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B1E45]"
              >
                Produce Requirements / Schedule
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g., 25 Cartons Alphonso Mangoes, 30 Cartons Vine Tomatoes, recurring Tuesday & Friday dispatch."
                className="mt-1.5 w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FB] px-4 py-3 text-sm text-[#0B1E45]"
              />
            </div>

            {entries.length > 0 && (
              <label className="flex items-center gap-2.5 text-sm font-medium text-[#0B1E45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeQuoteList}
                  onChange={(e) => setIncludeQuoteList(e.target.checked)}
                  className="h-4 w-4 accent-[#153A8A]"
                />
                <span>Include my {entries.length} saved Quote List items in this message</span>
              </label>
            )}

            <button
              type="submit"
              className="btn-wipe-cobalt flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-sm font-bold shadow-md cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Launch WhatsApp Inquiry</span>
            </button>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
