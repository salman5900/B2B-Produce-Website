import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  MessageCircle,
  Package,
  Scale,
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
    tint: 'bg-[#EEF7E1] text-[#457A4C]',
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
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16301B] leading-[1.08]">
              About {BUSINESS_CONFIG.legalName}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3E5C44]">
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
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#CBE5B0] bg-[#F6FBF0] px-6 py-3 font-display text-sm font-bold text-[#16301B] transition-colors hover:bg-[#EEF7E1]"
              >
                <span>Browse 20 Produce Lines</span>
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
            <div className="rounded-3xl border border-[#CBE5B0] bg-white p-6 sm:p-8 shadow-[0_18px_42px_rgba(22,48,27,0.08)] space-y-5">
              <div className="flex items-start gap-4 rounded-2xl bg-[#F6FBF0] border border-[#CBE5B0] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#457A4C] text-white">
                  <ThermometerSnowflake className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#16301B]">
                    Calibrated Cold-Chain Storage
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#3E5C44]">
                    Three dedicated temperature bands (0–2 °C, 4–7 °C, and 10–14 °C) keep delicate greens, citrus, and tropicals at peak freshness.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-[#F6FBF0] border border-[#CBE5B0] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#64B37C] text-white">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#16301B]">
                    Manual Grade &amp; Weight Inspection
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#3E5C44]">
                    Every crate, carton, and egg tray is checked for uniform count, skin condition, and ripeness stage prior to bay dispatch.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#CBE5B0] rounded-2xl bg-[#EEF7E1]/60 border border-[#CBE5B0] text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-4 py-3.5">
                  <p className="font-display text-lg font-extrabold text-[#16301B] tabular-nums">
                    20+
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#3E5C44]">
                    Active Lines
                  </p>
                </div>
                <div className="px-4 py-3.5">
                  <p className="font-display text-lg font-extrabold text-[#457A4C] tabular-nums">
                    4 Units
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#3E5C44]">
                    kg · Crate · Carton · Pallet
                  </p>
                </div>
                <div className="px-4 py-3.5">
                  <p className="font-display text-lg font-extrabold text-[#059669]">
                    Daily
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#3E5C44]">
                    Bay Dispatch
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cold-Chain Storage Bands */}
        <section className="mt-16 sm:mt-20 border-t border-[#CBE5B0] pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16301B]">
                Calibrated Cold-Room Zones
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#3E5C44]">
                Produce stays separated by respiration profile and ideal holding temperature prior to loading.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3E5C44]">
              <Clock className="h-4 w-4 text-[#457A4C]" aria-hidden="true" />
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
                className="rounded-3xl border border-[#CBE5B0] bg-[#F6FBF0] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-extrabold tabular-nums ${z.tint}`}
                  >
                    <ThermometerSnowflake className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{z.temp}</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#16301B]">
                  {z.zone}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3E5C44]">
                  {z.items}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Operational Grading Standards */}
        <section className="mt-16 sm:mt-20 border-t border-[#CBE5B0] pt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16301B]">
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
                  className="rounded-3xl border border-[#CBE5B0] bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#457A4C]/30 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#457A4C] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#16301B]">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E5C44]">
                    {std.copy}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Closing Trade CTA */}
        <section className="mt-16 rounded-3xl bg-gradient-to-br from-[#457A4C] to-[#2E5934] p-6 sm:p-10 text-white shadow-[0_18px_40px_rgba(69,122,76,0.2)] flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Ready to schedule a recurring produce delivery?
            </h2>
            <p className="mt-2 text-sm text-[#DCEFC4]">
              Use our quick inquiry builder or message our wholesale desk directly on WhatsApp for today’s rates.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-extrabold text-[#16301B] shadow-sm transition-colors hover:bg-[#DCEFC4]"
          >
            <span>Open Inquiry Builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
