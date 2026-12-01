import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CircuitPattern } from './CircuitPattern';
import { Ornament } from './Ornament';
import { CountdownBadge } from './CountdownBadge';
import { TechDecorations } from './TechDecorations';
import { PcbBorderFrame } from './PcbBorderFrame';
import {
  highlightsDrawerVariants,
  invitationBodyVariants,
  invitationCoreVariants,
  invitationFrameVariants,
  invitationScreenVariants,
  SPRING_TILT,
} from '../motion/tokens';

const COLLEGE_LOGO_SRC = encodeURI('/collage logo/VS.png');

const HIGHLIGHTS = [
  { code: '01', title: 'Welcoming of Guest' },
  { code: '02', title: 'Welcome Speech' },
  { code: '03', title: 'Teachers Address' },
  { code: '04', title: 'Role Play by BCA 1st Year' },
  { code: '05', title: 'Speech by Soumya Priyadarshini, Academic Coordinator' },
  { code: '06', title: 'Speech by Deepak Kumar Nayak, Vice Principal, VSBM' },
  { code: '07', title: 'Address by Dr. K. Pradhan, Principal, VSBM' },
  { code: '08', title: 'Cake Cutting' },
  { code: '09', title: 'Different Tech Competitions and Prize Distribution' },
];

/**
 * Interface 2: Luminous Ice-White & Powder-Sky Blue Invitation Card.
 * Interactive 3D tilt & GPU-composited foil sheen respond to both mouse hover
 * and mobile touch/drag, plus a subtle passive foil light-sweep.
 */
export function InvitationCard({ audioStatus, onToggleAudio, onReplayAudio }) {
  const screenRef = useRef(null);
  const articleRef = useRef(null);
  const isTouchingRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const [highlightsOpen, setHighlightsOpen] = useState(false);

  const { scrollYProgress } = useScroll({ container: screenRef });
  const topProgressOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  // GPU-composited 3D tilt & interactive foil sheen (works on both mobile touch & desktop mouse)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawSheen = useMotionValue(0);

  const smoothX = useSpring(rawX, SPRING_TILT);
  const smoothY = useSpring(rawY, SPRING_TILT);
  const sheenOpacity = useSpring(rawSheen, { stiffness: 190, damping: 26 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['-35%', '35%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['-25%', '25%']);

  useEffect(() => {
    articleRef.current?.focus({ preventScroll: true });
  }, []);

  // Optional gentle gyroscope tilt when supported (HTTPS / mobile browsers that allow it)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (!isCoarse || !('DeviceOrientationEvent' in window)) return;

    const handleOrientation = (e) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
      const ny = Math.max(-0.5, Math.min(0.5, (e.beta - 40) / 45));
      rawX.set(nx);
      rawY.set(ny);
      rawSheen.set(0.65);
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [rawSheen, rawX, rawY, shouldReduceMotion]);

  const updateTiltFromClient = (clientX, clientY) => {
    const rect = articleRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = (clientX - rect.left) / rect.width - 0.5;
    const ny = (clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawY.set(Math.max(-0.5, Math.min(0.5, ny)));
    rawSheen.set(1);
  };

  const resetTilt = () => {
    isTouchingRef.current = false;
    rawX.set(0);
    rawY.set(0);
    rawSheen.set(0);
  };

  const handlePointerDown = (e) => {
    if (shouldReduceMotion) return;
    if (e.target.closest('button')) return;
    if (e.pointerType !== 'mouse') {
      isTouchingRef.current = true;
    }
    updateTiltFromClient(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (shouldReduceMotion) return;
    if (e.pointerType !== 'mouse' && !isTouchingRef.current) return;
    updateTiltFromClient(e.clientX, e.clientY);
  };

  return (
    <m.section
      ref={screenRef}
      className="invitation-screen"
      aria-label="Event invitation"
      variants={invitationScreenVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <m.div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{
          scaleX: scrollYProgress,
          opacity: topProgressOpacity,
        }}
      />

      <div className="invitation-perspective">
        <m.article
          ref={articleRef}
          tabIndex={-1}
          className="paper-frame invitation-frame"
          variants={invitationFrameVariants}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={resetTilt}
          onPointerCancel={resetTilt}
          onPointerLeave={resetTilt}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                }
          }
        >
          {/* GPU-composited interactive foil glare (transform + opacity only) */}
          {!shouldReduceMotion && (
            <m.div
              className="foil-sheen-layer"
              aria-hidden="true"
              style={{
                opacity: sheenOpacity,
                x: sheenX,
                y: sheenY,
              }}
            />
          )}

          {/* Subtle passive foil light-sweep across the card */}
          {!shouldReduceMotion && (
            <m.div
              className="foil-auto-sweep"
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: ['-120%', '240%'] }}
              transition={{
                duration: 2.6,
                delay: 0.4,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            />
          )}

          <CircuitPattern className="circuit-top" />
          <CircuitPattern className="circuit-top-right" mirrored />
          <CircuitPattern className="circuit-bottom" rotated />

          <TechDecorations />

          {/* Soft translucent sky-blue corner waves */}
          <svg
            className="card-sky-waves"
            viewBox="0 0 600 800"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 610 C130 650 185 740 280 800 L0 800 Z"
              fill="url(#skyWaveLeft)"
            />
            <path
              d="M600 545 C470 590 420 700 295 800 L600 800 Z"
              fill="url(#skyWaveRight)"
            />
            <defs>
              <linearGradient id="skyWaveLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#cfe0fd" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#b8d0fc" stopOpacity="0.68" />
              </linearGradient>
              <linearGradient id="skyWaveRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c5dafc" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#aecafc" stopOpacity="0.72" />
              </linearGradient>
            </defs>
          </svg>

          <PcbBorderFrame />

          {/* Clean Ice-White Masthead */}
          <m.header className="card-masthead-banner" variants={invitationCoreVariants}>
            <div className="broadsheet-masthead">
              <span className="masthead-tag">EDITION // 2026</span>
              <span className="masthead-tag">CLD · VSBM</span>
            </div>

            <div className="inv-logo-wrap">
              <img
                className="inv-college-logo"
                src={COLLEGE_LOGO_SRC}
                alt="Vikash School of Business Management, Bargarh"
              />
            </div>

            <Ornament />

            <p className="inv-kicker">You are cordially invited</p>
          </m.header>

          <div className="card-body-sheet">
            <m.h2
              className="inv-title event-display-title"
              variants={invitationCoreVariants}
            >
              World Computer Literacy Day
            </m.h2>

            <m.div className="details" variants={invitationCoreVariants}>
              <div className="detail-item">
                <span className="detail-label">DATE //</span>
                <strong className="detail-value">02/12/26</strong>
              </div>
              <span className="detail-divider" aria-hidden="true" />
              <div className="detail-item">
                <span className="detail-label">VENUE //</span>
                <strong className="detail-value">Convention Hall</strong>
              </div>
            </m.div>

            <m.div variants={invitationCoreVariants}>
              <CountdownBadge />
            </m.div>

            <m.div className="audio-controls" variants={invitationCoreVariants}>
              <button
                type="button"
                className={`audio-toggle-btn${audioStatus === 'playing' ? ' is-playing' : ''}`}
                onClick={onToggleAudio}
                aria-pressed={audioStatus === 'playing'}
                aria-label={
                  audioStatus === 'playing'
                    ? 'Pause invitation voiceover'
                    : audioStatus === 'ended'
                      ? 'Replay invitation voiceover'
                      : 'Play invitation voiceover'
                }
              >
                {audioStatus === 'playing' ? (
                  <svg className="audio-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="3.5" y="3" width="3" height="10" rx="1" fill="currentColor" />
                    <rect x="9.5" y="3" width="3" height="10" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg className="audio-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4.5 3.3L12.5 8L4.5 12.7V3.3Z" fill="currentColor" />
                  </svg>
                )}
                <span>
                  {audioStatus === 'playing'
                    ? 'Voice Invite · Playing'
                    : audioStatus === 'ended'
                      ? 'Replay Voice Invite'
                      : 'Play Voice Invite'}
                </span>
              </button>

              {audioStatus !== 'idle' && audioStatus !== 'ended' && (
                <button
                  type="button"
                  className="audio-replay-btn"
                  onClick={onReplayAudio}
                  aria-label="Restart invitation voiceover"
                  title="Restart voiceover"
                >
                  <svg className="audio-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 7.5A4.5 4.5 0 1 1 5 11.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M3.5 4.2V7.6H6.9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </m.div>

            <m.p className="welcome-message" variants={invitationBodyVariants}>
              Vikash School of Business Management warmly welcomes you to World
              Computer Literacy Day. Join us in celebrating technology,
              creativity and digital knowledge. Your presence will make this
              occasion even more special.
            </m.p>

            {/* Expandable Program Highlights section */}
            <m.div className="highlights-block" variants={invitationBodyVariants}>
              <button
                type="button"
                className="highlights-toggle"
                aria-expanded={highlightsOpen}
                aria-controls="program-highlights-panel"
                onClick={() => setHighlightsOpen((open) => !open)}
              >
                <span className="highlights-toggle-left">
                  <span className="highlights-code">
                    {String(HIGHLIGHTS.length).padStart(2, '0')} SESSIONS
                  </span>
                  <span className="highlights-heading">Program Highlights</span>
                </span>
                <m.svg
                  className="highlights-chevron"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  animate={{ rotate: highlightsOpen ? 180 : 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path
                    d="M4 6.2L8 10.2L12 6.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </m.svg>
              </button>

              <AnimatePresence initial={false}>
                {highlightsOpen && (
                  <m.div
                    id="program-highlights-panel"
                    className="highlights-drawer"
                    variants={highlightsDrawerVariants}
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                  >
                    <ul className="highlights-list">
                      {HIGHLIGHTS.map((item) => (
                        <li key={item.code} className="highlight-row">
                          <span className="highlight-index">{item.code}</span>
                          <div className="highlight-copy">
                            <strong>{item.title}</strong>
                            {item.note && <span>{item.note}</span>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>

            <m.p className="closing" variants={invitationBodyVariants}>
              We look forward to welcoming you!
            </m.p>

            <m.div
              className="bottom-flourish"
              aria-hidden="true"
              variants={invitationBodyVariants}
            >
              <span>—</span>
              <i className="flourish-node" />
              <span>✦</span>
              <i className="flourish-node" />
              <span>—</span>
            </m.div>

            <m.footer className="card-footer" variants={invitationBodyVariants}>
              Created by Deepak Kumar Sahu
            </m.footer>
          </div>
        </m.article>
      </div>
    </m.section>
  );
}
