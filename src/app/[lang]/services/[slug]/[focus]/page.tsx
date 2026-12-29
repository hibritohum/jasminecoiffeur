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
import { focusServices, getFocus } from "@/data/focus-services";
import { categorySeo } from "@/data/seo-categories";
import PageHero from "@/components/PageHero";
import ServiceVisual from "@/components/ServiceVisual";
import JsonLd from "@/components/JsonLd";
import { ButtonLink } from "@/components/Button";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";

type P = { params: Promise<{ lang: string; slug: string; focus: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => focusServices.map((f) => ({ lang, slug: f.category, focus: f.slug })));
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { focus } = await params;
  const { lang } = await resolveLang(params);
  const f = getFocus(focus);
  if (!f) return {};
  return pageMeta(lang, `services/${f.category}/${f.slug}/`, pick(f.title, lang), pick(f.desc, lang));
}

export default async function FocusPage({ params }: P) {
  const { slug, focus } = await params;
  const { lang, t } = await resolveLang(params);
  const f = getFocus(focus);
  const c = getCategory(slug);
  if (!f || !c || f.category !== c.slug) notFound();
  const h1 = pick(f.h1, lang);
  const catName = pick(categorySeo[c.slug]?.h1 ?? c.name, lang);
  const items = f.items
    .map((id) => categories.flatMap((x) => x.items).find((i) => i.id === id))
    .filter(Boolean) as (typeof c.items)[number][];
  const related = f.related.map((r) => getFocus(r)).filter(Boolean) as typeof focusServices;
  const url = `/${lang}/services/${c.slug}/${f.slug}/`;
  const crumbs = [
    { href: `/${lang}/`, label: t.nav.home },
    { href: `/${lang}/services/`, label: t.services.title },
    { href: `/${lang}/services/${c.slug}/`, label: pick(c.name, lang) },
    { href: url, label: h1 },
  ];
  const service = pick(f.h1, "tr");

  return (
    <>
      <PageHero eyebrow={catName} title={h1} text={pick(f.desc, lang)} crumbs={crumbs}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={waLink(fill(t.wa.bookService, { service: lang === "tr" ? service : `${h1} (${service})` }))} variant="wa">
            <WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}
          </ButtonLink>
          <ButtonLink href={waLink(fill(t.wa.askPrice, { service: lang === "tr" ? service : `${h1} (${service})` }))} variant="outlineLight">
            <WhatsAppIcon className="h-4 w-4" />{t.prices.ask}
          </ButtonLink>
          <ButtonLink href={`/${lang}/appointment/?hizmet=${c.slug}`} variant="outlineLight">{t.form.title}</ButtonLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-[1.25fr_1fr]">
          <article className="prose-lux">
            {f.body[lang].map((p, i) => <p key={i} className={`reveal ${i === 0 ? "!text-[17px]" : ""}`}>{p}</p>)}
            {items.length > 0 && (
              <>
                <h2 className="reveal mb-4 mt-10 font-serif text-3xl text-ink">{t.services.includes}</h2>
                <ul className="reveal divide-y divide-mink/20 border-y border-mink/20">
                  {items.map((it) => {
                    const n = pick(it.name, lang);
                    const price = priceFor(it.id);
                    return (
                      <li key={it.id} className="flex items-center gap-4 py-3.5">
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
                        <span className="flex-1 text-[15px] text-ink">{n}</span>
                        <span className="text-[13px] text-mink-dark">{price || t.prices.onRequest}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 !text-[13px] italic text-mink-dark">{priceNote(c.slug, lang) ?? t.prices.disclaimer}</p>
              </>
            )}
          </article>
          <aside className="space-y-8">
            <ServiceVisual image={c.image} stockKey={f.slug} icon={f.icon} alt={pick(f.alt, lang)} label={t.services.photoSoon} className="aspect-[4/3]" sizes="(min-width:1024px) 40vw, 100vw" />
            <div className="bg-ink p-8 text-cream">
              <h2 className="font-serif text-2xl">{t.services.whyTitle}</h2>
              <ul className="mt-5 space-y-3 text-[14px] text-cream/80">
                {t.about.features.map((x) => (
                  <li key={x} className="flex gap-3"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{x}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-cream-deep pt-16 sm:pt-20">
        <div className="container-site">
          <h2 className="text-center font-serif text-3xl text-ink">{t.services.relatedTitle}</h2>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${lang}/services/${r.category}/${r.slug}/`} className="group flex h-full items-center justify-between gap-3 border border-mink/20 bg-cream p-6 hover:border-gold">
                  <span className="font-serif text-xl text-ink group-hover:text-gold-dark">{pick(r.h1, lang)}</span>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-gold" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={`/${lang}/services/${c.slug}/`} variant="outline">{pick(c.name, lang)}</ButtonLink>
            <ButtonLink href={`/${lang}/prices/#${c.slug}`} variant="outline">{t.nav.prices}</ButtonLink>
          </div>
        </div>
      </section>

      <JsonLd data={[
        breadcrumbSchema(crumbs.map((x) => ({ name: x.label, url: absUrl(x.href) }))),
        {
          "@context": "https://schema.org", "@type": "Service", name: h1, serviceType: h1,
          description: pick(f.desc, lang), url: absUrl(url),
          provider: { "@id": absUrl("/#salon") },
          areaServed: { "@type": "City", name: "Kemer" },
          availableLanguage: ["tr", "en", "ru", "de"],
        },
      ]} />
    </>
  );
}
