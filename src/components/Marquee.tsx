'use client';
import { useState, type ReactNode } from 'react';

// Decorative auto-scrolling strip with a visible pause control (WCAG 2.2.2). The strip is hidden from screen readers; the button is not.
export default function Marquee({ children, rev = false, label }: { children: ReactNode; rev?: boolean; label: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`mq${paused ? ' paused' : ''}`}>
      <div className={`ticker${rev ? ' rev' : ''}`} aria-hidden="true"><div className="ticker-track">{children}{children}</div></div>
      <button type="button" className="mq-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)} aria-label={`Pause ${label}`}>{paused ? 'Play' : 'Pause'}</button>
    </div>
  );
}
