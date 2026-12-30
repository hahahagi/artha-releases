import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { useReducedMotionSafe } from './useReducedMotionSafe';

export interface RupiahCountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function formatRupiahNumber(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const rounded = Math.round(Math.abs(amount));
  return `${sign}${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/**
 * Adapted from React Bits CountUp (finite once-only ease-out count-up, tabular-nums).
 * Renders the final value immediately when prefers-reduced-motion is active.
 */
export function RupiahCountUp({
  value,
  prefix = 'Rp ',
  suffix = '',
  durationMs = 480,
  className,
}: RupiahCountUpProps) {
  const prefersReduced = useReducedMotionSafe();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState<number>(prefersReduced ? value : value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      hasAnimatedRef.current = true;
      return;
    }

    if (!isInView || hasAnimatedRef.current) {
      return;
    }

    hasAnimatedRef.current = true;
    const clampedDuration = Math.min(550, Math.max(300, durationMs));
    const startValue = Math.round(value * 0.84);
    let startTime: number | null = null;
    let rafId = 0;

    setDisplayValue(startValue);

    const step = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(1, elapsed / clampedDuration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + (value - startValue) * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReduced, value, durationMs]);

  useEffect(() => {
    if (hasAnimatedRef.current || prefersReduced) {
      setDisplayValue(value);
    }
  }, [value, prefersReduced]);

  return (
    <span
      ref={ref}
      className={['tabular-nums-artha', className].filter(Boolean).join(' ')}
      data-motion-reduced={prefersReduced ? 'true' : 'false'}
    >
      {prefix}
      {formatRupiahNumber(displayValue)}
      {suffix}
    </span>
  );
}
