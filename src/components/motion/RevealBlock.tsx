import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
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
 * Finite scroll reveal (once only, 350-450ms) with resilient visibility fallback.
 * Never leaves elements permanently hidden if IntersectionObserver does not fire,
 * and disables motion completely when prefers-reduced-motion is active.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  distance = 14,
  duration = 0.4,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) {
      setIsVisible(true);
      return;
    }

    const isNearViewport = () => {
      const rect = node.getBoundingClientRect();
      const viewHeight = window.innerHeight || document.documentElement.clientHeight || 0;
      return rect.height === 0 || rect.top <= viewHeight + 120;
    };

    if (typeof IntersectionObserver === 'undefined' || isNearViewport()) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
    );

    observer.observe(node);

    // Fallback so full-page captures or constrained WebViews never stay stuck at opacity 0.
    const fallbackTimer = window.setTimeout(() => {
      setIsVisible(true);
      observer.disconnect();
    }, 650);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div className={className} data-motion-reduced="true" data-motion-visible="true">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      data-motion-reduced="false"
      data-motion-visible={isVisible ? 'true' : 'false'}
      initial={{ opacity: 0, y: distance }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{
        duration: Math.min(0.45, Math.max(0.35, duration)),
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
