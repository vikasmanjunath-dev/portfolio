'use client';
import { useState } from 'react';

export default function CopyPre({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard blocked */ }
  };
  return (
    <div className="codewrap">
      <pre className="code" tabIndex={0}>{text}</pre>
      <button type="button" className={`copybtn${done ? ' ok' : ''}`} onClick={copy} aria-label="Copy commands to clipboard"><span aria-live="polite">{done ? 'Copied' : 'Copy'}</span></button>
    </div>
  );
}
