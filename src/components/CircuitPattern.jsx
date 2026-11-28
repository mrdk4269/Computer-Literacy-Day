import { m } from 'framer-motion';
import { EASE_OUT_SILK } from '../motion/tokens';

/**
 * Restrained embossed circuit-line corner motif with micro digital nodes.
 */
export function CircuitPattern({ className = '' }) {
  return (
    <m.svg
      className={`circuit-pattern ${className}`}
      viewBox="0 0 240 180"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.13 }}
      transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_SILK }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9">
        <path d="M0 28h54v30h28m-82 42h30V78h38m24-78v36h34m-34 88h46v-34h30m54-60h-36v28h-27m80 68h-50v-28h-25M116 36v30h27v24m-63 8h26v34m-8-70h-28" />
        <circle cx="54" cy="28" r="2.2" fill="currentColor" fillOpacity="0.25" />
        <circle cx="82" cy="58" r="2.2" />
        <circle cx="82" cy="78" r="2.2" fill="currentColor" fillOpacity="0.25" />
        <circle cx="132" cy="36" r="2.2" />
        <circle cx="118" cy="124" r="2.2" fill="currentColor" fillOpacity="0.25" />
        <circle cx="173" cy="56" r="2.2" />
        <circle cx="185" cy="124" r="2.2" />
        <circle cx="143" cy="90" r="2.2" fill="currentColor" fillOpacity="0.25" />
        <circle cx="98" cy="98" r="2.2" />
      </g>
    </m.svg>
  );
}
