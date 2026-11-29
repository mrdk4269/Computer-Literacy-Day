import { useEffect, useState } from 'react';

const EVENT_START = new Date(2026, 11, 2, 0, 0, 0).getTime();
const EVENT_END = new Date(2026, 11, 3, 0, 0, 0).getTime();

function getTimeRemaining() {
  const now = Date.now();
  if (now >= EVENT_END) {
    return { status: 'past', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now >= EVENT_START) {
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = EVENT_START - now;
  return {
    status: 'upcoming',
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

/**
 * Monospace technical countdown badge for Direction B.
 */
export function CountdownBadge() {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (time.status === 'today') {
    return (
      <div className="countdown-strip" aria-live="off">
        <span className="countdown-dot" aria-hidden="true" />
        <span className="countdown-label">STATUS // LIVE TODAY</span>
      </div>
    );
  }

  if (time.status === 'past') {
    return (
      <div className="countdown-strip" aria-live="off">
        <span className="countdown-label">ARCHIVE // 02.12.26</span>
      </div>
    );
  }

  return (
    <div
      className="countdown-strip"
      aria-label={`Countdown: ${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`}
    >
      <span className="countdown-prefix">T-MINUS</span>
      <span className="countdown-units">
        <span>
          <strong>{pad(time.days)}</strong>D
        </span>
        <i aria-hidden="true">:</i>
        <span>
          <strong>{pad(time.hours)}</strong>H
        </span>
        <i aria-hidden="true">:</i>
        <span>
          <strong>{pad(time.minutes)}</strong>M
        </span>
        <i aria-hidden="true">:</i>
        <span>
          <strong>{pad(time.seconds)}</strong>S
        </span>
      </span>
    </div>
  );
}
