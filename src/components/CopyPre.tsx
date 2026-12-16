'use client';
import { useRef, useState } from 'react';

type S = 'idle' | 'ok' | 'fail';

export default function CopyPre({ text }: { text: string }) {
  const [s, setS] = useState<S>('idle');
  const pre = useRef<HTMLPreElement>(null);
  const copy = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch { /* blocked or insecure context */ }
    if (!ok && pre.current) { // fallback: select the text so Ctrl/Cmd+C works
      const r = document.createRange(); r.selectNodeContents(pre.current); const sel = window.getSelection(); sel?.removeAllRanges(); sel?.addRange(r);
    }
    setS(ok ? 'ok' : 'fail'); setTimeout(() => setS('idle'), 2200);
  };
  return (
    <div className="codewrap">
      <pre className="code" tabIndex={0} ref={pre}>{text}</pre>
      <button type="button" className={`copybtn${s === 'ok' ? ' ok' : ''}`} onClick={copy}>Copy<span className="sr-only-live"> commands to clipboard</span></button>
      <span className="sr-only-live" role="status">{s === 'ok' ? 'Copied to clipboard' : s === 'fail' ? 'Copy blocked. Text selected: press Ctrl or Command C' : ''}</span>
    </div>
  );
}
