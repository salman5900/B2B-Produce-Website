import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../../config/business';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE4F0] bg-[#FFFFFF] text-[#0B1E45]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/brand/kn-emblem.webp"
                alt={BUSINESS_CONFIG.legalName}
                width={56}
                height={41}
                className="h-11 w-auto"
              />
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-[#0B1E45]">
                  {BUSINESS_CONFIG.legalName}
                </p>
                <p className="text-xs font-medium text-[#4A5E82]">
                  {BUSINESS_CONFIG.serviceSectors}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4A5E82]">
              Wholesale fresh fruits and vegetables supplied in commercial crates, cartons, and pallets with daily market rate quotes dispatched directly over WhatsApp.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#153A8A]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0B1E45]/85">
              <li>
                <Link to="/" className="hover:text-[#153A8A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#153A8A] transition-colors">
                  Produce Catalog (18 Items)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#153A8A] transition-colors">
                  About & Grading Standards
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#153A8A] transition-colors">
                  Contact & Quick Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#153A8A]">
              Wholesale Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#4A5E82]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#153A8A]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.marketAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#153A8A]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_CONFIG.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#153A8A]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.email}</span>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#153A8A] px-5 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#0B1E45]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Daily Rate via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#DCE4F0] pt-6 text-xs text-[#4A5E82] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS_CONFIG.legalName}. B2B Wholesale Produce Supply.
          </p>
          <p>{BUSINESS_CONFIG.dispatchHours}</p>
        </div>
      </div>
    </footer>
  );
}
