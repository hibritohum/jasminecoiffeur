import Link from "next/link";
import type { Metadata } from "next";
import { pick } from "@/i18n/config";
import { fill } from "@/i18n/dictionaries";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { categories, priceFor } from "@/lib/content";
import { absUrl } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/Icons";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "prices/", t.meta.pricesTitle, t.meta.pricesDesc);
}

export default async function PricesPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <PageHero eyebrow="Jasmine Coiffeur" title={t.prices.title} text={t.prices.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/prices/`, label: t.prices.title }]} />
      <section className="section">
        <div className="container-site">
          <p role="note" className="mx-auto max-w-3xl border-l-2 border-gold bg-cream-deep px-6 py-5 text-[14px] leading-relaxed text-ink-soft">{t.prices.disclaimer}</p>

          <nav aria-label={t.services.title} className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="border border-mink/25 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:border-gold hover:text-gold-dark">
                {pick(c.name, lang)}
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-16 max-w-4xl space-y-16">
            {categories.map((c) => {
              const cname = pick(c.name, lang);
              return (
                <section key={c.slug} id={c.slug} aria-labelledby={`h-${c.slug}`}>
                  <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
                    <h2 id={`h-${c.slug}`} className="font-serif text-3xl text-ink">{cname}</h2>
                    <Link href={`/${lang}/services/${c.slug}/`} className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-gold-dark hover:underline">{t.services.explore}</Link>
                  </div>
                  <table className="w-full text-left">
                    <caption className="sr-only">{cname}</caption>
                    <thead className="sr-only"><tr><th scope="col">{t.prices.service}</th><th scope="col">{t.prices.price}</th><th scope="col">WhatsApp</th></tr></thead>
                    <tbody>
                      {c.items.map((it) => {
                        const n = pick(it.name, lang);
                        const price = priceFor(it.id);
                        return (
                          <tr key={it.id} className="border-b border-mink/15">
                            <th scope="row" className="py-3.5 pr-4 text-[15px] font-normal text-ink">{n}</th>
                            <td className="whitespace-nowrap py-3.5 pr-3 text-right text-[14px] text-mink-dark">
                              {price || <span className="italic text-mink-dark">{t.prices.onRequest}</span>}
                            </td>
                            <td className="w-px py-3.5 text-right">
                              <a href={waLink(fill(t.wa.askPrice, { service: lang === "tr" ? `${cname} – ${n}` : `${cname} – ${n} (${pick(c.name, "tr")} – ${pick(it.name, "tr")})` }))} target="_blank" rel="noopener noreferrer"
                                aria-label={`${t.prices.ask}: ${n}`}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#1F7A4D]/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F7A4D] hover:bg-[#1F7A4D] hover:text-white">
                                <WhatsAppIcon className="h-3.5 w-3.5" /><span className="hidden sm:inline">{t.prices.ask}</span>
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </section>
              );
            })}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.prices.title, url: absUrl(`/${lang}/prices/`) }])} />
    </>
  );
}
