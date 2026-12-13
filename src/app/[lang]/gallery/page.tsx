import type { Metadata } from "next";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { galleryCategories } from "@/lib/content";
import { galleryView } from "@/lib/gallery";
import { absUrl, site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "gallery/", t.meta.galleryTitle, t.meta.galleryDesc);
}

export default async function GalleryPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const cats = t.gallery.categories as Record<string, string>;
  const items = galleryView(lang, (c) => `${cats[c] || ""} – Jasmine Coiffeur Kemer`);
  return (
    <>
      <PageHero eyebrow="Jasmine Coiffeur" title={t.gallery.title} text={t.gallery.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/gallery/`, label: t.gallery.title }]} />
      <section className="section">
        <div className="container-site">
          <Gallery items={items} t={t.gallery} categories={[...galleryCategories]} instagram={site.social.instagram} />
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, url: absUrl(`/${lang}/`) }, { name: t.gallery.title, url: absUrl(`/${lang}/gallery/`) }])} />
    </>
  );
}
