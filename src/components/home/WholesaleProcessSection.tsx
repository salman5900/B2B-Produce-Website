import { motion, useReducedMotion } from 'motion/react';
import { ClipboardList, MessageSquareText, PackageCheck, Truck } from 'lucide-react';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

const STEPS = [
  {
    step: '1',
    icon: ClipboardList,
    title: 'Select Produce & Pack Units',
    copy: 'Choose fruits or vegetables directly or add multiple lines into your Quote List with preferred Crate, Carton, kg, or Pallet counts.',
  },
  {
    step: '2',
    icon: MessageSquareText,
    title: 'Request Live Market Rate',
    copy: 'Fire a structured WhatsApp Inquiry in one tap — our wholesale desk replies with today’s live market pricing and stock confirmation.',
  },
  {
    step: '3',
    icon: PackageCheck,
    title: 'Graded Quality Packing',
    copy: 'Orders are inspected for skin condition, brix/ripeness stage, and temperature integrity prior to dispatch staging.',
  },
  {
    step: '4',
    icon: Truck,
    title: 'Scheduled Bay Dispatch',
    copy: 'Ready for morning or evening receiving windows across hotel kitchens, supermarkets, and catering commissaries.',
  },
];

export function WholesaleProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollBlurSection className="bg-[#EEF3FB] py-20 sm:py-28 border-t border-[#DCE4F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1E45]">
            How Daily Wholesale Dispatch Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A5E82]">
            Designed around fast morning procurement with zero login gates or stale catalog rates.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.44,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-3xl bg-white p-6 border border-[#DCE4F0] transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E45] font-display text-sm font-extrabold text-white tabular-nums">
                      {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#153A8A]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-[#0B1E45]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5E82]">
                    {item.copy}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </ScrollBlurSection>
  );
}
