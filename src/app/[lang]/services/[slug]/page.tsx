import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, pick } from "@/i18n/config";
import { fill } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { categories, getCategory, priceFor } from "@/lib/content";
import { priceNote } from "@/data/price-notes";
import { absUrl } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { categorySeo } from "@/data/seo-categories";
import { focusForCategory } from "@/data/focus-services";
import PageHero from "@/components/PageHero";
import ServiceVisual from "@/components/ServiceVisual";
import JsonLd from "@/components/JsonLd";
import { ButtonLink } from "@/components/Button";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";

type P = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => categories.map((c) => ({ lang, slug: c.slug })));
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const c = getCategory(slug);
  if (!c) return {};
  const seo = categorySeo[slug];
  if (seo) return pageMeta(lang, `services/${slug}/`, pick(seo.title, lang), pick(seo.desc, lang));
  return pageMeta(lang, `services/${slug}/`, fill(t.meta.serviceTitle, { name: pick(c.name, lang) }), pick(c.summary, lang));
}

export default async function ServiceCategoryPage({ params }: P) {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const c = getCategory(slug);
  if (!c) notFound();
  const name = pick(c.name, lang);
  const seo = categorySeo[c.slug];
  const h1 = seo ? pick(seo.h1, lang) : name;
  const focus = focusForCategory(c.slug);
  const others = categories.filter((x) => x.slug !== c.slug);
  const crumbs = [
    { href: `/${lang}/`, label: t.nav.home },
    { href: `/${lang}/services/`, label: t.services.title },
    { href: `/${lang}/services/${c.slug}/`, label: name },
  ];
  /** Yabancı dildeki mesaja salonun okuyacağı Türkçe hizmet adını da ekler */
  const withTr = (local: string, tr: string) => (lang === "tr" || local === tr ? local : `${local} (${tr})`);
  return (
    <>
      <PageHero eyebrow={t.services.title} title={h1} text={pick(c.summary, lang)} crumbs={crumbs}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={waLink(fill(t.wa.bookService, { service: withTr(name, pick(c.name, "tr")) }))} variant="wa"><WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}</ButtonLink>
          <ButtonLink href={waLink(fill(t.wa.askPrice, { service: withTr(name, pick(c.name, "tr")) }))} variant="outlineLight"><WhatsAppIcon className="h-4 w-4" />{t.prices.ask}</ButtonLink>
          <ButtonLink href={`/${lang}/appointment/?hizmet=${c.slug}`} variant="outlineLight">{t.form.title}</ButtonLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="prose-lux reveal">
              {seo && <p className="!text-[17px] !text-ink">{pick(seo.intro, lang)}</p>}
              <p className="!text-[16px]">{pick(c.description, lang)}</p>
            </div>
            <aside className="reveal mt-8 border-l-2 border-gold bg-cream-deep p-7">
              <h2 className="text-[11px] font-semibold uppercase tracking-luxe text-gold-dark">{t.services.infoTitle}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{pick(c.info, lang)}</p>
            </aside>
          </div>
          <ServiceVisual image={c.image} stockKey={c.slug} icon={c.icon} alt={c.image && seo ? pick(seo.alt, lang) : name} label={t.services.photoSoon} className="reveal aspect-[4/3] lg:aspect-auto lg:min-h-[420px]" sizes="(min-width:1024px) 45vw, 100vw" />
        </div>
      </section>

      {focus.length > 0 && (
        <section className="pb-16 sm:pb-20">
          <div className="container-site">
            <h2 className="text-center font-serif text-3xl text-ink">{t.services.focusTitle}</h2>
            <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3">
              {focus.map((f) => (
                <li key={f.slug}>
                  <Link href={`/${lang}/services/${c.slug}/${f.slug}/`} className="group flex h-full flex-col border border-mink/20 bg-white/60 p-6 hover:border-gold">
                    <span className="font-serif text-2xl text-ink group-hover:text-gold-dark">{pick(f.h1, lang)}</span>
                    <span className="mt-2 flex-1 text-[13px] leading-relaxed text-mink-dark">{pick(f.desc, lang)}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {t.services.explore} <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section bg-cream-deep pt-16 sm:pt-20">
        <div className="container-site">
          <h2 className="reveal text-center font-serif text-4xl text-ink">{t.services.applications}</h2>
          <div className="hairline mx-auto my-8 w-32" aria-hidden />
          <ul className="mx-auto grid max-w-5xl gap-x-10 sm:grid-cols-2">
            {c.items.map((it) => {
              const n = pick(it.name, lang);
              const price = priceFor(it.id);
              return (
                <li key={it.id} className="flex items-center gap-4 border-b border-mink/20 py-4">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
                  <span className="flex-1 text-[15px] text-ink">{n}</span>
                  {price && <span className="text-[13px] text-mink-dark">{price}</span>}
                  <a href={waLink(fill(t.wa.askPrice, { service: withTr(`${name} – ${n}`, `${pick(c.name, "tr")} – ${pick(it.name, "tr")}`) }))} target="_blank" rel="noopener noreferrer"
                    aria-label={`${t.prices.ask}: ${n}`} title={t.prices.ask}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#1F7A4D] transition-colors hover:bg-[#1F7A4D] hover:text-white">
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[13px] italic text-mink-dark">{priceNote(c.slug, lang) ?? t.prices.disclaimer}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={waLink(fill(t.wa.bookService, { service: withTr(name, pick(c.name, "tr")) }))} variant="wa"><WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}</ButtonLink>
            <ButtonLink href={`/${lang}/prices/#${c.slug}`} variant="outline">{t.nav.prices}</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <h2 className="text-center font-serif text-3xl text-ink">{t.services.otherCategories}</h2>
          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/${lang}/services/${o.slug}/`} className="group inline-flex items-center gap-2 border border-mink/25 px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-ink-soft hover:border-gold hover:text-gold-dark">
                  {pick(o.name, lang)} <ArrowIcon className="h-3.5 w-3.5 text-gold" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={[
        breadcrumbSchema(crumbs.map((x) => ({ name: x.label, url: absUrl(x.href) }))),
        {
          "@context": "https://schema.org", "@type": "Service", name: h1, serviceType: name,
          description: pick(c.description, lang),
          provider: { "@id": absUrl("/#salon") },
          areaServed: { "@type": "City", name: "Kemer" },
          url: absUrl(`/${lang}/services/${c.slug}/`),
          hasOfferCatalog: {
            "@type": "OfferCatalog", name,
            itemListElement: c.items.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: pick(it.name, lang) } })),
          },
        },
      ]} />
    </>
  );
}
