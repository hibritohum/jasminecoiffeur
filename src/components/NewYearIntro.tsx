"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { asset } from "@/lib/site";
import { INTRO_KEY } from "@/lib/intro";

/**
 * Yılbaşı açılış videosu. Yalnızca ana sayfada, oturum başına bir kez ve
 * INTRO_UNTIL tarihine kadar gösterilir. Gösterilip gösterilmeyeceğine
 * <head> içindeki küçük betik karar verir (html.jc-intro); böylece sayfa
 * önce görünüp sonra kapanmaz. Diğer ziyaretçiler videoyu hiç indirmez.
 */
const LABELS: Record<Locale, { skip: string; title: string; soundOn: string; soundOff: string }> = {
  tr: { skip: "Siteye geç", title: "Mutlu yıllar – Jasmine Coiffeur", soundOn: "Sesi aç", soundOff: "Sesi kapat" },
  en: { skip: "Enter site", title: "Happy New Year – Jasmine Coiffeur", soundOn: "Sound on", soundOff: "Sound off" },
  ru: { skip: "Перейти на сайт", title: "С Новым годом – Jasmine Coiffeur", soundOn: "Включить звук", soundOff: "Выключить звук" },
  de: { skip: "Zur Website", title: "Frohes neues Jahr – Jasmine Coiffeur", soundOn: "Ton an", soundOff: "Ton aus" },
};

/** Videoda ses parçası varsa true yapın; ses düğmesi görünür. */
const HAS_AUDIO = false;

export default function NewYearIntro({ lang }: { lang: Locale }) {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const t = LABELS[lang];

  const close = () => {
    if (leaving) return;
    setLeaving(true);
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
    window.setTimeout(() => {
      document.documentElement.classList.remove("jc-intro");
      setActive(false);
      videoRef.current?.pause();
    }, 650);
  };

  useEffect(() => {
    if (!document.documentElement.classList.contains("jc-intro")) return;
    setActive(true);
    const v = videoRef.current;
    if (!v) return;
    v.src = asset("/video/yilbasi-2027.mp4");
    v.muted = true;
    v.play().catch(() => {});
    skipRef.current?.focus({ preventScroll: true });
    // Video yüklenemezse ziyaretçiyi bekletme
    const guard = window.setTimeout(() => { if (v.readyState < 2) close(); }, 5000);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(guard); window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <div
      id="jc-intro"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className={`fixed inset-0 z-[200] items-center justify-center overflow-hidden bg-ink transition-opacity duration-[650ms] ${leaving ? "opacity-0" : "opacity-100"}`}
      aria-hidden={!active}
    >
      {/* masaüstünde yanlarda bulanık arka plan */}
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-50 blur-2xl"
        style={{ backgroundImage: `url(${asset("/video/yilbasi-2027-poster.jpg")})` }}
      />
      <video
        ref={videoRef}
        className="relative h-full max-h-[100dvh] w-auto max-w-full object-contain md:rounded-sm md:shadow-2xl"
        poster={asset("/video/yilbasi-2027-poster.jpg")}
        playsInline
        muted
        preload="none"
        onEnded={close}
        aria-label={t.title}
      />
      <div className="absolute right-0 top-0 flex items-center justify-end gap-2 pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))]">
        {HAS_AUDIO && (
          <button
            type="button"
            onClick={toggleSound}
            className="min-h-[44px] border border-cream/40 bg-ink/70 px-4 text-[11px] font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-sm transition hover:border-gold hover:text-gold"
          >
            {muted ? t.soundOn : t.soundOff}
          </button>
        )}
        <button
          ref={skipRef}
          type="button"
          onClick={close}
          className="min-h-[44px] border border-gold/70 bg-ink/70 px-4 text-[11px] font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-sm transition hover:bg-gold hover:text-ink"
        >
          {t.skip} →
        </button>
      </div>
    </div>
  );
}
