"use client";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import { CONSENT_EVENT, readConsent, writeConsent } from "./consent";
import { PinIcon } from "./Icons";

export default function MapEmbed({ t, directionsLabel, className = "" }: {
  t: Dictionary["cookie"]; directionsLabel: string; className?: string;
}) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    setAllowed(readConsent() === "all");
    const on = (e: Event) => setAllowed((e as CustomEvent).detail === "all");
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);

  return (
    <div className={`relative overflow-hidden bg-beige ${className}`}>
      {allowed ? (
        <iframe src={site.mapEmbedUrl} title={t.mapTitle} className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[10%]"
          allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_30%,#F1E6D2,#E9DDCB)] p-6 text-center">
          <PinIcon className="h-10 w-10 text-gold-dark" />
          <p className="font-serif text-2xl text-ink">Jasmine Coiffeur</p>
          <p className="max-w-xs text-[13px] text-mink-dark">{site.address.full}</p>
          <p className="max-w-sm text-xs text-mink-dark">{t.mapBlocked}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => writeConsent("all")}
              className="bg-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream hover:bg-ink-soft">{t.loadMap}</button>
            <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer"
              className="border border-ink/60 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-cream">{directionsLabel}</a>
          </div>
        </div>
      )}
    </div>
  );
}
