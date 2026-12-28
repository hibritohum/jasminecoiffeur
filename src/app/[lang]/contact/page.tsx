import type { Metadata } from "next";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { categoryOptions } from "@/lib/content";
import { absUrl, asset, site, telHref } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import PageHero from "@/components/PageHero";
import Logo from "@/components/Logo";
import MapEmbed from "@/components/MapEmbed";
import AppointmentForm from "@/components/AppointmentForm";
import JsonLd from "@/components/JsonLd";
import { ClockIcon, FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon, YouTubeIcon } from "@/components/Icons";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "contact/", t.meta.contactTitle, t.meta.contactDesc);
}

export default async function ContactPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const c = t.contact;
  const rows = [
    { Icon: PinIcon, label: c.address, value: site.address.full, href: site.directionsUrl, cta: c.directions },
    { Icon: PhoneIcon, label: c.phone, value: site.phoneDisplay, href: telHref(), cta: c.call },
    { Icon: WhatsAppIcon, label: c.whatsapp, value: site.phoneDisplay, href: waLink(t.wa.book), cta: "WhatsApp" },
    { Icon: ClockIcon, label: c.hours, value: `${c.everyDay} ${site.hours.open}–${site.hours.close}` },
  ];
  return (
    <>
      <PageHero eyebrow="Jasmine Coiffeur" title={c.title} text={c.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/contact/`, label: c.title }]} />
      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="mb-10 flex justify-center bg-ink p-8 lg:justify-start">
              <Logo alt="Jasmine Coiffeur logo" sizes="(min-width:1024px) 360px, 280px" className="h-28 w-auto" />
            </div>
            <ul className="space-y-7">
              {rows.map(({ Icon, label, value, href, cta }) => (
                <li key={label} className="flex gap-5">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-gold-dark" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mink-dark">{label}</p>
                    <p className="mt-1 text-[16px] text-ink">{value}</p>
                    {href && (
                      <p className="mt-1">
                        <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="text-[12px] uppercase tracking-[0.16em] text-gold-dark underline-offset-4 hover:underline">{cta}</a>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-[11px] font-semibold uppercase tracking-[0.2em] text-mink-dark">{c.social}</h2>
            <div className="mt-4 flex gap-3">
              {[[site.social.instagram, "Instagram", InstagramIcon], [site.social.facebook, "Facebook", FacebookIcon], [site.social.youtube, "YouTube", YouTubeIcon]].map(([href, label, I]) => {
                const Icon = I as typeof InstagramIcon;
                return (
                  <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label as string}
                    className="flex h-12 w-12 items-center justify-center border border-ink/25 text-ink hover:border-gold hover:bg-gold hover:text-ink">
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
          <MapEmbed t={t.cookie} directionsLabel={c.directions} className="min-h-[460px]" />
        </div>
      </section>
      <section id="randevu" className="section bg-cream-deep">
        <div className="container-site max-w-3xl">
          <h2 className="text-center font-serif text-4xl text-ink">{t.form.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[14px] text-mink-dark">{t.form.intro}</p>
          <div className="mt-10"><AppointmentForm lang={lang} t={t.form} cats={categoryOptions(lang)} idPrefix="contact" /></div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: c.title, url: absUrl(`/${lang}/contact/`) }])} />
    </>
  );
}
