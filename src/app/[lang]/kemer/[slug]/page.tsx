import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, pick } from "@/i18n/config";
import { fill } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { getCategory } from "@/lib/content";
import { absUrl, site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { getNeighborhood, neighborhoods } from "@/data/neighborhoods";
import PageHero from "@/components/PageHero";
import ServiceVisual from "@/components/ServiceVisual";
import MapEmbed from "@/components/MapEmbed";
import JsonLd from "@/components/JsonLd";
import { ButtonLink } from "@/components/Button";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";

type P = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => neighborhoods.map((n) => ({ lang, slug: n.slug })));
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const n = getNeighborhood(slug);
  if (!n) return {};
  const area = pick(n.name, lang);
  return pageMeta(lang, `kemer/${slug}/`, fill(t.meta.areaTitle, { area }), fill(t.meta.areaDesc, { area }));
}

export default async function AreaPage({ params }: P) {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const n = getNeighborhood(slug);
  if (!n) notFound();
  const area = pick(n.name, lang);
  const isCentre = n.slug === "merkez";
  const crumbs = [
    { href: `/${lang}/`, label: t.nav.home },
    { href: `/${lang}/kemer/`, label: t.local.allAreas },
    { href: `/${lang}/kemer/${n.slug}/`, label: area },
  ];
  return (
    <>
      <PageHero eyebrow={`Kemer · ${area}`} title={fill(t.local.from, { area, areaFrom: n.fromTr })} crumbs={crumbs} />
      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-lux">
            <p className="reveal !text-[16px]">{pick(n.note, lang)}</p>
            {!isCentre && (
              <p className="reveal border-l-2 border-gold bg-cream-deep px-5 py-4 !text-[14px]">{fill(t.local.onlyAddress, { area })}</p>
            )}
            <h2 className="reveal mb-3 mt-10 font-serif text-3xl text-ink">{t.local.howTo}</h2>
            <p className="reveal">{pick(n.howTo, lang)} {site.address.full}.</p>
            <h2 className="reveal mb-3 mt-10 font-serif text-3xl text-ink">{t.local.tips}</h2>
            <p className="reveal">{t.local.tipsText}</p>
            <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={waLink(t.wa.book)} variant="wa"><WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}</ButtonLink>
              <ButtonLink href={isCentre ? site.directionsUrl : `${site.directionsUrl}&origin=${encodeURIComponent(`${n.name.tr}, Kemer, Antalya`)}`} variant="outline">
                {isCentre ? t.contact.directions : `${t.contact.directions}: ${area} → Jasmine Coiffeur`}
              </ButtonLink>
            </div>
          </div>
          <aside>
            {(() => {
              const first = getCategory(n.popular[0]);
              return first ? (
                <Link href={`/${lang}/services/${first.slug}/`} className="group mb-8 block">
                  <ServiceVisual image={first.image} stockKey={first.slug} icon={first.icon} alt={`${pick(first.name, lang)} – Jasmine Coiffeur Kemer`}
                    label={t.services.photoSoon} className="aspect-[4/3]" sizes="(min-width:1024px) 380px, 100vw" />
                </Link>
              ) : null;
            })()}
            <h2 className="text-[11px] font-semibold uppercase tracking-luxe text-gold-dark">{t.local.popular}</h2>
            <ul className="mt-5 divide-y divide-mink/20 border-y border-mink/20">
              {n.popular.map((s) => {
                const c = getCategory(s);
                if (!c) return null;
                return (
                  <li key={s}>
                    <Link href={`/${lang}/services/${s}/`} className="group flex items-start justify-between gap-4 py-4">
                      <span>
                        <span className="block font-serif text-xl text-ink group-hover:text-gold-dark">{pick(c.name, lang)}</span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-mink-dark">{pick(c.summary, lang)}</span>
                      </span>
                      <ArrowIcon className="mt-1.5 h-4 w-4 shrink-0 text-gold" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <MapEmbed t={t.cookie} directionsLabel={t.contact.directions} className="mt-8 min-h-[320px]" />
          </aside>
        </div>
      </section>
      <section className="pb-20">
        <div className="container-site">
          <h2 className="text-center text-[11px] font-semibold uppercase tracking-luxe text-mink-dark">{t.local.allAreas}</h2>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2">
            {neighborhoods.filter((x) => x.slug !== n.slug).map((x) => (
              <li key={x.slug}>
                <Link href={`/${lang}/kemer/${x.slug}/`} className="block border border-mink/25 px-4 py-2 text-[12px] text-ink-soft hover:border-gold hover:text-gold-dark">{pick(x.name, lang)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(crumbs.map((x) => ({ name: x.label, url: absUrl(x.href) })))} />
    </>
  );
}
