import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { asset, site, SITE_URL } from "@/lib/site";
import { salonSchema } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieConsent from "@/components/CookieConsent";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import NewYearIntro from "@/components/NewYearIntro";
import { introHeadScript } from "@/lib/intro";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "tr");
  return {
    metadataBase: new URL(SITE_URL + "/"),
    title: { default: t.meta.homeTitle, template: "%s" },
    description: t.meta.homeDesc,
    applicationName: "Jasmine Coiffeur",
    authors: [{ name: "Jasmine Coiffeur" }],
    formatDetection: { telephone: true, address: true },
    icons: {
      icon: [
        { url: asset("/favicon.ico"), sizes: "48x48" },
        { url: asset("/icon-32.png"), type: "image/png", sizes: "32x32" },
        { url: asset("/icon-48.png"), type: "image/png", sizes: "48x48" },
        { url: asset("/icon-96.png"), type: "image/png", sizes: "96x96" },
        { url: asset("/icon-192.png"), type: "image/png", sizes: "192x192" },
      ],
      apple: { url: asset("/apple-touch-icon.png"), sizes: "180x180" },
    },
    manifest: asset("/manifest.webmanifest"),
    robots: { index: true, follow: true },
    verification: {
      google: site.googleSiteVerification || undefined,
      yandex: site.yandexVerification || undefined,
      other: site.bingVerification ? { "msvalidate.01": site.bingVerification } : undefined,
    },
  };
}

export const viewport: Viewport = { themeColor: "#171615", width: "device-width", initialScale: 1 };

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const l = lang as Locale;
  const t = getDictionary(l);
  return (
    <html lang={l}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(localStorage.getItem('jc-consent'))document.documentElement.classList.add('jc-consented')}catch(e){}" }} />
        <script dangerouslySetInnerHTML={{ __html: introHeadScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-cream focus:px-4 focus:py-3 focus:text-sm">
          {t.nav.skip}
        </a>
        <Header lang={l} nav={t.nav} />
        <main id="main">{children}</main>
        {/* İlk ekrandaki .reveal öğeleri JS yüklenmeden görünür olsun (LCP gecikmesin) */}
        <script dangerouslySetInnerHTML={{ __html: "(function(){var h=window.innerHeight;document.querySelectorAll('.reveal').forEach(function(e){if(e.getBoundingClientRect().top<h){e.style.transition='none';e.classList.add('is-in')}})})()" }} />
        <Footer lang={l} t={t} />
        <FloatingWhatsApp label={t.wa.float} message={t.wa.book} callLabel={t.contact.call} bookLabel={t.nav.book} bookHref={`/${l}/appointment/`} />
        <CookieConsent lang={l} t={t.cookie} />
        <Reveal />
        <NewYearIntro lang={l} />
        <Analytics gtmId={(site.gtmContainerId || "").trim()} gaId={(site.ga4MeasurementId || "").trim()} />
        <JsonLd data={salonSchema(l)} />
      </body>
    </html>
  );
}
