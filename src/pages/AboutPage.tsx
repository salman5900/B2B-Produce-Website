import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  MessageCircle,
  Package,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  formatGeneralInquiryMessage,
} from '../config/business';

const COLD_ZONES = [
  {
    temp: '0–2 °C',
    zone: 'High-Humidity Crisper',
    items: 'Romaine hearts, hydrocooled broccoli, Dutch cucumbers, and washed carrots held crisp.',
    tint: 'bg-[#E7F7ED] text-[#146C34]',
  },
  {
    temp: '4–7 °C',
    zone: 'Chilled Vine & Berry Room',
    items: 'Vine-ripened tomatoes, tri-color bell peppers, strawberries, Royal Gala apples, and table grapes.',
    tint: 'bg-[#F3EFFF] text-[#5A27E5]',
  },
  {
    temp: '10–14 °C',
    zone: 'Tropical & Citrus Bay',
    items: 'Alphonso mangoes, conditioned Hass avocados, green-tipped bananas, citrus, and pomegranates.',
    tint: 'bg-[#FFF6DC] text-[#9A4E04]',
  },
];

const STANDARDS = [
  {
    icon: Snowflake,
    title: 'Temperature-Segmented Staging',
    copy: 'Every crop family stays in its matched temperature band from intake through morning truck staging so shelf life holds past delivery.',
  },
  {
    icon: Package,
    title: 'True Wholesale Pack Formats',
    copy: 'Orders dispatch in trade-standard ventilated export cartons, perforated crates, 20 kg bulk mesh sacks, or full mixed pallets.',
  },
  {
    icon: ShieldCheck,
    title: 'Pre-Dispatch Visual Inspection',
    copy: 'Cases are checked prior to loading for skin finish, firmness, Brix sweetness stage, intact stems, and uniform count sizing.',
  },
];

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-lagoon-canvas pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Intro & Calm Produce Pair */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A0A0A] leading-[1.08]">
              About {BUSINESS_CONFIG.legalName}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              We operate as a dedicated B2B wholesale fresh produce supplier serving hotel kitchens, restaurants, supermarkets, and commercial caterers. Rather than publishing static markups, our team sources directly around peak seasonal harvests and quotes live Daily Market Rates over WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(formatGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wipe-cobalt inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold shadow-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
              <Link
                to="/products"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#E5DDFB] bg-[#FAF8FF] px-6 py-3 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#F3EFFF]"
              >
                <span>Browse 18 Produce Lines</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Clean Reworked Right Visual Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-[#E5DDFB] bg-[#FAF8FF] p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-2xl bg-[#FFF9E8] border border-[#F59E0B]/25 aspect-[4/3]">
                  <img
                    src="/assets/editorial/hero-fruits-calm.webp"
                    alt="Graded fresh fruit selection"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#EAF7EE] border border-[#059669]/20 aspect-[4/3]">
                  <img
                    src="/assets/editorial/hero-veg-calm.webp"
                    alt="Fresh hydrocooled vegetables"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white p-4 border border-[#E5DDFB] text-center">
                <div>
                  <p className="font-display text-lg sm:text-xl font-extrabold text-[#0A0A0A] tabular-nums">
                    18+
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#475569]">
                    Active Lines
                  </p>
                </div>
                <div className="border-x border-[#E5DDFB]">
                  <p className="font-display text-lg sm:text-xl font-extrabold text-[#5A27E5] tabular-nums">
                    4 Units
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#475569]">
                    kg · Crate · Carton · Pallet
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg sm:text-xl font-extrabold text-[#059669]">
                    Daily
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#475569]">
                    Dock Dispatch
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cold-Chain Storage Bands */}
        <section className="mt-16 sm:mt-20 border-t border-[#E5DDFB] pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
                Calibrated Cold-Room Zones
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#475569]">
                Produce stays separated by respiration profile and ideal holding temperature prior to loading.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#475569]">
              <Clock className="h-4 w-4 text-[#5A27E5]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.dispatchHours}</span>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COLD_ZONES.map((z, idx) => (
              <motion.div
                key={z.zone}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.44, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-[#E5DDFB] bg-[#FAF8FF] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-extrabold tabular-nums ${z.tint}`}
                  >
                    <ThermometerSnowflake className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{z.temp}</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0A0A0A]">
                  {z.zone}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {z.items}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Operational Grading Standards */}
        <section className="mt-16 sm:mt-20 border-t border-[#E5DDFB] pt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
            Handling, Grading &amp; Packing Discipline
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STANDARDS.map((std, idx) => {
              const Icon = std.icon;
              return (
                <motion.div
                  key={std.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-3xl border border-[#E5DDFB] bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#5A27E5]/30 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5A27E5] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#0A0A0A]">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {std.copy}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Closing Trade CTA */}
        <section className="mt-16 rounded-3xl bg-[#0A0A0A] p-6 sm:p-10 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Ready to schedule a recurring produce delivery?
            </h2>
            <p className="mt-2 text-sm text-[#D6E3F8]">
              Use our quick inquiry builder or message our wholesale desk directly on WhatsApp for today’s rates.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 font-display text-sm font-extrabold text-[#0A0A0A] transition-colors hover:bg-[#FFD046]"
          >
            <span>Open Inquiry Builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
