import type { Metadata } from "next";
import { absUrl, asset, BASE_PATH, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jasmine Coiffeur | Kemer Kadın Kuaförü ve Güzellik Merkezi",
  description: "Kemer Merkez'de 20 yılı aşkın deneyimle kadın kuaförü ve güzellik merkezi. Türkçe, English, Русский, Deutsch.",
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: asset("/favicon.ico"), sizes: "48x48" }, { url: asset("/icon-96.png"), type: "image/png", sizes: "96x96" }],
    apple: { url: asset("/apple-touch-icon.png"), sizes: "180x180" },
  },
  verification: {
    google: site.googleSiteVerification || undefined,
    yandex: site.yandexVerification || undefined,
    other: site.bingVerification ? { "msvalidate.01": site.bingVerification } : undefined,
  },
  alternates: {
    canonical: absUrl("/tr/"),
    languages: { tr: absUrl("/tr/"), en: absUrl("/en/"), ru: absUrl("/ru/"), de: absUrl("/de/"), "x-default": absUrl("/tr/") },
  },
};

/** Kök adres: tarayıcı diline göre /tr/, /en/, /ru/ veya /de/ sayfasına yönlendirir. */
export default function RootPage() {
  const bp = BASE_PATH;
  const script = `(function(){var s=["tr","en","ru","de"],l="tr";try{var n=(navigator.languages||[navigator.language||""]);for(var i=0;i<n.length;i++){var c=(n[i]||"").slice(0,2).toLowerCase();if(s.indexOf(c)>-1){l=c;break}}}catch(e){}location.replace("${bp}/"+l+"/")})();`;
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${bp}/tr/`} />
      </noscript>
      <div>
        <p className="font-serif text-4xl tracking-[0.12em]">JASMINE COIFFEUR</p>
        <p className="mt-6 flex justify-center gap-6 text-sm uppercase tracking-[0.2em]">
          <a href={`${bp}/tr/`}>Türkçe</a><a href={`${bp}/en/`}>English</a>
          <a href={`${bp}/ru/`}>Русский</a><a href={`${bp}/de/`}>Deutsch</a>
        </p>
      </div>
    </main>
  );
}
