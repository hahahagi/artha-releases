import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useReducedMotionSafe } from './useReducedMotionSafe';

export interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
}

/**
 * Adapted from React Bits AnimatedContent (finite scroll reveal, once: true, 300-550ms).
 * Automatically disables transform/opacity animation when prefers-reduced-motion is active.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  distance = 16,
  duration = 0.42,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotionSafe();

  if (prefersReduced) {
    return (
      <div className={className} data-motion-reduced="true">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      data-motion-reduced="false"
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: Math.min(0.55, Math.max(0.3, duration)),
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
