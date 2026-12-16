import { ArrowRight, Clock, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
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
    <ScrollBlurSection className="bg-gradient-to-br from-[#0B1E45] via-[#122D69] to-[#153A8A] py-20 sm:py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Need today’s wholesale rate sheet?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
            Reach the {BUSINESS_CONFIG.legalName} dispatch desk directly on WhatsApp or review your assembled Quote List for a single consolidated quote.
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 text-sm text-white/90">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F9B618]" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-white">Dispatch Window</dt>
                <dd className="text-white/80">{BUSINESS_CONFIG.dispatchHours}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6BBF2A]" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-white">Market Location</dt>
                <dd className="text-white/80">{BUSINESS_CONFIG.marketAddress}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3.5 sm:items-end">
          <div className="w-full max-w-md rounded-3xl bg-white/10 p-6 sm:p-7 backdrop-blur-md border border-white/18">
            <p className="font-display text-lg font-extrabold text-white">
              Direct Wholesale Desk
            </p>
            <p className="mt-1 text-sm text-white/80">
              {BUSINESS_CONFIG.responseNote}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F9B618] px-6 py-3.5 font-display text-sm font-extrabold text-[#0B1E45] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFD046]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/12 px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-white/22 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Open Quote List ({totalCount})</span>
              </button>

              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 py-2 font-display text-xs font-bold text-white/90 underline underline-offset-4 hover:text-white"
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
