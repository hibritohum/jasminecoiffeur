"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { OPEN_EVENT, readConsent, writeConsent } from "./consent";

export default function CookieConsent({ lang, t }: { lang: Locale; t: Dictionary["cookie"] }) {
  // Bildirim statik HTML'de baştan yer alır (hızlı görünür); onay verilmişse <head>'deki
  // satır içi script html'e "jc-consented" sınıfı ekler ve CSS bildirimi gizler.
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (readConsent()) setShow(false);
    const open = () => { document.documentElement.classList.remove("jc-consented"); setShow(true); };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);
  if (!show) return null;
  const choose = (v: "all" | "necessary") => { writeConsent(v); setShow(false); };
  return (
    <div role="region" aria-label={t.policy}
      className="jc-cookie fixed inset-x-3 bottom-[calc(70px+env(safe-area-inset-bottom))] z-[60] md:bottom-3 mx-auto max-w-3xl border border-gold/40 bg-cream p-5 shadow-2xl sm:inset-x-6 sm:p-6">
      <p className="text-[13px] leading-relaxed text-ink-soft">
        {t.text}{" "}
        <Link href={`/${lang}/privacy/#cookies`} className="underline decoration-gold underline-offset-4 hover:text-gold-dark">{t.policy}</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("all")}
          className="bg-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream hover:bg-ink-soft">{t.accept}</button>
        <button type="button" onClick={() => choose("necessary")}
          className="border border-ink/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-cream">{t.necessary}</button>
      </div>
    </div>
  );
}

export function CookiePrefsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="text-cream/60 underline-offset-4 hover:text-gold-light hover:underline">
      {label}
    </button>
  );
}
