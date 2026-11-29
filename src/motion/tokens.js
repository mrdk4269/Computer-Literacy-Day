/**
 * Shared Framer Motion timing curves, springs, and variants
 * for Direction B — Editorial Tech Broadsheet.
 */

export const EASE_OUT_SILK = [0.22, 1, 0.36, 1];
export const EASE_PAPER_SETTLE = [0.24, 0.88, 0.28, 1];
export const EASE_FLAP_FOLD = [0.42, 0, 0.2, 1];

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

export const SPRING_TILT = {
  stiffness: 165,
  damping: 24,
  mass: 0.65,
};

export const ornamentContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

export const ornamentRuleVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.38, ease: EASE_OUT_SILK },
  },
};

export const ornamentGemVariants = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: EASE_OUT_SILK },
  },
};

export const invitationScreenVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_OUT_SILK },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: { duration: 0.26, ease: EASE_OUT_SILK },
  },
};

export const invitationFrameVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.52,
      ease: EASE_PAPER_SETTLE,
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
};

export const invitationCoreVariants = {
  hidden: { opacity: 0.72, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EASE_OUT_SILK },
  },
};

export const invitationBodyVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: EASE_OUT_SILK },
  },
};

export const cornerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 0.85,
    transition: { duration: 0.42, delay: 0.1, ease: EASE_OUT_SILK },
  },
};

export const highlightsDrawerVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.26, ease: EASE_OUT_SILK },
      opacity: { duration: 0.18, ease: EASE_OUT_SILK },
    },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.32, ease: EASE_OUT_SILK },
      opacity: { duration: 0.26, delay: 0.06, ease: EASE_OUT_SILK },
    },
  },
};
