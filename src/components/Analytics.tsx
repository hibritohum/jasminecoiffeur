"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, readConsent } from "./consent";

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

/** Google Tag Manager ve/veya Google Analytics 4.
 *  KVKK gereği hiçbiri ziyaretçi çerez bildiriminde "Kabul et" demeden yüklenmez.
 *  Kimlikler content/site.json → gtmContainerId / ga4MeasurementId alanlarından gelir.
 *  Tag Manager'a gönderilen olaylar: page_view, whatsapp_click, phone_click, appointment_request. */
export default function Analytics({ gtmId, gaId }: { gtmId: string; gaId: string }) {
  const pathname = usePathname();
  const loaded = useRef(false);

  useEffect(() => {
    if (!gtmId && !gaId) return;
    const load = () => {
      if (loaded.current || readConsent() !== "all") return;
      loaded.current = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() { window.dataLayer!.push(arguments); };
      window.gtag("consent", "default", {
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted",
      });
      window.gtag("js", new Date());
      if (gtmId) {
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
        document.head.appendChild(s);
      }
      if (gaId) {
        window.gtag("config", gaId, { anonymize_ip: true });
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(s);
      }
    };
    load();
    window.addEventListener(CONSENT_EVENT, load);

    // Dönüşüm olayları: WhatsApp, telefon ve randevu formu
    // Tag Manager'a dataLayer olayı, Analytics'e (gaId varsa) doğrudan gtag olayı gönderilir.
    const track = (name: string, params: Record<string, string>) => {
      if (gtmId) window.dataLayer!.push({ event: name, ...params });
      if (gaId && window.gtag) window.gtag("event", name, params);
    };
    const onClick = (e: MouseEvent) => {
      if (!loaded.current) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.includes("wa.me/")) {
        track("whatsapp_click", { link_url: href.split("?")[0], page_path: location.pathname });
      } else if (href.startsWith("tel:")) {
        track("phone_click", { page_path: location.pathname });
      }
    };
    const onRequest = (e: Event) => {
      if (!loaded.current) return;
      track("appointment_request", { service_category: (e as CustomEvent).detail?.category || "", page_path: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("jc-appointment", onRequest);
    return () => {
      window.removeEventListener(CONSENT_EVENT, load);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("jc-appointment", onRequest);
    };
  }, [gtmId, gaId]);

  // Sayfa içi geçişlerde sayfa görüntülemesi
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!loaded.current || !window.dataLayer) return;
    if (gtmId) window.dataLayer.push({ event: "page_view", page_path: pathname, page_location: location.href, page_title: document.title });
    if (gaId && window.gtag) window.gtag("event", "page_view", { page_path: pathname, page_location: location.href });
  }, [pathname, gtmId, gaId]);

  return null;
}
