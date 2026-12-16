import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface ScrollBlurSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * Lightweight, GPU-composited scroll-into-view reveal (opacity + translateY).
 * Enters cleanly once in viewport without heavy filter repaints or scroll lag.
 */
export function ScrollBlurSection({
  children,
  className = '',
  id,
  delay = 0,
}: ScrollBlurSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
