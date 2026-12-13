import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Testimonial } from "@/lib/content";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import { ButtonLink } from "./Button";

/** Yalnızca content/testimonials.json içindeki gerçek yorumları gösterir; boşsa Google yorumlarına yönlendirir. */
export default function Testimonials({ lang, t, items }: { lang: Locale; t: Dictionary["testimonials"]; items: Testimonial[] }) {
  return (
    <section className="section bg-ink text-cream">
      <div className="container-site">
        <SectionHeading title={t.title} text={items.length ? undefined : t.empty} light />
        {items.length > 0 && (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((r, i) => (
              <li key={i} className="reveal border border-cream/15 p-8">
                <blockquote>
                  <span className="font-serif text-6xl leading-none text-gold" aria-hidden>“</span>
                  <p className="mt-2 font-serif text-xl leading-relaxed text-cream/90">
                    {typeof r.text === "string" ? r.text : pick(r.text, lang)}
                  </p>
                  <footer className="mt-6 text-[11px] uppercase tracking-[0.2em] text-gold-light">
                    {r.name}{r.source ? <span className="text-cream/45"> · {r.source}</span> : null}
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        )}
        {site.googleReviewsUrl && (
          <div className="mt-12 text-center">
            <ButtonLink href={site.googleReviewsUrl} variant="outlineLight">{t.google}</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
