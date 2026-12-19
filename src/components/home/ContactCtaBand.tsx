import { ArrowRight, Clock, ExternalLink, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';
import { RevealItem, ScrollBlurSection } from '../motion/ScrollBlurSection';

export function ContactCtaBand() {
  const { totalCount, openDrawer } = useQuoteList();

  return (
    <ScrollBlurSection className="bg-gradient-to-b from-[#DCEFC4] via-[#EEF7E1] to-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Wide, Clean Open Typography + Dispatch & Market Info */}
        <div className="lg:col-span-7">
          <RevealItem delay={0}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#16301B] leading-[1.08]">
              Need today’s wholesale rate sheet?
            </h2>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#3E5C44]">
              Reach the {BUSINESS_CONFIG.legalName} dispatch desk directly on WhatsApp or review your assembled Quote List for a single consolidated trade quote.
            </p>
          </RevealItem>

          <dl className="mt-9 grid gap-5 sm:grid-cols-2">
            <RevealItem delay={0.06} className="flex items-start gap-3.5 rounded-2xl border border-[#CBE5B0] bg-white/90 p-5 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF7E1] text-[#457A4C]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <dt className="font-display text-xs font-bold uppercase tracking-wider text-[#16301B]">
                  Dispatch Window
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#3E5C44]">
                  {BUSINESS_CONFIG.dispatchHours}
                </dd>
              </div>
            </RevealItem>

            <RevealItem delay={0.11}>
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-3.5 rounded-2xl border border-[#CBE5B0] bg-white/90 p-5 shadow-xs transition-colors hover:border-[#457A4C]/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3FAE9] text-[#16301B]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#16301B]">
                    <span>Market Bay</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#457A4C]" aria-hidden="true" />
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#3E5C44] leading-snug group-hover:text-[#457A4C] transition-colors">
                    {BUSINESS_CONFIG.marketAddress}
                  </dd>
                </div>
              </a>
            </RevealItem>
          </dl>
        </div>

        {/* Right: Standalone Direct Wholesale Desk Card */}
        <RevealItem delay={0.08} className="lg:col-span-5">
          <div className="rounded-3xl border border-[#CBE5B0] bg-white p-7 sm:p-8 shadow-[0_18px_40px_rgba(22,48,27,0.08)]">
            <p className="font-display text-xl font-extrabold text-[#16301B]">
              Direct Wholesale Desk
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3E5C44]">
              {BUSINESS_CONFIG.responseNote}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wipe-tangerine inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-bold shadow-md shadow-[#16301B]/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-6 py-3 font-display text-sm font-bold text-[#16301B] transition-colors hover:bg-[#EEF7E1] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-[#457A4C]" aria-hidden="true" />
                <span>Open Quote List ({totalCount})</span>
              </button>

              <Link
                to="/contact"
                className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#457A4C] hover:text-[#16301B] transition-colors"
              >
                <span>Open Full Inquiry Builder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealItem>
      </div>
    </ScrollBlurSection>
  );
}
