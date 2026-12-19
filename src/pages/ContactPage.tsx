import { motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Navigation,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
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
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.marketAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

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

  const directWaUrl = buildWhatsAppUrl(formatGeneralInquiryMessage());

  return (
    <main className="min-h-screen bg-lagoon-canvas pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 border-b border-[#DBEAFE] pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F295C]">
              Contact Wholesale Desk
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#475569]">
              Build a structured WhatsApp rate inquiry or visit our bay at Central Fruit &amp; Vegetable Market, Al Aweer, Dubai.
            </p>
          </div>

          {entries.length > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-11 self-start items-center gap-2 rounded-full bg-[#059669] px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#047857] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Review Quote List ({entries.length})</span>
            </button>
          )}
        </motion.div>

        {/* Balanced 12-Column Grid */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Al Aweer Map Card + Direct Trade Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Al Aweer Market Location Card with Real Map Image */}
            <div className="overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-[0_14px_34px_rgba(15,41,92,0.07)]">
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative h-44 w-full overflow-hidden border-b border-[#DBEAFE]"
                aria-label="Open Shop No. 158, Al Aweer Central Market on Google Maps"
              >
                <img
                  src="/assets/editorial/al-aweer-map.webp"
                  alt="Map of Central Fruit and Vegetable Market, Al Aweer, Dubai"
                  className="h-full w-full object-cover transform-gpu transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="p-6">
                <h2 className="font-display text-lg font-extrabold text-[#0F295C]">
                  Shop No. 158, Block No. 4
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  Central Fruit &amp; Vegetable Market, Al Aweer, Dubai, UAE
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 font-display text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Directions in Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F8FBFF] px-4 py-2 font-display text-xs font-bold text-[#0F295C] transition-colors hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Trade Channels Card with Direct Links */}
            <div className="flex-1 rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-xs flex flex-col justify-between gap-4">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3.5 rounded-2xl p-2 -m-2 transition-colors hover:bg-[#F8FBFF]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#0F295C] group-hover:text-[#2563EB] transition-colors">
                      Phone &amp; WhatsApp Desk
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#475569] tabular-nums">
                      {BUSINESS_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#2563EB]/70 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="group flex items-center justify-between gap-3.5 border-t border-[#EFF6FF] pt-4 rounded-2xl px-2 py-2 -mx-2 transition-colors hover:bg-[#F8FBFF]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-extrabold text-[#0F295C] group-hover:text-[#2563EB] transition-colors">
                      Trade Email
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#475569] truncate">
                      {BUSINESS_CONFIG.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#2563EB]/70 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>

              <div className="flex items-start gap-3.5 border-t border-[#EFF6FF] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#F97316]">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold text-[#0F295C]">
                    Dispatch Hours
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#475569]">
                    {BUSINESS_CONFIG.dispatchHours}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: WhatsApp Quick-Inquiry Builder */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-6 sm:p-9 shadow-[0_14px_34px_rgba(15,41,92,0.07)] space-y-6"
            >
              <div className="space-y-5">
                <div className="border-b border-[#EFF6FF] pb-4">
                  <h2 className="font-display text-2xl font-extrabold text-[#0F295C]">
                    WhatsApp Quick-Inquiry Builder
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    Formats a clean procurement message and opens WhatsApp directly — zero login gates.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569]"
                    >
                      Your Name
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g., Chef Tariq / Sourcing Manager"
                      className="mt-1.5 w-full rounded-xl border border-[#DBEAFE] bg-[#F8FBFF] px-4 py-3 text-sm text-[#0F295C] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569]"
                    >
                      Business / Kitchen Name
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g., Harbor View Hotel"
                      className="mt-1.5 w-full rounded-xl border border-[#DBEAFE] bg-[#F8FBFF] px-4 py-3 text-sm text-[#0F295C] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Buyer Sector
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SECTORS.map((item) => {
                      const active = sector === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSector(item)}
                          className={`min-h-10 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2563EB] text-white shadow-xs'
                              : 'border border-[#DBEAFE] bg-[#F8FBFF] text-[#475569] hover:border-[#2563EB]/40 hover:text-[#0F295C]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="produce-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475569]"
                  >
                    Produce Requirements / Schedule
                  </label>
                  <textarea
                    id="produce-notes"
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="e.g., 25 Cartons Alphonso Mangoes, 30 Cartons Vine Tomatoes, 10 Cartons Farm Fresh Eggs, recurring Tuesday & Friday dispatch."
                    className="mt-1.5 w-full rounded-xl border border-[#DBEAFE] bg-[#F8FBFF] px-4 py-3 text-sm text-[#0F295C] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                {entries.length > 0 && (
                  <label className="flex items-center gap-2.5 text-sm font-medium text-[#0F295C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeQuoteList}
                      onChange={(e) => setIncludeQuoteList(e.target.checked)}
                      className="h-4 w-4 rounded border-[#BFDBFE] text-[#2563EB]"
                    />
                    <span>
                      Attach {entries.length} saved Quote List item{entries.length > 1 ? 's' : ''} to message
                    </span>
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="btn-wipe-cobalt flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-sm sm:text-base font-bold shadow-md cursor-pointer"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Launch WhatsApp Inquiry</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
