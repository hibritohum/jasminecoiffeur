import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({ eyebrow, title, text, crumbs, children }: {
  eyebrow?: string; title: string; text?: string; crumbs?: { href: string; label: string }[]; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,146,74,.22),transparent_60%)]" aria-hidden />
      <div className="container-site relative py-16 sm:py-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-cream/50">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-gold">/</span>}
                  {i < crumbs.length - 1 ? <Link href={c.href} className="hover:text-gold-light">{c.label}</Link> : <span aria-current="page" className="text-cream/80">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-4 text-[11px] font-medium uppercase tracking-luxe text-gold-light">{eyebrow}</p>}
        <h1 className="max-w-3xl animate-fadeUp font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">{title}</h1>
        <div className="hairline mt-8 w-40" aria-hidden />
        {text && <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-cream/75">{text}</p>}
        {children}
      </div>
    </section>
  );
}
