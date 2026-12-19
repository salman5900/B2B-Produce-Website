import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-lagoon-canvas px-6 pt-24 pb-16 text-center">
      <p className="font-display text-7xl font-black text-[#2563EB] tabular-nums">
        404
      </p>
      <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#0F295C]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#475569]">
        The wholesale produce page you requested moved or does not exist. Return to our catalog or start a WhatsApp Inquiry.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#0F295C] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#2563EB]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-6 py-3 font-display text-sm font-bold text-[#0F295C] hover:bg-[#EFF6FF]"
        >
          <span>View Catalog</span>
        </Link>
      </div>
    </main>
  );
}
