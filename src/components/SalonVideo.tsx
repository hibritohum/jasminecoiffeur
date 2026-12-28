"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sessiz salon turu videosu.
 * Sayfa açılışında indirilmez (preload="none"); ekrana gelince oynar,
 * ekrandan çıkınca durur. "Hareketi azalt" tercihi olanlarda kendiliğinden oynamaz.
 */
export default function SalonVideo({
  src, poster, label, playLabel, pauseLabel,
}: { src: string; poster: string; label: string; playLabel: string; pauseLabel: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative overflow-hidden bg-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]">
      <video
        ref={ref}
        className="block aspect-[9/16] w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden><path d="M7 5v14l12-7z" /></svg>
        )}
      </button>
    </div>
  );
}
