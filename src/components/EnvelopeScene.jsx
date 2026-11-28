import { useEffect, useState } from 'react';
import { m, useAnimate, useReducedMotion } from 'framer-motion';
import {
  EASE_FLAP_FOLD,
  EASE_OUT_SILK,
  EASE_PAPER_SETTLE,
  SPRING_TACTILE,
} from '../motion/tokens';

/**
 * Primary opening experience:
 * Starts directly on a sealed cotton-paper envelope wrapped in a printed
 * stationery belly-band. Tapping the cobalt wax seal unwraps the band,
 * opens the 3D flap, extracts the invitation card, and hands off seamlessly
 * to the full interactive invitation card with zero blank frames.
 */
export function EnvelopeScene({
  stage,
  onOpen,
  onRevealStart,
  onComplete,
}) {
  const [scope, animate] = useAnimate();
  const [flapBehindCard, setFlapBehindCard] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isSealed = stage === 'sealed';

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
        // 1. Fade out tap cue & release wax seal upward
        const hintFade = track(
          animate(
            '.seal-prompt',
            { opacity: 0, y: 4 },
            { duration: 0.16, ease: EASE_OUT_SILK }
          )
        );
        const sealBreak = track(
          animate(
            '.wax-seal-button',
            {
              y: [0, -6, -42],
              rotate: [0, -2, -7],
              scale: [1, 1.06, 0.82],
              opacity: [1, 1, 0],
            },
            { duration: 0.4, times: [0, 0.24, 1], ease: EASE_OUT_SILK }
          )
        );

        // 2. Belly-band unfastens and glides off smoothly
        const bandSlide = track(
          animate(
            '.belly-band',
            { x: [0, 42], opacity: [1, 0], scale: [1, 0.97] },
            { duration: 0.38, delay: 0.14, ease: EASE_OUT_SILK }
          )
        );

        // 3. 3D flap folds open
        const flapRotate = track(
          animate(
            '.envelope-flap',
            { rotateX: [0, 180] },
            { duration: 0.78, delay: 0.28, ease: EASE_FLAP_FOLD }
          )
        );

        // Step flap behind the rising card once past 90deg
        timers.push(
          window.setTimeout(() => {
            if (active) setFlapBehindCard(true);
          }, 600)
        );

        // 4. Inner pocket shadow deepens
        const innerShadow = track(
          animate(
            '.inner-shadow',
            { opacity: [0, 0.65], scaleY: [0.4, 1] },
            { duration: 0.42, delay: 0.44, ease: EASE_OUT_SILK }
          )
        );

        // 5. Invitation card slides smoothly upward while staying anchored in the pocket
        const cardRise = track(
          animate(
            '.invitation-card',
            { y: ['0%', '-48%'], scale: [0.98, 1] },
            { duration: 0.66, delay: 0.64, ease: EASE_PAPER_SETTLE }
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

        // 6. Mount full invitation card behind while envelope recedes cleanly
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

          {/* Preview card tucked inside envelope pocket */}
          <div className="invitation-card" aria-hidden="true">
            <span className="card-rule" />
            <p className="card-school">Vikash School of Business Management</p>
            <p className="card-kicker">You are cordially invited</p>
            <h2>Computer Literacy Day</h2>
            <span className="card-rule short" />
            <p className="card-date">02/12/26</p>
            <p className="card-venue">Galary Hall</p>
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

          {/* Paper belly-band wrapped across the sealed envelope */}
          <div className="belly-band">
            <div className="band-inner-border" aria-hidden="true" />
            <span className="band-corner band-corner-tl" aria-hidden="true" />
            <span className="band-corner band-corner-tr" aria-hidden="true" />
            <span className="band-corner band-corner-bl" aria-hidden="true" />
            <span className="band-corner band-corner-br" aria-hidden="true" />

            <p className="band-school">Vikash School of Business Management</p>
            <p className="band-kicker">Welcomes you to</p>
            <h1 className="band-title">Computer Literacy Day</h1>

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
                <span>VSBM · 2026</span>
              </span>
            </div>
          </div>

          {/* Interactive cobalt wax seal trigger */}
          <m.button
            type="button"
            className="wax-seal-button"
            onClick={onOpen}
            disabled={!isSealed}
            aria-label="Tap cobalt wax seal to open the Computer Literacy Day invitation"
            whileHover={
              shouldReduceMotion || !isSealed
                ? undefined
                : { scale: 1.07, y: -2, transition: SPRING_TACTILE }
            }
            whileTap={
              shouldReduceMotion || !isSealed
                ? undefined
                : { scale: 0.93, y: 1, transition: SPRING_TACTILE }
            }
          >
            <span className="wax-seal-ring" aria-hidden="true" />
            <span className="wax-seal-monogram" aria-hidden="true">
              V
            </span>
          </m.button>

          <p className="seal-prompt" aria-hidden="true">
            Tap seal to open
          </p>
        </div>
      </m.div>
    </m.section>
  );
}
