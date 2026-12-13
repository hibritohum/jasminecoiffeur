"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, readConsent } from "./consent";

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

/** Google Analytics 4 – yalnızca ziyaretçi "Kabul et" dediğinde yüklenir (KVKK / çerez onayı).
 *  Ölçüm kimliği content/site.json → ga4MeasurementId alanından gelir; boşsa hiçbir şey yüklenmez. */
export default function Analytics({ id }: { id: string }) {
  const pathname = usePathname();
  const loaded = useRef(false);

  useEffect(() => {
    if (!id) return;
    const load = () => {
      if (loaded.current || readConsent() !== "all") return;
      loaded.current = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
      window.gtag("config", id, { anonymize_ip: true });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
    };
    load();
    window.addEventListener(CONSENT_EVENT, load);
    return () => window.removeEventListener(CONSENT_EVENT, load);
  }, [id]);

  // Sayfa içi geçişlerde sayfa görüntülemesi
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (loaded.current && window.gtag) window.gtag("event", "page_view", { page_path: pathname, page_location: window.location.href });
  }, [pathname]);

  return null;
}
