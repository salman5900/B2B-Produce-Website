import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface ScrollBlurSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Static section wrapper so background gradients remain completely seamless
 * while scrolling. Inner elements use <RevealItem> for crisp staggered entrance.
 */
export function ScrollBlurSection({
  children,
  className = '',
  id,
}: ScrollBlurSectionProps) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Individual component scroll-reveal (opacity + subtle translateY).
 * Triggers as soon as the element approaches the viewport edge so fast
 * scrolling never leaves content faded or unfinished.
 */
export function RevealItem({
  children,
  className = '',
  delay = 0,
  y = 16,
}: RevealItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px 60px 0px' }}
      transition={{ duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
