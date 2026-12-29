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
import { ArrowIcon } from "@/components/Icons";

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
      <section className="section">
        <div className="container-site">
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <li key={c.slug} className="reveal">
                <Link href={`/${lang}/services/${c.slug}/`} className="group block">
                  <div className="relative">
                    <ServiceVisual image={c.image} stockKey={c.slug} icon={c.icon} alt={pick(c.name, lang)} label={t.services.photoSoon} className="aspect-[4/3]"
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                    <span className="absolute left-0 top-0 bg-ink px-3 py-2 font-serif text-lg text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-6 font-serif text-3xl text-ink transition-colors group-hover:text-gold-dark">{pick(c.name, lang)}</h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-mink-dark">{pick(c.summary, lang)}</p>
                  <p className="mt-3 text-[12px] text-mink-dark">{c.items.slice(0, 5).map((it) => pick(it.name, lang)).join(" · ")}{c.items.length > 5 ? " …" : ""}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {t.services.explore} <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.services.title, url: absUrl(`/${lang}/services/`) }])} />
    </>
  );
}
