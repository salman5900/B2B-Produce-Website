import { motion, useReducedMotion } from 'motion/react';
import { ClipboardList, MessageSquareText, PackageCheck, Truck } from 'lucide-react';
import { ScrollBlurSection } from '../motion/ScrollBlurSection';

const STEPS = [
  {
    step: '1',
    icon: ClipboardList,
    title: 'Select Produce & Units',
    copy: 'Pick fruits, vegetables, or eggs into your Quote List.',
  },
  {
    step: '2',
    icon: MessageSquareText,
    title: 'Request Live Rate',
    copy: 'Send one WhatsApp inquiry for today’s confirmed rate.',
  },
  {
    step: '3',
    icon: PackageCheck,
    title: 'Graded Cold Packing',
    copy: 'Inspected for firmness, finish, and holding temperature.',
  },
  {
    step: '4',
    icon: Truck,
    title: 'Scheduled Bay Dispatch',
    copy: 'Staged for morning or evening kitchen receiving docks.',
  },
];

export function WholesaleProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollBlurSection className="bg-gradient-to-b from-[#EEF7E1] via-[#F6FBF0] to-[#DCEFC4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16301B]">
            How Daily Wholesale Dispatch Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#3E5C44]">
            Fast morning procurement with zero login gates or checkout friction.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 8 cols: 2x2 Tight Steps Grid */}
          <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some', margin: '0px 0px 80px 0px' }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between rounded-3xl border border-[#CBE5B0] bg-white p-6 transition-shadow duration-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16301B] font-display text-sm font-extrabold text-white tabular-nums">
                        {item.step}
                      </span>
                      <Icon className="h-5 w-5 text-[#457A4C]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-extrabold text-[#16301B]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3E5C44]">
                      {item.copy}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          {/* 4 cols: Portrait Forklift Dispatch Shot */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] aspect-[3/4] overflow-hidden rounded-3xl border border-[#16301B]/10 bg-white shadow-sm">
              <img
                src="/assets/facility/forklift-dispatch.webp"
                alt="Forklift operator staging fresh produce pallets inside the KN Produce cold-room dispatch bay"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[60%_center]"
              />
            </div>
          </div>
        </div>
      </div>
    </ScrollBlurSection>
  );
}
