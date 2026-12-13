import Link from "next/link";
import type { Metadata } from "next";
import { pick } from "@/i18n/config";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { absUrl } from "@/lib/site";
import { neighborhoods } from "@/data/neighborhoods";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { ArrowIcon, PinIcon } from "@/components/Icons";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "kemer/", t.meta.localTitle, t.meta.localDesc);
}

export default async function KemerPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <PageHero eyebrow="Kemer · Antalya" title={t.local.title} text={t.local.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/kemer/`, label: t.local.allAreas }]} />
      <section className="section">
        <div className="container-site">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((n) => (
              <li key={n.slug} className="reveal">
                <Link href={`/${lang}/kemer/${n.slug}/`} className="group flex h-full flex-col border border-mink/20 bg-white/60 p-7 transition-colors hover:border-gold">
                  <PinIcon className="h-6 w-6 text-gold-dark" />
                  <h2 className="mt-4 font-serif text-3xl text-ink">{pick(n.name, lang)}</h2>
                  <p className="mt-3 line-clamp-3 flex-1 text-[14px] leading-relaxed text-mink-dark">{pick(n.note, lang)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {t.local.readMore} <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.local.allAreas, url: absUrl(`/${lang}/kemer/`) }])} />
    </>
  );
}
