import { useMemo } from 'react';

function randBetween(min, max) {
  return min + Math.random() * (max - min);
}

function makeJitter(dxRange, dyRange, baseRot, rotRange) {
  return {
    '--deco-x': `${randBetween(-dxRange, dxRange).toFixed(1)}px`,
    '--deco-y': `${randBetween(-dyRange, dyRange).toFixed(1)}px`,
    '--deco-rot': `${(baseRot + randBetween(-rotRange, rotRange)).toFixed(1)}deg`,
  };
}

/**
 * Colorful, organically staggered SVG and CSS background technology illustrations
 * across the top, middle, and bottom corner margins of the invitation card.
 * Each mount applies subtle bounded jitter so positions feel natural and non-grid
 * while staying strictly outside text and interactive controls.
 */
export function TechDecorations() {
  const layout = useMemo(() => {
    const swapMidLeft = Math.random() > 0.5;
    const swapMidRight = Math.random() > 0.5;
    const swapBottom = Math.random() > 0.5;

    return {
      nodesTop: makeJitter(5, 8, -8, 6),
      monitor: makeJitter(5, 10, 6, 6),
      midLeftTop: makeJitter(5, 10, -10, 6),
      midLeftBottom: makeJitter(5, 10, 7, 6),
      midRightTop: makeJitter(5, 10, 8, 6),
      midRightBottom: makeJitter(5, 10, -6, 6),
      bottomLeft: makeJitter(4, 5, -7, 5),
      bottomRight: makeJitter(4, 5, 7, 5),
      spark1: makeJitter(8, 8, 12, 18),
      spark2: makeJitter(8, 8, -14, 18),
      spark3: makeJitter(6, 6, 15, 20),
      swapMidLeft,
      swapMidRight,
      swapBottom,
    };
  }, []);

  const chipSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 64 64"
      fill="none"
    >
      <path
        d="M23 8v7M32 8v7M41 8v7M23 49v7M32 49v7M41 49v7M8 23h7M8 32h7M8 41h7M49 23h7M49 32h7M49 41h7"
        stroke="#F59E0B"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect
        x="15"
        y="15"
        width="34"
        height="34"
        rx="5"
        fill="#E0E7FF"
        stroke="#2455C5"
        strokeWidth="1.5"
      />
      <rect
        x="23"
        y="23"
        width="18"
        height="18"
        rx="3"
        fill="url(#chipCoreGrad)"
        stroke="#1D4ED8"
        strokeWidth="1.35"
      />
      <circle cx="32" cy="32" r="3" fill="#FFFFFF" fillOpacity="0.9" />
      <defs>
        <linearGradient id="chipCoreGrad" x1="23" y1="23" x2="41" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );

  const wifiSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 54 44"
      fill="none"
    >
      <path
        d="M8 18a25 25 0 0 1 38 0"
        stroke="#2455C5"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M15 24.5a16 16 0 0 1 24 0"
        stroke="#0EA5E9"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M21.5 31a7.8 7.8 0 0 1 11 0"
        stroke="#6366F1"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="27" cy="36.5" r="4.5" fill="#FDE68A" fillOpacity="0.7" />
      <circle cx="27" cy="36.5" r="2.4" fill="#E05A47" />
    </svg>
  );

  const mouseSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 52 76"
      fill="none"
    >
      <path
        d="M26 24V15c0-5.5-8-6.5-8-12"
        stroke="url(#mouseCableGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="13"
        y="24"
        width="26"
        height="42"
        rx="13"
        fill="#E8F1FF"
        stroke="#2455C5"
        strokeWidth="1.5"
      />
      <path
        d="M13 38h26"
        stroke="#2455C5"
        strokeWidth="1.3"
        strokeOpacity="0.65"
      />
      <path
        d="M13 37c0-7.2 5.8-13 13-13s13 5.8 13 13v1H13v-1z"
        fill="#BAE6FD"
        fillOpacity="0.55"
      />
      <rect
        x="23.8"
        y="28.5"
        width="4.4"
        height="7.5"
        rx="2.2"
        fill="#E05A47"
      />
      <defs>
        <linearGradient id="mouseCableGrad" x1="18" y1="3" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#2455C5" />
        </linearGradient>
      </defs>
    </svg>
  );

  const laptopSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 70 50"
      fill="none"
    >
      <rect
        x="13"
        y="7"
        width="44"
        height="27"
        rx="3.5"
        fill="#EFF6FF"
        stroke="#2455C5"
        strokeWidth="1.5"
      />
      <path
        d="M6 38h58l-3.5 5H9.5L6 38z"
        fill="#C7DCFE"
        stroke="#1E3A8A"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M29 38h12"
        stroke="#2455C5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="20" y="14" width="12" height="3" rx="1.5" fill="#E05A47" />
      <rect x="35" y="14" width="14" height="3" rx="1.5" fill="#0EA5E9" />
      <rect x="20" y="20" width="20" height="3" rx="1.5" fill="#2455C5" />
      <rect x="43" y="20" width="7" height="3" rx="1.5" fill="#F59E0B" />
      <rect x="20" y="26" width="15" height="3" rx="1.5" fill="#6366F1" />
    </svg>
  );

  const terminalSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 64 48"
      fill="none"
    >
      <rect
        x="4"
        y="5"
        width="56"
        height="38"
        rx="5"
        fill="#EFF6FF"
        stroke="#2455C5"
        strokeWidth="1.5"
      />
      <path d="M4 14h56" stroke="#93C5FD" strokeWidth="1.2" />
      <circle cx="11" cy="9.5" r="1.5" fill="#E05A47" />
      <circle cx="16.5" cy="9.5" r="1.5" fill="#F59E0B" />
      <circle cx="22" cy="9.5" r="1.5" fill="#10B981" />
      <path
        d="M14 22l7 5.5L14 33"
        stroke="#0EA5E9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="25" y="30.5" width="12" height="2.8" rx="1.4" fill="#E05A47" />
      <rect x="25" y="22.5" width="19" height="2.5" rx="1.25" fill="#6366F1" fillOpacity="0.6" />
    </svg>
  );

  const keyboardSvg = (slotClass, style) => (
    <svg
      className={`tech-deco ${slotClass}`}
      style={style}
      viewBox="0 0 68 44"
      fill="none"
    >
      <rect
        x="4"
        y="7"
        width="60"
        height="30"
        rx="5"
        fill="#E8F1FF"
        stroke="#2455C5"
        strokeWidth="1.5"
      />
      {/* Colorful keycaps */}
      <rect x="10" y="13" width="8" height="6" rx="1.5" fill="#E05A47" fillOpacity="0.85" />
      <rect x="21" y="13" width="8" height="6" rx="1.5" fill="#93C5FD" />
      <rect x="32" y="13" width="8" height="6" rx="1.5" fill="#93C5FD" />
      <rect x="43" y="13" width="15" height="6" rx="1.5" fill="#0EA5E9" fillOpacity="0.8" />
      <rect x="10" y="22" width="11" height="5.5" rx="1.5" fill="#F59E0B" fillOpacity="0.82" />
      <rect x="24" y="22" width="8" height="5.5" rx="1.5" fill="#6366F1" fillOpacity="0.72" />
      <rect x="35" y="22" width="8" height="5.5" rx="1.5" fill="#93C5FD" />
      <rect x="46" y="22" width="12" height="5.5" rx="1.5" fill="#93C5FD" />
      <rect x="18" y="30" width="32" height="3.2" rx="1.6" fill="#2455C5" fillOpacity="0.65" />
    </svg>
  );

  return (
    <div className="tech-decorations" aria-hidden="true">
      {/* Soft dotted-grid matrices */}
      <span className="tech-dot-grid tech-dot-grid-top" />
      <span className="tech-dot-grid tech-dot-grid-mid" />

      {/* Top-left: Connected colorful tech nodes */}
      <svg
        className="tech-deco tech-deco-nodes-top"
        style={layout.nodesTop}
        viewBox="0 0 64 52"
        fill="none"
      >
        <path
          d="M10 26h20l9-12h15M30 26l7 13h14"
          stroke="#2455C5"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.65"
        />
        <circle cx="10" cy="26" r="5" fill="#DCE9FF" stroke="#2455C5" strokeWidth="1.4" />
        <circle cx="10" cy="26" r="2" fill="#0EA5E9" />
        <circle cx="54" cy="14" r="4.5" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.3" />
        <circle cx="54" cy="14" r="1.8" fill="#E05A47" />
        <circle cx="30" cy="26" r="2.6" fill="#6366F1" />
        <rect
          x="48"
          y="35"
          width="8"
          height="8"
          rx="2"
          fill="#DBEAFE"
          stroke="#0EA5E9"
          strokeWidth="1.35"
        />
      </svg>

      {/* Top-right: Colorful computer monitor with </> code symbol */}
      <svg
        className="tech-deco tech-deco-monitor"
        style={layout.monitor}
        viewBox="0 0 72 62"
        fill="none"
      >
        <rect
          x="6"
          y="6"
          width="60"
          height="40"
          rx="5"
          fill="#E8F1FF"
          stroke="#2455C5"
          strokeWidth="1.5"
        />
        <path d="M6 14h60" stroke="#93C5FD" strokeWidth="1.2" />
        <circle cx="13" cy="10" r="1.6" fill="#E05A47" />
        <circle cx="19" cy="10" r="1.6" fill="#F59E0B" />
        <circle cx="25" cy="10" r="1.6" fill="#10B981" />
        <path
          d="M6 39h60"
          stroke="#2455C5"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        <path
          d="M30 46v8M42 46v8M23 54h26"
          stroke="#1E3A8A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M27 22l-5.5 4.5L27 31"
          stroke="#2455C5"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M45 22l5.5 4.5L45 31"
          stroke="#0EA5E9"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38.5 20.5l-5 12"
          stroke="#E05A47"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Middle section: randomized between left & right staggered pockets */}
      {layout.swapMidLeft
        ? wifiSvg('tech-deco-mid-left-top', layout.midLeftTop)
        : chipSvg('tech-deco-mid-left-top', layout.midLeftTop)}

      {layout.swapMidLeft
        ? chipSvg('tech-deco-mid-left-bottom', layout.midLeftBottom)
        : wifiSvg('tech-deco-mid-left-bottom', layout.midLeftBottom)}

      {layout.swapMidRight
        ? laptopSvg('tech-deco-mid-right-top', layout.midRightTop)
        : mouseSvg('tech-deco-mid-right-top', layout.midRightTop)}

      {layout.swapMidRight
        ? mouseSvg('tech-deco-mid-right-bottom', layout.midRightBottom)
        : laptopSvg('tech-deco-mid-right-bottom', layout.midRightBottom)}

      {/* Bottom section corners: Terminal & Colorful Keyboard */}
      {layout.swapBottom
        ? keyboardSvg('tech-deco-bottom-left', layout.bottomLeft)
        : terminalSvg('tech-deco-bottom-left', layout.bottomLeft)}

      {layout.swapBottom
        ? terminalSvg('tech-deco-bottom-right', layout.bottomRight)
        : keyboardSvg('tech-deco-bottom-right', layout.bottomRight)}

      {/* Scattered colorful micro-sparks for organic flow */}
      <svg
        className="tech-deco tech-deco-spark tech-deco-spark-1"
        style={layout.spark1}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path d="M12 4v16M4 12h16" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.2" fill="#E05A47" />
      </svg>

      <svg
        className="tech-deco tech-deco-spark tech-deco-spark-2"
        style={layout.spark2}
        viewBox="0 0 24 24"
        fill="none"
      >
        <rect
          x="6"
          y="6"
          width="12"
          height="12"
          rx="2.5"
          stroke="#6366F1"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12" r="2.4" fill="#F59E0B" />
      </svg>

      <svg
        className="tech-deco tech-deco-spark tech-deco-spark-3"
        style={layout.spark3}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="5" stroke="#2455C5" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="12" cy="12" r="2" fill="#0EA5E9" />
      </svg>
    </div>
  );
}
