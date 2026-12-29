import Link from "next/link";
import type { Metadata } from "next";
import { pick } from "@/i18n/config";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { categories } from "@/lib/content";
import { absUrl } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ServiceVisual from "@/components/ServiceVisual";
import JsonLd from "@/components/JsonLd";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import { fill } from "@/i18n/dictionaries";
import { waLink } from "@/lib/whatsapp";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "services/", t.meta.servicesTitle, t.meta.servicesDesc);
}

export default async function ServicesPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <PageHero eyebrow="Jasmine Coiffeur" title={t.services.title} text={t.services.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/services/`, label: t.services.title }]} />
      <nav aria-label={t.services.title} className="sticky top-[64px] z-30 border-b border-mink/15 bg-cream/95 backdrop-blur lg:hidden">
        <ul className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#${c.slug}`} className="block whitespace-nowrap border border-mink/30 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                {pick(c.name, lang)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section className="section max-sm:pt-10">
        <div className="container-site">
          <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
            {categories.map((c, i) => {
              const name = pick(c.name, lang);
              const tr = pick(c.name, "tr");
              return (
                <li key={c.slug} id={c.slug} className="reveal scroll-mt-32 max-sm:border max-sm:border-mink/15 max-sm:bg-white/60">
                  <Link href={`/${lang}/services/${c.slug}/`} className="group block">
                    <div className="relative">
                      <ServiceVisual image={c.image} stockKey={c.slug} icon={c.icon} alt={name} label={t.services.photoSoon} priority={i === 0} className="aspect-[16/10] sm:aspect-[4/3]"
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                      <span className="absolute left-0 top-0 bg-ink px-3 py-2 font-serif text-lg text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="max-sm:px-5 max-sm:pt-5">
                      <h2 className="mt-0 font-serif text-[26px] leading-tight text-ink transition-colors group-hover:text-gold-dark sm:mt-6 sm:text-3xl">{name}</h2>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-mink-dark sm:mt-3">{pick(c.summary, lang)}</p>
                      <p className="mt-2.5 text-[12px] leading-relaxed text-mink-dark sm:mt-3">{c.items.slice(0, 5).map((it) => pick(it.name, lang)).join(" · ")}{c.items.length > 5 ? " …" : ""}</p>
                    </div>
                  </Link>
                  <div className="mt-5 flex flex-wrap gap-2 max-sm:px-5 max-sm:pb-5">
                    <Link href={`/${lang}/services/${c.slug}/`}
                      className="inline-flex min-h-[44px] flex-1 basis-[150px] items-center justify-center gap-2 whitespace-nowrap bg-ink px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em] text-cream transition-colors hover:bg-ink-soft sm:flex-none sm:bg-transparent sm:px-0 sm:text-gold-dark sm:hover:bg-transparent">
                      {t.services.explore} <ArrowIcon className="h-4 w-4" />
                    </Link>
                    <a href={waLink(fill(t.wa.askPrice, { service: lang === "tr" || name === tr ? name : `${name} (${tr})` }))} target="_blank" rel="noopener noreferrer"
                      aria-label={`${t.prices.ask}: ${name}`}
                      className="inline-flex min-h-[44px] flex-1 basis-[150px] items-center justify-center gap-2 whitespace-nowrap border border-[#1F7A4D]/50 px-3 sm:flex-none sm:basis-auto text-[10.5px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] text-[#1F7A4D] transition-colors hover:bg-[#1F7A4D] hover:text-white sm:ml-auto">
                      <WhatsAppIcon className="h-4 w-4" />{t.prices.ask}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.services.title, url: absUrl(`/${lang}/services/`) }])} />
    </>
  );
}
