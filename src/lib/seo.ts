import type { Metadata } from "next";
import { locales, ogLocale, type Locale } from "@/i18n/config";
import { absUrl, site } from "./site";
import { categories } from "./content";
import { pick } from "@/i18n/config";

/** path: dil ön eki olmadan, sonda "/" ile (ör. "services/" ya da "") */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  const url = absUrl(`/${lang}/${path}`);
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absUrl(`/${l}/${path}`);
  languages["x-default"] = absUrl(`/tr/${path}`);
  const image = { url: absUrl("/og-image.jpg"), width: 1200, height: 630, alt: site.brand };
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Jasmine Coiffeur",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function salonSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HairSalon", "LocalBusiness"],
    "@id": absUrl("/#salon"),
    name: "Jasmine Coiffeur",
    alternateName: ["Jasmine Coiffeur Hair Design & Beauty Center", "Jasmine Coiffeur Kemer", "Jasmine Kuaför Kemer"],
    slogan: "Jasmine Coiffeur'da Her Dokunuş, Sizi Hayal Ettiğiniz Güzelliğe Bir Adım Daha Yaklaştırır.",
    description: "Hair Design & Beauty Center – Kemer, Antalya",
    url: absUrl(`/${lang}/`),
    logo: absUrl("/brand/logo-square-512.png"),
    image: [absUrl("/og-image.jpg")],
    telephone: site.phoneE164,
    founder: { "@type": "Person", name: "Yasemin Beyaz", image: absUrl("/images/brand/yasemin-beyaz.jpg") },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Merkez Mah., Atatürk Cd. No:29/1",
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapPlaceUrl,
    areaServed: { "@type": "City", name: "Kemer" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.open,
        closes: site.hours.close,
      },
    ],
    sameAs: [site.social.instagram, site.social.youtube, site.social.facebook],
    knowsLanguage: ["tr", "en", "ru", "de"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Jasmine Coiffeur",
      itemListElement: categories.map((c) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: pick(c.name, lang), url: absUrl(`/${lang}/services/${c.slug}/`) },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}
