"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { ChevronLeft, ChevronRight, CloseIcon, InstagramIcon } from "./Icons";

export type GalleryViewItem = {
  key: string; type: "photo" | "before-after"; category: string; alt: string; sample: boolean;
  src?: string; before?: string; after?: string;
  /** önceden hazırlanmış <picture> HTML'i yerine srcSet bilgisi */
  thumb: { avif?: string; webp?: string; fallback: string; w?: number; h?: number };
  full: string;
  pair?: { before: string; after: string };
};

export default function Gallery({ items, t, categories, instagram, showFilter = true }: {
  items: GalleryViewItem[]; t: Dictionary["gallery"]; categories: string[]; instagram: string; showFilter?: boolean;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = useMemo(() => (
    filter === "all" ? items
      : filter === "before-after" ? items.filter((i) => i.type === "before-after")
        : items.filter((i) => i.category === filter)
  ), [items, filter]);
  const counts = useMemo(() => ({
    ...Object.fromEntries(categories.map((c) => [c, items.filter((i) => i.category === c).length])),
    "before-after": items.filter((i) => i.type === "before-after").length,
  }) as Record<string, number>, [items, categories]);

  const open = (i: number) => { lastFocus.current = document.activeElement as HTMLElement; setIndex(i); };
  const close = useCallback(() => { setIndex(null); lastFocus.current?.focus(); }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, close, step]);

  const label = (c: string) => c === "before-after" ? `${t.before} / ${t.after}` : (t.categories as Record<string, string>)[c] || c;
  const current = index !== null ? visible[index] : null;

  return (
    <div>
      {showFilter && (
        <div role="group" aria-label={t.title}
          className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
          {["all", "before-after", ...categories].filter((c) => c === "all" || counts[c] > 0).map((c) => (
            <button key={c} type="button" onClick={() => setFilter(c)} aria-pressed={filter === c}
              className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${filter === c ? "border-ink bg-ink text-cream" : "border-mink/30 text-ink-soft hover:border-ink"}`}>
              {c === "all" ? t.all : label(c)}
              {c !== "all" && counts[c] > 0 && <span className="ml-1.5 text-gold">{counts[c]}</span>}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="mx-auto max-w-2xl border border-gold/30 bg-cream-deep/60 px-6 py-14 text-center">
          <p className="font-serif text-2xl text-ink">{filter === "all" ? t.title : label(filter)}</p>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-mink-dark">{filter === "all" ? t.emptyAll : t.empty}</p>
          <a href={instagram} target="_blank" rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 border border-ink/70 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-cream">
            <InstagramIcon className="h-4 w-4" /> {t.instagram}
          </a>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {visible.map((it, i) => {
            const n = visible.length;
            // Eşit boyutlu hücreler: sütunlar arasında boşluk kalmaz. Tek kalan son görsel satırı doldurur.
            const lastOddMobile = n % 2 === 1 && i === n - 1;
            const lastOddDesk = n % 3 === 1 && i === n - 1;
            const cell = [
              lastOddMobile ? "col-span-2 aspect-[8/5]" : "aspect-[4/5]",
              lastOddDesk ? "lg:col-span-3 lg:aspect-[12/5]" : "lg:col-span-1 lg:aspect-[4/5]",
            ].join(" ");
            const sizes = `${lastOddDesk ? "(min-width:1024px) 100vw" : "(min-width:1024px) 33vw"}, ${lastOddMobile ? "100vw" : "50vw"}`;
            return (
            <li key={it.key} className={cell}>
              <button type="button" onClick={() => open(i)} aria-label={`${t.open}: ${it.alt}`}
                className="group relative block h-full w-full overflow-hidden bg-beige focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                <picture>
                  {it.thumb.avif && <source type="image/avif" srcSet={it.thumb.avif} sizes={sizes} />}
                  {it.thumb.webp && <source type="image/webp" srcSet={it.thumb.webp} sizes={sizes} />}
                  <img src={it.thumb.fallback} alt={it.alt} width={it.thumb.w} height={it.thumb.h} loading={showFilter && i < 2 ? "eager" : "lazy"} decoding="async"
                    className="h-full w-full object-cover object-[50%_35%] transition-transform duration-[1200ms] group-hover:scale-105" />
                </picture>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 text-left text-xs uppercase tracking-[0.16em] text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {it.type === "before-after" ? `${t.before} / ${t.after}` : label(it.category)}
                </span>
                {it.type === "before-after" && <span className="absolute right-3 top-3 bg-ink/80 px-2 py-1 text-xs uppercase tracking-[0.12em] text-cream">{t.before} / {t.after}</span>}
                {it.sample && <span className="absolute left-3 top-3 bg-cream/90 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-ink">{t.sample}</span>}
              </button>
            </li>
            );
          })}
        </ul>
      )}

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4"
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <button ref={closeRef} type="button" onClick={close} aria-label={t.close}
            className="absolute right-4 top-4 p-2 text-cream hover:text-gold-light"><CloseIcon className="h-8 w-8" /></button>
          {visible.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-cream hover:text-gold-light sm:left-6"><ChevronLeft className="h-9 w-9" /></button>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-cream hover:text-gold-light sm:right-6"><ChevronRight className="h-9 w-9" /></button>
            </>
          )}
          <figure className="flex max-h-full max-w-5xl flex-col items-center">
            {current.pair ? (
              <BeforeAfter before={current.pair.before} after={current.pair.after} alt={current.alt} beforeLabel={t.before} afterLabel={t.after} />
            ) : (
              <img src={current.full} alt={current.alt} className="max-h-[82vh] w-auto object-contain" />
            )}
            <figcaption className="mt-4 text-center text-[13px] text-cream/80">
              {current.alt} <span className="text-cream/40">· {(index ?? 0) + 1}/{visible.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}


/** Sürüklenebilir öncesi / sonrası karşılaştırması (klavye ve dokunmatik destekli) */
function BeforeAfter({ before, after, alt, beforeLabel, afterLabel }: {
  before: string; after: string; alt: string; beforeLabel: string; afterLabel: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative max-h-[78vh] select-none overflow-hidden" style={{ touchAction: "pan-y" }}>
      <img src={after} alt={`${alt} – ${afterLabel}`} className="block max-h-[78vh] w-auto object-contain" draggable={false} />
      <img src={before} alt={`${alt} – ${beforeLabel}`} draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream shadow" style={{ left: `${pos}%` }} aria-hidden>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink shadow-lg">
          <ChevronLeft className="h-4 w-4" /><ChevronRight className="h-4 w-4" />
        </span>
      </div>
      <span className="absolute left-2 top-2 bg-cream/90 px-2 py-1 text-xs uppercase tracking-[0.14em] text-ink">{beforeLabel}</span>
      <span className="absolute right-2 top-2 bg-cream/90 px-2 py-1 text-xs uppercase tracking-[0.14em] text-ink">{afterLabel}</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${beforeLabel} / ${afterLabel}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
