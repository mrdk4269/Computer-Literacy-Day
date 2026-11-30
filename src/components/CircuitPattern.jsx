import { m, useReducedMotion } from 'framer-motion';
import { EASE_OUT_SILK } from '../motion/tokens';

/**
 * Lightweight GPU-composited blueprint circuit filigree for card corners.
 * Uses opacity + gentle transform instead of heavy per-frame SVG pathLength
 * recalculations for smooth 60fps performance on mobile devices.
 */
export function CircuitPattern({ className = '', mirrored = false, rotated = false }) {
  const shouldReduceMotion = useReducedMotion();
  const groupTransform = rotated
    ? 'translate(240 160) rotate(180)'
    : mirrored
      ? 'translate(240 0) scale(-1 1)'
      : undefined;

  return (
    <m.svg
      className={`circuit-pattern ${className}`}
      viewBox="0 0 240 160"
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 0.24 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 0.24, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_SILK }}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform={groupTransform}
      >
        <path d="M0 28h54v30h28M0 100h30V78h38M92 0v36h34M92 124h46V90h30M210 30h-36v28h-27M224 126h-50V98h-25" />
        <circle cx="54" cy="28" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="82" cy="58" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="68" cy="78" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="126" cy="36" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="168" cy="90" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="147" cy="58" r="2.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="149" cy="98" r="2.4" fill="currentColor" fillOpacity="0.32" />
      </g>
    </m.svg>
  );
}
