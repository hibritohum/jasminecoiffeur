import type { Metadata } from "next";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "privacy/", t.meta.legalTitle, t.meta.legalDesc);
}

export default async function PrivacyPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <PageHero title={t.legal.title} text={t.legal.updated}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/privacy/`, label: t.footer.legal }]} />
      <section className="section">
        <div className="container-site max-w-3xl">
          <nav aria-label={t.legal.title} className="mb-12 flex flex-wrap gap-3">
            {t.legal.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="border border-mink/25 px-4 py-2 text-[12px] text-ink-soft hover:border-gold">{s.h}</a>
            ))}
          </nav>
          {t.legal.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-14">
              <h2 className="mb-5 font-serif text-3xl text-ink">{s.h}</h2>
              <div className="prose-lux">{s.p.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
