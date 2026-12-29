import type { Metadata } from "next";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { absUrl, asset, site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import SectionHeading from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import JsonLd from "@/components/JsonLd";
import { CheckIcon } from "@/components/Icons";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "about/", t.meta.aboutTitle, t.meta.aboutDesc);
}

export default async function AboutPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} text={a.lead}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/about/`, label: a.title }]} />
      <section className="section">
        <div className="container-site grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <figure className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 border border-gold/40" aria-hidden />
            <Picture src="/images/brand/yasemin-beyaz.jpg" alt={`${site.owner} – ${t.home.founderRole}, Jasmine Coiffeur Kemer`} priority
              sizes="(min-width:1024px) 420px, 90vw" className="relative block aspect-[4/5] overflow-hidden bg-beige" imgClassName="h-full w-full object-cover" />
            <figcaption className="relative mt-5 text-center text-[11px] uppercase tracking-luxe text-mink-dark">{a.ownerLabel} · {site.owner}</figcaption>
          </figure>
          <div className="prose-lux">
            {a.paragraphs.map((p) => <p key={p} className="reveal">{p}</p>)}
          </div>
        </div>
      </section>
      <section className="section bg-cream-deep">
        <div className="container-site">
          <SectionHeading title={a.featuresTitle} />
          <ul className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {a.features.map((f) => (
              <li key={f} className="reveal flex items-start gap-4 border border-mink/15 bg-cream p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold text-gold-dark"><CheckIcon className="h-4 w-4" /></span>
                <span className="pt-1.5 text-[15px] text-ink">{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={`/${lang}/appointment/`} variant="dark">{t.nav.book}</ButtonLink>
            <ButtonLink href={`/${lang}/services/`} variant="outline">{t.hero.ctaServices}</ButtonLink>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: a.title, url: absUrl(`/${lang}/about/`) }])} />
    </>
  );
}
