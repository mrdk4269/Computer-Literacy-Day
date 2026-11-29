import { useReducedMotion } from 'framer-motion';

/**
 * Varied binary rain drops across depth layers (sizes, speeds, offsets, and bit lengths)
 * so drops fall organically like rain rather than uniform solid lines.
 */
const BINARY_DROPS = [
  { id: 'd1', left: '4%', bits: '0101100101', duration: '5.6s', delay: '-1.2s', size: 13, opacity: 0.42, mobile: true },
  { id: 'd2', left: '9%', bits: '1011010010110', duration: '8.4s', delay: '-6.1s', size: 11, opacity: 0.22, mobile: false },
  { id: 'd3', left: '15%', bits: '01101011', duration: '4.8s', delay: '-3.4s', size: 14, opacity: 0.48, mobile: true },
  { id: 'd4', left: '21%', bits: '110010100101101', duration: '9.2s', delay: '-4.9s', size: 10, opacity: 0.18, mobile: false },
  { id: 'd5', left: '27%', bits: '010011010110', duration: '6.3s', delay: '-0.8s', size: 12, opacity: 0.34, mobile: true },
  { id: 'd6', left: '34%', bits: '101001110', duration: '5.1s', delay: '-4.1s', size: 13, opacity: 0.4, mobile: false },
  { id: 'd7', left: '40%', bits: '00110101101001', duration: '7.8s', delay: '-2.7s', size: 11, opacity: 0.24, mobile: true },
  { id: 'd8', left: '47%', bits: '110100101', duration: '4.5s', delay: '-1.9s', size: 14, opacity: 0.36, mobile: false },
  { id: 'd9', left: '53%', bits: '01010110110010', duration: '8.9s', delay: '-7.3s', size: 10, opacity: 0.2, mobile: true },
  { id: 'd10', left: '60%', bits: '10011010110', duration: '6.0s', delay: '-3.8s', size: 13, opacity: 0.38, mobile: false },
  { id: 'd11', left: '67%', bits: '01110100101', duration: '5.3s', delay: '-0.4s', size: 14, opacity: 0.46, mobile: true },
  { id: 'd12', left: '73%', bits: '10110010011010', duration: '8.1s', delay: '-5.5s', size: 11, opacity: 0.22, mobile: false },
  { id: 'd13', left: '79%', bits: '0100001101', duration: '4.9s', delay: '-2.3s', size: 13, opacity: 0.42, mobile: true },
  { id: 'd14', left: '85%', bits: '11010100101101', duration: '9.5s', delay: '-6.8s', size: 10, opacity: 0.18, mobile: false },
  { id: 'd15', left: '90%', bits: '01101010110', duration: '6.6s', delay: '-4.4s', size: 12, opacity: 0.35, mobile: true },
  { id: 'd16', left: '95%', bits: '10101101', duration: '5.2s', delay: '-1.5s', size: 14, opacity: 0.44, mobile: true },
  { id: 'd17', left: '18%', bits: '100101101001', duration: '7.4s', delay: '-5.9s', size: 11, opacity: 0.24, mobile: true },
  { id: 'd18', left: '63%', bits: '010110101', duration: '5.8s', delay: '-3.1s', size: 12, opacity: 0.3, mobile: true },
];

/**
 * GPU-composited staggered binary rain background.
 * Each drop falls independently at its own speed, length, depth opacity, and offset.
 */
export function BinaryBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`binary-bg${shouldReduceMotion ? ' is-reduced' : ''}`}
      aria-hidden="true"
    >
      {BINARY_DROPS.map((drop) => (
        <span
          key={drop.id}
          className={`binary binary-drop${drop.mobile ? '' : ' desktop-only'}`}
          style={{
            left: drop.left,
            fontSize: `${drop.size}px`,
            '--drop-opacity': drop.opacity,
            '--drop-duration': drop.duration,
            '--drop-delay': drop.delay,
          }}
        >
          {drop.bits}
        </span>
      ))}
    </div>
  );
}
