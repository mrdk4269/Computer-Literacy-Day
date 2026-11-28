import { useEffect, useRef, useState } from 'react';
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CircuitPattern } from './CircuitPattern';
import { Ornament } from './Ornament';
import { CountdownBadge } from './CountdownBadge';
import { downloadInvitationCalendar } from '../utils/calendar';
import {
  cornerVariants,
  invitationBodyVariants,
  invitationCoreVariants,
  invitationFrameVariants,
  invitationScreenVariants,
  SPRING_TACTILE,
  SPRING_TILT,
} from '../motion/tokens';

/**
 * Interface 2: Interactive foil stationery invitation card.
 * Features restrained 3D pointer tilt & foil sheen on desktop, live countdown,
 * one-tap .ics calendar export, and replay control.
 */
export function InvitationCard({ onReplay }) {
  const screenRef = useRef(null);
  const articleRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [calendarSaved, setCalendarSaved] = useState(false);

  const { scrollYProgress } = useScroll({ container: screenRef });
  const topProgressOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  // Motion values for subtle 3D pointer tilt & metallic foil sheen (zero re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawSheen = useMotionValue(0);

  const smoothX = useSpring(rawX, SPRING_TILT);
  const smoothY = useSpring(rawY, SPRING_TILT);
  const sheenOpacity = useSpring(rawSheen, { stiffness: 180, damping: 26 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.4, -2.4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.4, 2.4]);
  const sheenPercentX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenPercentY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);

  const foilBackground = useMotionTemplate`radial-gradient(460px circle at ${sheenPercentX}% ${sheenPercentY}%, rgba(255, 255, 255, 0.55) 0%, rgba(23, 73, 232, 0.045) 38%, transparent 70%)`;

  useEffect(() => {
    articleRef.current?.focus({ preventScroll: true });
  }, []);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse') return;
    const rect = articleRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawY.set(Math.max(-0.5, Math.min(0.5, ny)));
    rawSheen.set(1);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawSheen.set(0);
  };

  const handleAddToCalendar = () => {
    downloadInvitationCalendar();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 2600);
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
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
        >
          {/* Subtle light-catching foil sheen overlay */}
          {!shouldReduceMotion && (
            <m.div
              className="foil-sheen-layer"
              aria-hidden="true"
              style={{
                opacity: sheenOpacity,
                background: foilBackground,
              }}
            />
          )}

          <CircuitPattern className="circuit-top" />
          <CircuitPattern className="circuit-bottom" />

          <m.div className="corner corner-tl" variants={cornerVariants} />
          <m.div className="corner corner-tr" variants={cornerVariants} />
          <m.div className="corner corner-bl" variants={cornerVariants} />
          <m.div className="corner corner-br" variants={cornerVariants} />

          <m.p className="inv-school" variants={invitationCoreVariants}>
            Vikash School of Business Management
          </m.p>

          <Ornament />

          <m.p className="inv-kicker" variants={invitationCoreVariants}>
            You are cordially invited
          </m.p>

          <m.h2
            className="inv-title event-display-title"
            variants={invitationCoreVariants}
          >
            Computer Literacy Day
          </m.h2>

          <m.div className="details" variants={invitationCoreVariants}>
            <div className="detail-item">
              <span className="detail-label">Date</span>
              <strong className="detail-value">02/12/26</strong>
            </div>
            <span className="detail-divider" aria-hidden="true" />
            <div className="detail-item">
              <span className="detail-label">Venue</span>
              <strong className="detail-value">Galary Hall</strong>
            </div>
          </m.div>

          <m.div variants={invitationCoreVariants}>
            <CountdownBadge />
          </m.div>

          <m.p className="welcome-message" variants={invitationBodyVariants}>
            Vikash School of Business Management warmly welcomes you to Computer
            Literacy Day. Join us in celebrating technology, creativity and
            digital knowledge. Your presence will make this occasion even more
            special.
          </m.p>

          <m.p className="closing" variants={invitationBodyVariants}>
            We look forward to welcoming you!
          </m.p>

          <m.div className="card-actions" variants={invitationBodyVariants}>
            <m.button
              type="button"
              className={`action-btn action-btn-primary${calendarSaved ? ' is-saved' : ''}`}
              onClick={handleAddToCalendar}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -1.5, transition: SPRING_TACTILE }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.97, transition: SPRING_TACTILE }
              }
            >
              <svg
                className="action-icon"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                {calendarSaved ? (
                  <path
                    d="M3.2 8.4L6.4 11.4L12.8 4.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <>
                    <rect
                      x="2.2"
                      y="3.2"
                      width="11.6"
                      height="10.6"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M5.2 1.8V4.2M10.8 1.8V4.2M2.5 6.4H13.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
              <span>{calendarSaved ? 'Saved (.ics)' : 'Add to Calendar'}</span>
            </m.button>

            <m.button
              type="button"
              className="action-btn action-btn-ghost"
              onClick={onReplay}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -1.5, transition: SPRING_TACTILE }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.97, transition: SPRING_TACTILE }
              }
            >
              <svg
                className="action-icon"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.2 6.5A5.2 5.2 0 1 1 3.8 10.6M3.2 3.2V6.6H6.6"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Replay</span>
            </m.button>
          </m.div>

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
        </m.article>
      </div>
    </m.section>
  );
}
