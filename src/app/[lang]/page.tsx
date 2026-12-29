import Link from "next/link";
import type { Metadata } from "next";
import { pick } from "@/i18n/config";
import { fill } from "@/i18n/dictionaries";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { activeCampaigns, categories, getCategory, testimonials } from "@/lib/content";
import { galleryView } from "@/lib/gallery";
import { absUrl, asset, site, telHref } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import Picture from "@/components/Picture";
import Logo from "@/components/Logo";
import SectionHeading from "@/components/SectionHeading";
import ServiceVisual from "@/components/ServiceVisual";
import { ButtonLink } from "@/components/Button";
import MapEmbed from "@/components/MapEmbed";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import SalonVideo from "@/components/SalonVideo";
import { homeSeo } from "@/data/home-seo";
import { focusServices } from "@/data/focus-services";
import JsonLd from "@/components/JsonLd";
import { ArrowIcon, ClockIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon, YouTubeIcon } from "@/components/Icons";

export const generateStaticParams = langParams;

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "", t.meta.homeTitle, t.meta.homeDesc);
}

const FEATURED = ["hair-cut-design", "hair-coloring", "hair-care-repair", "skin-care", "hands-feet", "makeup"];
const POPULAR = [
  "hair-coloring--balyaj", "hair-coloring--ombre", "hair-coloring--rofle", "hair-coloring--babylights",
  "hair-coloring--airtouch", "hair-coloring--platin-sari", "styling-special--brezilya-fonu", "hair-cut-design--katli-sac-kesimi",
];

export default async function HomePage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const h = t.home;
  const campaigns = activeCampaigns();
  const featured = FEATURED.map((s) => getCategory(s)!).filter(Boolean);
  const popular = POPULAR.map((id) => {
    const cat = categories.find((c) => c.items.some((i) => i.id === id))!;
    const item = cat?.items.find((i) => i.id === id);
    return item && { id, name: pick(item.name, lang), cat };
  }).filter(Boolean) as { id: string; name: string; cat: (typeof categories)[number] }[];
  const hs = homeSeo[lang];
  const focusByItem = new Map(focusServices.flatMap((f) => f.items.map((id) => [id, f] as const)));
  const care = getCategory("hair-care-repair")!;
  const bridal = getCategory("bridal-packages")!;
  const beforeAfter = galleryView(lang, (c) => (t.gallery.categories as Record<string, string>)[c] || "Jasmine Coiffeur")
    .filter((g) => g.type === "before-after");

  return (
    <>
      {/* 1 · HERO */}
      <section className="relative isolate overflow-hidden bg-cream">
        <Picture src={site.heroImage} mobileSrc="/images/gallery/salon-sac-tasarim-alani.jpg"
          alt="Jasmine Coiffeur – Hair Design & Beauty Center, Kemer" priority sizes="100vw"
          className="absolute inset-0 -z-20 block h-full w-full"
          imgClassName="h-full w-full animate-slowZoom object-cover object-center sm:object-right" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream via-cream/85 to-cream/10 max-sm:bg-none max-sm:bg-cream/[.82]" aria-hidden />
        <div className="container-site flex min-h-[calc(100svh-64px-62px)] items-center py-12 sm:min-h-[86vh] sm:py-20">
          <div className="max-w-xl animate-fadeUp text-center sm:text-left">
            <h1 className="font-serif font-normal text-ink">
              <span className="block text-[clamp(42px,13.5vw,56px)] leading-none tracking-[0.14em] sm:text-[84px]">JASMINE</span>
              <span className="mt-4 flex items-center justify-center gap-4 sm:justify-start">
                <span className="h-px w-12 bg-ink/70" aria-hidden />
                <span className="font-sans text-base font-normal tracking-[0.5em] sm:text-lg">COIFFEUR</span>
                <span className="h-px w-12 bg-ink/70" aria-hidden />
              </span>
              <span className="mt-5 block font-sans text-[11px] font-medium tracking-luxe text-gold-dark sm:text-xs">HAIR DESIGN &amp; BEAUTY CENTER</span>
            </h1>
            <p className="mt-7 font-serif text-[22px] italic leading-snug text-ink-soft sm:mt-8 sm:text-[28px]">“{t.hero.slogan}”</p>
            <p className="mt-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-mink-dark">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />{t.hero.experience}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <ButtonLink href={`/${lang}/appointment/`} variant="dark" className="max-sm:py-4">{t.hero.ctaBook}</ButtonLink>
              <ButtonLink href={`/${lang}/services/`} variant="outline">{t.hero.ctaServices}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {campaigns.length > 0 && (
        <section aria-label={h.campaignTitle} className="bg-gold text-ink">
          <div className="container-site flex flex-col gap-2 py-5 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-6">
            {campaigns.map((c, i) => (
              <p key={i} className="text-[14px]">
                <strong className="mr-2 font-semibold uppercase tracking-[0.18em]">{pick(c.title, lang)}</strong>{pick(c.text, lang)}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 2 · MARKA TANITIMI */}
      <section className="section">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 border border-gold/50" aria-hidden />
            <div className="relative flex aspect-[4/5] items-center justify-center bg-ink p-10">
              <Logo alt="Jasmine Coiffeur – Yasemin BEYAZ" sizes="(min-width:1024px) 360px, 280px" className="w-full" />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow={h.introEyebrow} title={h.introTitle} align="left" />
            <p className="reveal text-[15px] leading-[1.9] text-ink-soft">{h.introText}</p>
            <div className="reveal mt-8">
              <Link href={`/${lang}/about/`} className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
                {t.nav.about} <ArrowIcon className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2b · SALON TURU (gerçek salon videosu) */}
      <section className="section bg-cream-deep" aria-label={h.tourTitle}>
        <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <div className="reveal mx-auto w-full max-w-[300px] lg:max-w-none">
            <SalonVideo
              src={asset("/video/salon-turu.mp4")}
              poster={asset("/images/salon/video-kapak.jpg")}
              label={h.tourVideoLabel}
              playLabel={h.tourPlay}
              pauseLabel={h.tourPause}
            />
          </div>
          <div>
            <SectionHeading eyebrow={h.tourEyebrow} title={h.tourTitle} align="left" />
            <p className="reveal max-w-xl text-[15px] leading-[1.9] text-ink-soft">{h.tourText}</p>
            <div className="reveal mt-8">
              <Link href={`/${lang}/gallery/`} className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
                {h.tourCta} <ArrowIcon className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "VideoObject",
          name: h.tourTitle, description: h.tourText,
          thumbnailUrl: absUrl("/images/salon/video-kapak.jpg"),
          contentUrl: absUrl("/video/salon-turu.mp4"),
          uploadDate: "2026-12-29", duration: "PT43S",
        }} />
      </section>

      {/* 3 · 20 YILI AŞKIN DENEYİM */}
      <section className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(184,146,74,.18),transparent_55%)]" aria-hidden />
        <div className="container-site relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="reveal">
            <p className="font-serif text-[110px] leading-none text-gold-light sm:text-[150px]">20<span className="text-gold">+</span></p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">{h.expTitle}</h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/75">{h.expText}</p>
          </div>
          <dl className="reveal grid grid-cols-2 gap-px bg-cream/10">
            {h.expStats.map((s) => (
              <div key={s.label} className="bg-ink px-6 py-8 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-5xl text-gold-light">{s.value}</dd>
                <dd className="mt-2 text-[11px] uppercase tracking-[0.2em] text-cream/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4 · ÖNE ÇIKAN HİZMETLER */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow={t.nav.services} title={h.featuredTitle} text={h.featuredText} />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <li key={c.slug} className="reveal">
                <Link href={`/${lang}/services/${c.slug}/`} className="group block h-full border border-mink/15 bg-white/60 transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,18,15,.25)]">
                  <ServiceVisual image={c.image} stockKey={c.slug} icon={c.icon} alt={pick(c.name, lang)} label={t.services.photoSoon} className="aspect-[4/3]"
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                  <div className="p-7">
                    <h3 className="font-serif text-2xl text-ink">{pick(c.name, lang)}</h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-mink-dark">{pick(c.summary, lang)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {t.services.explore} <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <ButtonLink href={`/${lang}/services/`} variant="outline">{t.services.allServices}</ButtonLink>
          </div>
        </div>
      </section>

      {/* KEMER GÜZELLİK MERKEZİ – içerik bölümü */}
      <section className="section pt-0">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading eyebrow={hs.pillarEyebrow} title={hs.pillarTitle} align="left" />
            {hs.pillar.map((p, i) => <p key={i} className="reveal mb-5 text-[15px] leading-[1.9] text-ink-soft">{p}</p>)}
          </div>
          <div className="reveal self-end border border-gold/40 p-8">
            <h3 className="text-[11px] font-semibold uppercase tracking-luxe text-gold-dark">{hs.focusTitle}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6">
              {focusServices.map((f) => (
                <li key={f.slug} className="border-b border-mink/15">
                  <Link href={`/${lang}/services/${f.category}/${f.slug}/`} className="group flex items-center justify-between gap-2 py-3 text-[14px] text-ink hover:text-gold-dark">
                    {pick(f.h1, lang)} <ArrowIcon className="h-3.5 w-3.5 shrink-0 text-gold opacity-60 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 · POPÜLER SAÇ UYGULAMALARI */}
      <section className="section bg-cream-deep">
        <div className="container-site">
          <SectionHeading eyebrow={pick(getCategory("hair-coloring")!.name, lang)} title={h.popularTitle} text={h.popularText} />
          <ol className="mx-auto mt-14 grid max-w-4xl gap-x-12 sm:grid-cols-2">
            {popular.map((p, i) => (
              <li key={p.id} className="reveal border-b border-mink/20">
                <Link href={focusByItem.get(p.id) ? `/${lang}/services/${p.cat.slug}/${focusByItem.get(p.id)!.slug}/` : `/${lang}/services/${p.cat.slug}/`} className="group flex items-baseline gap-5 py-5">
                  <span className="font-serif text-lg text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl text-ink transition-colors group-hover:text-gold-dark">{p.name}</span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-mink-dark">{pick(p.cat.name, lang)}</span>
                  </span>
                  <ArrowIcon className="h-4 w-4 text-gold opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · KERATİN VE SAÇ BOTOKSU */}
      <section className="section">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <ServiceVisual image={care.image} stockKey="keratin" icon={care.icon} alt={h.keratinTitle} label={t.services.photoSoon} className="reveal aspect-[5/4]" sizes="(min-width:1024px) 50vw, 100vw" />
          <div>
            <SectionHeading eyebrow={pick(care.name, lang)} title={h.keratinTitle} align="left" />
            <p className="reveal text-[15px] leading-[1.9] text-ink-soft">{h.keratinText}</p>
            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={waLink(fill(t.wa.bookService, { service: h.keratinTitle }))} variant="wa"><WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}</ButtonLink>
              <ButtonLink href={`/${lang}/services/${care.slug}/`} variant="outline">{t.services.explore}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7 · GELİN SAÇI VE MAKYAJ */}
      <section className="section bg-champagne-light/60">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="lg:order-2">
            <ServiceVisual image={bridal.image} stockKey={bridal.slug} icon={bridal.icon} alt={h.bridalTitle} label={t.services.photoSoon} className="reveal aspect-[5/4]" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
          <div className="lg:order-1">
            <SectionHeading eyebrow={pick(bridal.name, lang)} title={h.bridalTitle} align="left" />
            <p className="reveal text-[15px] leading-[1.9] text-ink-soft">{h.bridalText}</p>
            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={waLink(fill(t.wa.bookService, { service: h.bridalTitle }))} variant="wa"><WhatsAppIcon className="h-4 w-4" />{t.services.bookCategory}</ButtonLink>
              <ButtonLink href={`/${lang}/services/${bridal.slug}/`} variant="outline">{t.services.explore}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 8 · ÖNCESİ / SONRASI */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow={t.nav.gallery} title={h.beforeAfterTitle} text={beforeAfter.length ? undefined : h.beforeAfterText} />
          <div className="mt-12">
            {beforeAfter.length > 0 ? (
              <Gallery items={beforeAfter.slice(0, 6)} t={t.gallery} categories={[]} instagram={site.social.instagram} showFilter={false} />
            ) : (
              <div className="reveal mx-auto grid max-w-3xl grid-cols-2 gap-4">
                {[t.gallery.before, t.gallery.after].map((x) => (
                  <div key={x} className="flex aspect-[4/5] items-end border border-dashed border-gold/50 bg-cream-deep/70 p-5">
                    <span className="text-[11px] uppercase tracking-luxe text-mink-dark">{x}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-10 text-center">
              <ButtonLink href={`/${lang}/gallery/`} variant="outline">{t.nav.gallery}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 9 · MÜŞTERİ YORUMLARI */}
      <Testimonials lang={lang} t={t.testimonials} items={testimonials} />

      {/* 10 · FİYAT BİLGİSİ */}
      <section className="section">
        <div className="container-site">
          <div className="reveal mx-auto max-w-4xl border border-gold/40 p-10 text-center sm:p-16">
            <SectionHeading title={h.pricesTitle} text={h.pricesText} />
            <p className="mx-auto mt-2 max-w-2xl text-[13px] italic text-mink-dark">{t.prices.disclaimer}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={`/${lang}/prices/`} variant="dark">{h.pricesCta}</ButtonLink>
              <ButtonLink href={waLink(t.wa.askGeneral)} variant="outline"><WhatsAppIcon className="h-4 w-4" />{t.prices.ask}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 11 · WHATSAPP RANDEVU */}
      <section className="bg-ink text-cream">
        <div className="container-site flex flex-col items-center gap-8 py-16 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="reveal max-w-2xl">
            <h2 className="font-serif text-4xl">{h.waTitle}</h2>
            <p className="mt-4 text-[15px] text-cream/70">{h.waText}</p>
          </div>
          <div className="reveal flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={waLink(t.wa.book)} variant="wa"><WhatsAppIcon className="h-5 w-5" />WhatsApp</ButtonLink>
            <ButtonLink href={`/${lang}/appointment/`} variant="outlineLight">{t.form.title}</ButtonLink>
          </div>
        </div>
      </section>

      {/* 12 · INSTAGRAM & YOUTUBE */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="@jasminecoiffeur" title={h.socialTitle} text={h.socialText} />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            {[
              { href: site.social.instagram, name: "Instagram", handle: "@jasminecoiffeur", Icon: InstagramIcon },
              { href: site.social.youtube, name: "YouTube", handle: "@jasminekuafor9553", Icon: YouTubeIcon },
            ].map(({ href, name, handle, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                className="reveal group flex items-center gap-6 border border-mink/20 bg-white/60 p-8 transition-colors hover:border-gold">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-gold-light transition-colors group-hover:bg-gold group-hover:text-ink">
                  <Icon className="h-7 w-7" />
                </span>
                <span>
                  <span className="block font-serif text-3xl text-ink">{name}</span>
                  <span className="text-[13px] text-mink-dark">{handle}</span>
                </span>
                <ArrowIcon className="ml-auto h-5 w-5 text-gold transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SIK SORULAN SORULAR */}
      <section className="section" aria-labelledby="faq">
        <div className="container-site max-w-3xl">
          <h2 id="faq" className="reveal text-center font-serif text-4xl text-ink sm:text-5xl">{hs.faqTitle}</h2>
          <div className="hairline mx-auto my-8 w-32" aria-hidden />
          <div className="divide-y divide-mink/20 border-y border-mink/20">
            {hs.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-ink marker:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: hs.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }} />
      </section>

      {/* 13 · GOOGLE HARİTALAR */}
      <section className="bg-cream-deep" aria-labelledby="visit">
        <div className="grid lg:grid-cols-[1fr_1.4fr]">
          <div className="container-site py-16 lg:max-w-none lg:px-16">
            <h2 id="visit" className="reveal font-serif text-4xl text-ink sm:text-5xl">{h.mapTitle}</h2>
            <div className="hairline my-8 w-32" aria-hidden />
            <ul className="reveal space-y-6 text-[15px] text-ink-soft">
              <li className="flex gap-4"><PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /><span>{site.address.full}</span></li>
              <li className="flex gap-4"><PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /><a href={telHref()} className="hover:text-gold-dark">{site.phoneDisplay}</a></li>
              <li className="flex gap-4"><ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /><span>{t.contact.everyDay} {site.hours.open}–{site.hours.close}</span></li>
            </ul>
            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.directionsUrl} variant="dark">{t.contact.directions}</ButtonLink>
              <ButtonLink href={telHref()} variant="outline">{t.contact.call}</ButtonLink>
            </div>
          </div>
          <MapEmbed t={t.cookie} directionsLabel={t.contact.directions} className="min-h-[420px]" />
        </div>
      </section>
    </>
  );
}
