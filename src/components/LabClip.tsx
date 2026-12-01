'use client';
import { useEffect, useRef, useState } from 'react';

const HEIGHT: Record<string, number> = { akaar: 487, clock: 782, finos: 1012, vybes: 559 }; // poster heights at 960 px wide, to reserve space

/** Looping recording of a live lab. Autoplays muted; with reduced motion it shows controls and does not autoplay. */
export default function LabClip({ name, alt }: { name: string; alt: string }) {
  const v = useRef<HTMLVideoElement>(null); const [reduce, setReduce] = useState(false);
  const [near, setNear] = useState(false); // poster and video load only when the clip is close to the viewport
  useEffect(() => {
    const el = v.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => { if (!near) return; const r = matchMedia('(prefers-reduced-motion: reduce)').matches; setReduce(r); if (!r) v.current?.play().catch(() => {}); }, [near]);
  return (
    <figure className="clip">
      <video ref={v} width={960} height={HEIGHT[name]} src={near ? `/clips/lab-${name}.mp4` : undefined} poster={near ? `/clips/lab-${name}.jpg` : undefined} muted loop playsInline preload="none" controls={reduce} aria-label={alt} />
      <figcaption className="lab-note">A short recording of the live lab below, captured from this site with the controls moving.</figcaption>
    </figure>
  );
}
