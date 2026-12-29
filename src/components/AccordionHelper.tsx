"use client";
import { useEffect } from "react";

/**
 * Fiyat sayfasındaki <details> kategorileri:
 * - masaüstünde (768 px ve üstü) hepsi açık gelir,
 * - kategori bağlantısına (#slug) tıklanınca ilgili kategori açılır.
 */
export default function AccordionHelper({ selector = "details[data-acc]" }: { selector?: string }) {
  useEffect(() => {
    const all = () => Array.from(document.querySelectorAll<HTMLDetailsElement>(selector));
    const desktop = window.matchMedia("(min-width: 768px)");
    if (desktop.matches) all().forEach((d) => (d.open = true));
    // Masaüstünde başlığa tıklamak kategoriyi kapatmasın
    const onClick = (e: MouseEvent) => {
      const sum = (e.target as HTMLElement).closest("summary");
      if (sum && desktop.matches && sum.parentElement?.matches(selector) && !(e.target as HTMLElement).closest("a")) e.preventDefault();
    };
    document.addEventListener("click", onClick);
    const openHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const d = el?.closest("details") ?? (el?.querySelector("details") as HTMLDetailsElement | null);
      if (d) { d.open = true; requestAnimationFrame(() => el?.scrollIntoView({ block: "start" })); }
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => { window.removeEventListener("hashchange", openHash); document.removeEventListener("click", onClick); };
  }, [selector]);
  return null;
}
