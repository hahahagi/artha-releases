import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useReducedMotionSafe } from './useReducedMotionSafe';

export interface SmoothTabPanelProps {
  panelKey: string;
  children: ReactNode;
  className?: string;
}

/**
 * Adapted finite panel switch (React Bits-style fade + subtle slide, 300ms, no loop).
 * Renders instantaneously without motion when prefers-reduced-motion is active.
 */
export function SmoothTabPanel({ panelKey, children, className }: SmoothTabPanelProps) {
  const prefersReduced = useReducedMotionSafe();

  if (prefersReduced) {
    return (
      <div key={panelKey} className={className} data-motion-reduced="true">
        {children}
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={panelKey}
        className={className}
        data-motion-reduced="false"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
