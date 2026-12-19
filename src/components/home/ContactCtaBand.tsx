import { ArrowRight, Clock, ExternalLink, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { useQuoteList } from '../../context/QuoteListContext';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

export function ContactCtaBand() {
  const { totalCount, openDrawer } = useQuoteList();

  return (
    <ScrollBlurSection className="bg-lagoon-band py-20 sm:py-28 border-t border-[#DBEAFE]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Wide, Clean Open Typography + Dispatch & Market Info */}
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F295C] leading-[1.08]">
            Need today’s wholesale rate sheet?
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
            Reach the {BUSINESS_CONFIG.legalName} dispatch desk directly on WhatsApp or review your assembled Quote List for a single consolidated trade quote.
          </p>

          <dl className="mt-9 grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#DBEAFE] bg-white/90 p-5 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <dt className="font-display text-xs font-bold uppercase tracking-wider text-[#0F295C]">
                  Dispatch Window
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#475569]">
                  {BUSINESS_CONFIG.dispatchHours}
                </dd>
              </div>
            </div>

            <a
              href={BUSINESS_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 rounded-2xl border border-[#DBEAFE] bg-white/90 p-5 shadow-xs transition-colors hover:border-[#2563EB]/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F97316]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <dt className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#0F295C]">
                  <span>Market Bay</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#475569] leading-snug group-hover:text-[#2563EB] transition-colors">
                  {BUSINESS_CONFIG.marketAddress}
                </dd>
              </div>
            </a>
          </dl>
        </div>

        {/* Right: Standalone Direct Wholesale Desk Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[#DBEAFE] bg-white p-7 sm:p-8 shadow-[0_18px_40px_rgba(15,41,92,0.08)]">
            <p className="font-display text-xl font-extrabold text-[#0F295C]">
              Direct Wholesale Desk
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              {BUSINESS_CONFIG.responseNote}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wipe-tangerine inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-bold shadow-md shadow-[#F97316]/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#DBEAFE] bg-[#F8FBFF] px-6 py-3 font-display text-sm font-bold text-[#0F295C] transition-colors hover:bg-[#EFF6FF] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Open Quote List ({totalCount})</span>
              </button>

              <Link
                to="/contact"
                className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#0F295C] transition-colors"
              >
                <span>Open Full Inquiry Builder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </ScrollBlurSection>
  );
}
