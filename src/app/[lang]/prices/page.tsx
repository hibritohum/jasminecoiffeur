import Link from "next/link";
import type { Metadata } from "next";
import { pick } from "@/i18n/config";
import { fill } from "@/i18n/dictionaries";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { categories, priceFor } from "@/lib/content";
import { absUrl } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { priceNote } from "@/data/price-notes";
import AccordionHelper from "@/components/AccordionHelper";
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

          <nav aria-label={t.services.title} className="sticky top-[64px] z-30 -mx-5 mt-10 border-b border-mink/15 bg-cream/95 backdrop-blur md:static md:mx-auto md:mt-12 md:max-w-5xl md:border-0 md:bg-transparent">
            <ul className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:flex-wrap md:justify-center md:overflow-visible md:p-0">
              {categories.map((c) => (
                <li key={c.slug} className="shrink-0">
                  <a href={`#${c.slug}`} className="block whitespace-nowrap border border-mink/25 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:border-gold hover:text-gold-dark">
                    {pick(c.name, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mx-auto mt-8 max-w-4xl space-y-3 md:mt-16 md:space-y-16">
            {categories.map((c) => {
              const cname = pick(c.name, lang);
              return (
                <section key={c.slug} id={c.slug} aria-labelledby={`h-${c.slug}`} className="scroll-mt-32">
                  <details data-acc className="group max-md:border max-md:border-mink/20 max-md:bg-white/60">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 max-md:min-h-[60px] max-md:px-4 md:cursor-default md:items-end md:border-b md:border-ink md:pb-4 [&::-webkit-details-marker]:hidden">
                    <h2 id={`h-${c.slug}`} className="font-serif text-[22px] leading-tight text-ink md:text-3xl">{cname}</h2>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-[11px] text-mink-dark md:hidden">{c.items.length}</span>
                      <svg viewBox="0 0 12 12" className="h-3 w-3 text-gold-dark transition-transform group-open:rotate-180 md:hidden" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M2 4.5l4 3.5 4-3.5" /></svg>
                      <Link href={`/${lang}/services/${c.slug}/`} className="hidden min-h-[32px] shrink-0 items-center text-[11px] uppercase tracking-[0.18em] text-gold-dark hover:underline md:inline-flex">{t.services.explore}</Link>
                    </span>
                  </summary>
                  <div className="max-md:border-t max-md:border-mink/15 max-md:px-4 max-md:pb-2">
                  {priceNote(c.slug, lang) && <p className="pb-1 pt-4 text-[13px] italic leading-relaxed text-mink-dark md:pb-2 md:pt-5">{priceNote(c.slug, lang)}</p>}
                  <table className="w-full text-left">
                    <caption className="sr-only">{cname}</caption>
                    <thead className="sr-only"><tr><th scope="col">{t.prices.service}</th><th scope="col">{t.prices.price}</th><th scope="col">WhatsApp</th></tr></thead>
                    <tbody>
                      {c.items.map((it) => {
                        const n = pick(it.name, lang);
                        const price = priceFor(it.id);
                        return (
                          <tr key={it.id} className="border-b border-mink/15">
                            <th scope="row" className="py-3 pr-3 text-[15px] font-normal text-ink md:py-3.5 md:pr-4">
                              {n}
                              <span className="mt-0.5 block text-[13px] text-mink-dark sm:hidden">
                                {price || <span className="italic">{t.prices.onRequest}</span>}
                              </span>
                            </th>
                            <td className="hidden whitespace-nowrap py-3.5 pr-3 text-right text-[14px] text-mink-dark sm:table-cell">
                              {price || <span className="italic text-mink-dark">{t.prices.onRequest}</span>}
                            </td>
                            <td className="w-px py-3 text-right md:py-3.5">
                              <a href={waLink(fill(t.wa.askPrice, { service: lang === "tr" ? `${cname} – ${n}` : `${cname} – ${n} (${pick(c.name, "tr")} – ${pick(it.name, "tr")})` }))} target="_blank" rel="noopener noreferrer"
                                aria-label={`${t.prices.ask}: ${n}`}
                                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 whitespace-nowrap border border-[#1F7A4D]/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F7A4D] hover:bg-[#1F7A4D] hover:text-white">
                                <WhatsAppIcon className="h-3.5 w-3.5" /><span className="hidden sm:inline">{t.prices.ask}</span>
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <Link href={`/${lang}/services/${c.slug}/`} className="my-4 inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark md:hidden">
                    {t.services.explore} <span aria-hidden>→</span>
                  </Link>
                  </div>
                  </details>
                </section>
              );
            })}
          </div>
        </div>
      </section>
      <AccordionHelper />
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.prices.title, url: absUrl(`/${lang}/prices/`) }])} />
    </>
  );
}
