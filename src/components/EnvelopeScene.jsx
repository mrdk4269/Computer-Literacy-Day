import { useCallback, useEffect, useRef, useState } from 'react';
import { m, useAnimate, useReducedMotion } from 'framer-motion';
import {
  EASE_FLAP_FOLD,
  EASE_OUT_SILK,
  EASE_PAPER_SETTLE,
  SPRING_TACTILE,
} from '../motion/tokens';

const HOLD_DURATION_MS = 500;
const EARLY_RELEASE_HINT_MS = 1800;

/**
 * Deterministic binary bit trajectories radiating cleanly from the fingerprint seal
 * when unlocked (keeps animations purely on transform + opacity, zero render jitter).
 */
const BINARY_BURST_BITS = [
  { id: 'b0', bit: '0', x: -72, y: -52, delay: 0.02, duration: 0.78, scale: 0.95 },
  { id: 'b1', bit: '1', x: -46, y: -86, delay: 0.04, duration: 0.82, scale: 1.05 },
  { id: 'b2', bit: '1', x: -18, y: -102, delay: 0.03, duration: 0.8, scale: 0.92 },
  { id: 'b3', bit: '0', x: 14, y: -108, delay: 0.05, duration: 0.84, scale: 1.08 },
  { id: 'b4', bit: '1', x: 44, y: -92, delay: 0.04, duration: 0.78, scale: 0.95 },
  { id: 'b5', bit: '0', x: 70, y: -66, delay: 0.06, duration: 0.8, scale: 1.0 },
  { id: 'b6', bit: '1', x: -82, y: -22, delay: 0.07, duration: 0.74, scale: 0.88 },
  { id: 'b7', bit: '0', x: 78, y: -24, delay: 0.08, duration: 0.74, scale: 0.88 },
  { id: 'b8', bit: '1', x: -32, y: -60, delay: 0.09, duration: 0.78, scale: 1.0 },
  { id: 'b9', bit: '0', x: 28, y: -62, delay: 0.1, duration: 0.78, scale: 1.0 },
];

/**
 * Crisp concentric biometric fingerprint line glyph.
 */
function FingerprintGlyph() {
  return (
    <svg
      className="fingerprint-svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8.5 14.5A7.5 7.5 0 0 1 23.5 14.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6.2 17.5A10 10 0 0 1 25.8 17.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11 14.8A5 5 0 0 1 21 14.8C21 18.6 19.8 22 17.6 24.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M13.6 15.2A2.4 2.4 0 0 1 18.4 15.2C18.4 19.2 16.9 22.8 14.4 25.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16 15.6C16 19.2 14.6 22.2 12 24.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.8 18.6C8.8 20.6 9.4 22.3 10.3 23.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M23.2 18.2C23.1 20.4 22.4 22.4 21.1 24.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Direction B Sealed Envelope with Biometric Fingerprint Seal:
 * Press & hold your finger for 0.5s (or press Enter/Space) on the cobalt
 * fingerprint seal to scan, verify, unwrap the belly-band, and open the
 * 3D broadsheet envelope.
 */
export function EnvelopeScene({
  stage,
  onSealPress,
  onOpen,
  onRevealStart,
  onComplete,
}) {
  const [scope, animate] = useAnimate();
  const [flapBehindCard, setFlapBehindCard] = useState(false);
  const [scanState, setScanState] = useState('idle'); // 'idle' | 'scanning' | 'verified'
  const [showHoldHint, setShowHoldHint] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isSealed = stage === 'sealed';

  const holdTimerRef = useRef(null);
  const hintTimerRef = useRef(null);
  const unlockedRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (hintTimerRef.current) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
  }, []);

  const triggerUnlock = useCallback(() => {
    if (unlockedRef.current || !isSealed) return;
    unlockedRef.current = true;
    clearTimers();
    setShowHoldHint(false);
    setScanState('verified');
    onOpen();
  }, [clearTimers, isSealed, onOpen]);

  useEffect(() => {
    if (stage === 'sealed') {
      unlockedRef.current = false;
      setScanState('idle');
      setShowHoldHint(false);
      setFlapBehindCard(false);
    }
  }, [stage]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handlePointerDown = (e) => {
    if (!isSealed || unlockedRef.current) return;
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    onSealPress?.();

    if (shouldReduceMotion) {
      triggerUnlock();
      return;
    }

    setShowHoldHint(false);
    setScanState('scanning');
    clearTimers();
    holdTimerRef.current = window.setTimeout(() => {
      triggerUnlock();
    }, HOLD_DURATION_MS);
  };

  const resetHoldWithHint = () => {
    if (!isSealed || unlockedRef.current || scanState !== 'scanning') return;
    clearTimers();
    setScanState('idle');
    setShowHoldHint(true);
    hintTimerRef.current = window.setTimeout(() => {
      setShowHoldHint(false);
    }, EARLY_RELEASE_HINT_MS);
  };

  const handlePointerUp = () => {
    resetHoldWithHint();
  };

  const handlePointerCancel = () => {
    if (!isSealed || unlockedRef.current) return;
    resetHoldWithHint();
  };

  const handleKeyDown = (e) => {
    if (e.repeat || !isSealed || unlockedRef.current || scanState !== 'idle') {
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSealPress?.();
      if (shouldReduceMotion) {
        triggerUnlock();
        return;
      }
      setShowHoldHint(false);
      setScanState('scanning');
      clearTimers();
      holdTimerRef.current = window.setTimeout(() => {
        triggerUnlock();
      }, HOLD_DURATION_MS);
    }
  };

  useEffect(() => {
    if (stage !== 'opening') return;

    let active = true;
    const controls = [];
    const timers = [];

    const track = (anim) => {
      controls.push(anim);
      return anim;
    };

    const runSequence = async () => {
      try {
        const hintFade = track(
          animate(
            '.seal-prompt',
            { opacity: 0, y: 4 },
            { duration: 0.2, delay: 0.14, ease: EASE_OUT_SILK }
          )
        );
        const sealBreak = track(
          animate(
            '.wax-seal-button',
            {
              y: [0, -6, -42],
              rotate: [0, -2, -6],
              scale: [1, 1.06, 0.84],
              opacity: [1, 1, 0],
            },
            {
              duration: 0.42,
              delay: 0.1,
              times: [0, 0.24, 1],
              ease: EASE_OUT_SILK,
            }
          )
        );

        const bandSlide = track(
          animate(
            '.belly-band',
            { x: [0, 44], opacity: [1, 0], scale: [1, 0.97] },
            { duration: 0.38, delay: 0.2, ease: EASE_OUT_SILK }
          )
        );

        const flapRotate = track(
          animate(
            '.envelope-flap',
            { rotateX: [0, 180] },
            { duration: 0.78, delay: 0.34, ease: EASE_FLAP_FOLD }
          )
        );

        timers.push(
          window.setTimeout(() => {
            if (active) setFlapBehindCard(true);
          }, 660)
        );

        const innerShadow = track(
          animate(
            '.inner-shadow',
            { opacity: [0, 0.65], scaleY: [0.4, 1] },
            { duration: 0.42, delay: 0.5, ease: EASE_OUT_SILK }
          )
        );

        const cardRise = track(
          animate(
            '.invitation-card',
            { y: ['0%', '-48%'], scale: [0.98, 1] },
            { duration: 0.66, delay: 0.7, ease: EASE_PAPER_SETTLE }
          )
        );

        await Promise.all([
          hintFade,
          sealBreak,
          bandSlide,
          flapRotate,
          innerShadow,
          cardRise,
        ]);
        if (!active) return;

        onRevealStart?.();

        const cardHandoff = track(
          animate(
            '.invitation-card',
            { y: '-56%', scale: 1.03, opacity: 0 },
            { duration: 0.34, ease: EASE_PAPER_SETTLE }
          )
        );
        const envelopeExit = track(
          animate(
            '.envelope-wrap',
            { y: 36, opacity: 0, scale: 0.96 },
            { duration: 0.34, ease: EASE_OUT_SILK }
          )
        );
        const shadowExit = track(
          animate(
            '.envelope-ambient-shadow',
            { opacity: 0, scale: 0.92 },
            { duration: 0.3, ease: EASE_OUT_SILK }
          )
        );

        await Promise.all([cardHandoff, envelopeExit, shadowExit]);
        if (active) onComplete?.();
      } catch {
        if (active) {
          onRevealStart?.();
          onComplete?.();
        }
      }
    };

    runSequence();

    return () => {
      active = false;
      timers.forEach((id) => window.clearTimeout(id));
      controls.forEach((ctrl) => ctrl?.stop?.());
    };
  }, [animate, onComplete, onRevealStart, stage]);

  const promptText =
    scanState === 'verified'
      ? 'VERIFIED · OPENING'
      : scanState === 'scanning'
        ? 'SCANNING FINGERPRINT...'
        : showHoldHint
          ? 'HOLD SEAL FOR 0.5s TO OPEN'
          : 'HOLD FINGER ON SEAL TO OPEN';

  return (
    <m.section
      className="envelope-scene"
      ref={scope}
      aria-label="Invitation envelope"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.35, ease: EASE_OUT_SILK } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <m.div
        className="envelope-stage"
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.52, ease: EASE_PAPER_SETTLE }}
      >
        <div className="envelope-ambient-shadow" aria-hidden="true" />

        <div className="envelope-wrap">
          <div className="envelope-back" />
          <div className="envelope-cavity" />

          {/* Preview broadsheet card tucked inside the navy envelope */}
          <div className="invitation-card" aria-hidden="true">
            <div className="card-mini-masthead">
              <p className="card-school">Vikash School of Business Management</p>
              <p className="card-kicker">You are cordially invited</p>
            </div>
            <div className="card-mini-body">
              <h2>World Computer Literacy Day</h2>
              <span className="card-rule short" />
              <p className="card-date">02/12/26</p>
              <p className="card-venue">Convention Hall</p>
            </div>
          </div>

          <div className="inner-shadow" aria-hidden="true" />

          <div className="envelope-front" aria-hidden="true">
            <div className="front-left" />
            <div className="front-right" />
            <div className="front-bottom" />
          </div>

          <div
            className="envelope-flap"
            style={{ zIndex: flapBehindCard ? 2 : 6 }}
            aria-hidden="true"
          >
            <div className="flap-face flap-face-outer" />
            <div className="flap-face flap-face-inner" />
          </div>

          {/* Deep-navy & technical-mono belly-band */}
          <div className="belly-band">
            <div className="band-inner-border" aria-hidden="true" />
            <span className="band-corner band-corner-tl" aria-hidden="true" />
            <span className="band-corner band-corner-tr" aria-hidden="true" />
            <span className="band-corner band-corner-bl" aria-hidden="true" />
            <span className="band-corner band-corner-br" aria-hidden="true" />

            <span className="band-badge">// INVITATION · CLD-2026</span>
            <p className="band-school">Vikash School of Business Management</p>
            <p className="band-kicker">Welcomes you to</p>
            <h1 className="band-title">World Computer Literacy Day</h1>

            <div className="band-meta">
              <span className="band-crest" title="Official school logo placeholder">
                <svg viewBox="0 0 28 24" fill="none" aria-hidden="true">
                  <path
                    d="M14 2L24 6.2V12.4C24 17.6 19.8 21.1 14 22.6C8.2 21.1 4 17.6 4 12.4V6.2L14 2Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <circle cx="14" cy="11.5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span>02.12.26 · CONVENTION HALL</span>
              </span>
            </div>
          </div>

          {/* Interactive biometric fingerprint wax seal */}
          <m.button
            type="button"
            className={`wax-seal-button${scanState === 'scanning' ? ' is-scanning' : ''}${scanState === 'verified' ? ' is-verified' : ''}`}
            disabled={!isSealed}
            aria-label="Press and hold fingerprint seal for 0.5 seconds to open the World Computer Literacy Day invitation"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerCancel}
            onPointerCancel={handlePointerCancel}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={handleKeyDown}
            whileHover={
              shouldReduceMotion || !isSealed
                ? undefined
                : { scale: 1.06, y: -2, transition: SPRING_TACTILE }
            }
            whileTap={
              shouldReduceMotion || !isSealed
                ? undefined
                : { scale: 0.95, transition: SPRING_TACTILE }
            }
          >
            {/* Outer progress ring */}
            <svg
              className="seal-progress-ring"
              viewBox="0 0 68 68"
              aria-hidden="true"
            >
              <circle
                className="seal-progress-track"
                cx="34"
                cy="34"
                r="31"
              />
              <m.circle
                className="seal-progress-arc"
                cx="34"
                cy="34"
                r="31"
                initial={{ pathLength: 0 }}
                animate={{
                  pathLength:
                    scanState === 'verified'
                      ? 1
                      : scanState === 'scanning'
                        ? 1
                        : 0,
                }}
                transition={{
                  duration:
                    scanState === 'verified'
                      ? 0.14
                      : scanState === 'scanning'
                        ? HOLD_DURATION_MS / 1000
                        : 0.2,
                  ease: scanState === 'scanning' ? 'linear' : EASE_OUT_SILK,
                }}
              />
            </svg>

            <span className="wax-seal-ring" aria-hidden="true" />

            <span className="seal-sensor-viewport" aria-hidden="true">
              <FingerprintGlyph />
              {scanState === 'scanning' && !shouldReduceMotion && (
                <m.span
                  className="fingerprint-scan-beam"
                  initial={{ y: -16 }}
                  animate={{ y: 16 }}
                  transition={{
                    duration: 0.52,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                  }}
                />
              )}
            </span>
          </m.button>

          {/* Binary 0 / 1 pulse burst when seal opens */}
          {stage === 'opening' && !shouldReduceMotion && (
            <div className="binary-burst-layer" aria-hidden="true">
              <m.span
                className="binary-pulse-halo"
                initial={{ scale: 0.8, opacity: 0.7 }}
                animate={{ scale: 2.15, opacity: 0 }}
                transition={{ duration: 0.68, ease: EASE_OUT_SILK }}
              />
              {BINARY_BURST_BITS.map((item) => (
                <m.span
                  key={item.id}
                  className={`binary-bit${item.bit === '1' ? ' is-one' : ''}`}
                  initial={{ x: 0, y: 0, scale: 0.45, opacity: 0 }}
                  animate={{
                    x: item.x,
                    y: item.y,
                    scale: [0.45, item.scale, item.scale * 0.85],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: item.duration,
                    delay: item.delay,
                    times: [0, 0.25, 1],
                    ease: EASE_OUT_SILK,
                  }}
                >
                  {item.bit}
                </m.span>
              ))}
            </div>
          )}

          <p className="seal-prompt" aria-live="polite">
            {promptText}
          </p>
        </div>
      </m.div>
    </m.section>
  );
}
