import { m, useReducedMotion } from 'framer-motion';
import { EASE_OUT_SILK } from '../motion/tokens';

/**
 * Option 2: Precision PCB / Circuit-Trace Border Frame.
 * Renders four L-channel corner circuit SVGs and four centered edge trace rails
 * strictly inside the outer 6px–18px perimeter channel so card content stays clear
 * at every mobile and desktop viewport.
 */
function PcbCorner({ className, transform }) {
  return (
    <svg
      className={`pcb-corner ${className}`}
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
    >
      <g transform={transform}>
        {/* Outer royal-blue trace with 45° bend */}
        <path
          d="M6 76V22l8-8V6h62"
          stroke="#2455C5"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner sky-cyan parallel trace */}
        <path
          d="M12 82V34l-4-4V16l8-8h14l4 4h48"
          stroke="#0EA5E9"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.88"
        />
        {/* Corner solder-pad nodes */}
        <circle cx="11" cy="11" r="3" fill="#EFF6FF" stroke="#2455C5" strokeWidth="1.3" />
        <circle cx="11" cy="11" r="1.25" fill="#F59E0B" />
        <circle cx="44" cy="12" r="2.1" fill="#EFF6FF" stroke="#0EA5E9" strokeWidth="1.15" />
        <circle cx="12" cy="44" r="2.1" fill="#EFF6FF" stroke="#0EA5E9" strokeWidth="1.15" />
        <circle cx="76" cy="6" r="1.9" fill="#2455C5" />
        <circle cx="6" cy="76" r="1.9" fill="#2455C5" />
        <circle cx="82" cy="12" r="1.5" fill="#E05A47" />
        <circle cx="12" cy="82" r="1.5" fill="#E05A47" />
      </g>
    </svg>
  );
}

export function PcbBorderFrame() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      className="pcb-border-frame"
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_SILK }}
    >
      {/* 4 Corner PCB Traces */}
      <PcbCorner className="pcb-corner-tl" />
      <PcbCorner className="pcb-corner-tr" transform="translate(88 0) scale(-1 1)" />
      <PcbCorner className="pcb-corner-bl" transform="translate(0 88) scale(1 -1)" />
      <PcbCorner className="pcb-corner-br" transform="translate(88 88) scale(-1 -1)" />

      {/* Top centered PCB trace bridge */}
      <svg
        className="pcb-edge pcb-edge-top"
        viewBox="0 0 260 16"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M4 8h58l6-4h40l6 4h32l6-4h40l6 4h58"
          stroke="#2455C5"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.72"
        />
        <path
          d="M28 12h42l4-2h112l4 2h42"
          stroke="#0EA5E9"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="130" cy="8" r="2.4" fill="#EFF6FF" stroke="#2455C5" strokeWidth="1.2" />
        <circle cx="130" cy="8" r="1" fill="#F59E0B" />
        <circle cx="62" cy="8" r="1.7" fill="#0EA5E9" />
        <circle cx="198" cy="8" r="1.7" fill="#0EA5E9" />
      </svg>

      {/* Bottom centered PCB trace bridge */}
      <svg
        className="pcb-edge pcb-edge-bottom"
        viewBox="0 0 260 16"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M4 8h58l6 4h40l6-4h32l6 4h40l6-4h58"
          stroke="#2455C5"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.72"
        />
        <path
          d="M28 4h42l4 2h112l4-2h42"
          stroke="#0EA5E9"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="130" cy="8" r="2.4" fill="#EFF6FF" stroke="#2455C5" strokeWidth="1.2" />
        <circle cx="130" cy="8" r="1" fill="#F59E0B" />
        <circle cx="62" cy="8" r="1.7" fill="#0EA5E9" />
        <circle cx="198" cy="8" r="1.7" fill="#0EA5E9" />
      </svg>

      {/* Left centered PCB trace rail */}
      <svg
        className="pcb-edge pcb-edge-left"
        viewBox="0 0 16 260"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M8 4v58l-4 6v40l4 6v32l-4 6v40l4 6v58"
          stroke="#2455C5"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.72"
        />
        <path
          d="M12 32v44l-2 4v100l2 4v44"
          stroke="#0EA5E9"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="8" cy="130" r="2.4" fill="#EFF6FF" stroke="#2455C5" strokeWidth="1.2" />
        <circle cx="8" cy="130" r="1" fill="#F59E0B" />
        <circle cx="8" cy="62" r="1.7" fill="#0EA5E9" />
        <circle cx="8" cy="198" r="1.7" fill="#0EA5E9" />
      </svg>

      {/* Right centered PCB trace rail */}
      <svg
        className="pcb-edge pcb-edge-right"
        viewBox="0 0 16 260"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M8 4v58l4 6v40l-4 6v32l4 6v40l-4 6v58"
          stroke="#2455C5"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.72"
        />
        <path
          d="M4 32v44l2 4v100l-2 4v44"
          stroke="#0EA5E9"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="8" cy="130" r="2.4" fill="#EFF6FF" stroke="#2455C5" strokeWidth="1.2" />
        <circle cx="8" cy="130" r="1" fill="#F59E0B" />
        <circle cx="8" cy="62" r="1.7" fill="#0EA5E9" />
        <circle cx="8" cy="198" r="1.7" fill="#0EA5E9" />
      </svg>
    </m.div>
  );
}
