import { ExternalLink, Images, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';
import { CATALOG_STATS } from '../../data/produce';
import { FacilityGalleryModal } from './FacilityGalleryModal';

export function Footer() {
  const year = new Date().getFullYear();
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <footer className="border-t border-[#CBE5B0] bg-gradient-to-b from-[#FFFFFF] via-[#F6FBF0]/85 to-[#DCEFC4]/80 text-[#16301B]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <p className="font-display text-lg font-extrabold tracking-tight text-[#16301B]">
                {BUSINESS_CONFIG.legalName}
              </p>
              <p className="mt-1 text-xs font-medium text-[#3E5C44]">
                {BUSINESS_CONFIG.serviceSectors}
              </p>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#3E5C44]">
              Wholesale fresh fruits and vegetables supplied in commercial crates, cartons, and pallets with daily market rate quotes dispatched directly over WhatsApp.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#457A4C]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#16301B]/85">
              <li>
                <Link to="/" className="hover:text-[#457A4C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#457A4C] transition-colors">
                  Produce Catalog ({CATALOG_STATS.total} Items)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#457A4C] transition-colors">
                  About & Grading Standards
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#457A4C] transition-colors">
                  Contact & Quick Inquiry
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#457A4C] hover:text-[#16301B] transition-colors cursor-pointer"
                >
                  <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Shop &amp; Warehouse Gallery</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#457A4C]">
              Wholesale Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#3E5C44]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#457A4C]" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-col gap-1 hover:text-[#457A4C] transition-colors"
                >
                  <span>{BUSINESS_CONFIG.marketAddress}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#457A4C] group-hover:underline">
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#457A4C]" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="tabular-nums hover:text-[#457A4C] transition-colors"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#457A4C]" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#457A4C] transition-colors"
                >
                  {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#457A4C]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.email}</span>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#457A4C] px-5 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#16301B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Daily Rate via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#CBE5B0] pt-6 text-xs text-[#3E5C44] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS_CONFIG.legalName}. B2B Wholesale Produce Supply.
          </p>
          <p>{BUSINESS_CONFIG.dispatchHours}</p>
        </div>
      </div>

      <FacilityGalleryModal isOpen={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </footer>
  );
}
