import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset, site, telHref } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { neighborhoods } from "@/data/neighborhoods";
import { CookiePrefsButton } from "./CookieConsent";
import { ClockIcon, FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const year = new Date().getFullYear();
  const pages = [
    [`/${lang}/about/`, t.nav.about], [`/${lang}/services/`, t.nav.services], [`/${lang}/gallery/`, t.nav.gallery],
    [`/${lang}/prices/`, t.nav.prices], [`/${lang}/appointment/`, t.nav.book], [`/${lang}/contact/`, t.nav.contact],
    [`/${lang}/kemer/`, t.nav.kemer],
  ];
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={asset("/images/brand/logo.png")} alt="Jasmine Coiffeur" width={1536} height={1024} loading="lazy" className="h-24 w-auto" />
          <p className="mt-5 text-[13px] leading-relaxed text-cream/65">{t.footer.about}</p>
        </div>
        <nav aria-label={t.footer.quick}>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-luxe text-gold-light">{t.footer.quick}</h2>
          <ul className="space-y-2.5 text-[13px]">
            {pages.map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-gold-light">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-luxe text-gold-light">{t.footer.contact}</h2>
          <ul className="space-y-4 text-[13px]">
            <li className="flex gap-3"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">{site.address.full}</a></li>
            <li className="flex gap-3"><PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={telHref()} className="hover:text-gold-light">{site.phoneDisplay}</a></li>
            <li className="flex gap-3"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={waLink(t.wa.book)} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">WhatsApp</a></li>
            <li className="flex gap-3"><ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{t.contact.everyDay} {site.hours.open}–{site.hours.close}</span></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-luxe text-gold-light">{t.footer.follow}</h2>
          <div className="flex gap-3">
            {[[site.social.instagram, "Instagram", InstagramIcon], [site.social.youtube, "YouTube", YouTubeIcon], [site.social.facebook, "Facebook", FacebookIcon]].map(([href, label, Icon]) => {
              const I = Icon as typeof InstagramIcon;
              return (
                <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label as string}
                  className="flex h-11 w-11 items-center justify-center border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold-light">
                  <I className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-cream/45">{t.footer.areas}</p>
          <p className="mt-3 text-[12px] leading-relaxed">
            {neighborhoods.map((n, i) => (
              <span key={n.slug}>
                <Link href={`/${lang}/kemer/${n.slug}/`} className="text-cream/60 hover:text-gold-light">{pick(n.name, lang)}</Link>
                {i < neighborhoods.length - 1 && <span className="text-cream/25"> · </span>}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-5 py-6 text-[11px] text-cream/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Jasmine Coiffeur · Yasemin BEYAZ. {t.footer.rights}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={`/${lang}/privacy/`} className="text-cream/60 hover:text-gold-light">{t.footer.legal}</Link>
            <Link href={`/${lang}/privacy/#cookies`} className="text-cream/60 hover:text-gold-light">{t.footer.cookies}</Link>
            <CookiePrefsButton label={t.legal.cookiePrefs} />
          </div>
        </div>
      </div>
    </footer>
  );
}
