"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, localeNames, localeShort, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname() || `/${lang}/`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const links = [
    { href: `/${lang}/`, label: nav.home },
    { href: `/${lang}/about/`, label: nav.about },
    { href: `/${lang}/services/`, label: nav.services },
    { href: `/${lang}/gallery/`, label: nav.gallery },
    { href: `/${lang}/prices/`, label: nav.prices },
    { href: `/${lang}/contact/`, label: nav.contact },
  ];
  const isActive = (href: string) =>
    href === `/${lang}/` ? pathname === href : pathname.startsWith(href);
  const switchTo = (l: Locale) => pathname.replace(/^\/(tr|en|ru|de)(?=\/|$)/, `/${l}`) || `/${l}/`;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 bg-ink/95 text-cream backdrop-blur transition-shadow duration-500 ${scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,.25)]" : ""}`}>
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-5 sm:px-8">
        <Link href={`/${lang}/`} className={`flex shrink-0 items-center transition-all duration-500 ${scrolled ? "py-2" : "py-3"}`} aria-label="Jasmine Coiffeur – Hair Design & Beauty Center">
          <img src={asset("/images/brand/logo.png")} alt="Jasmine Coiffeur logo" width={1536} height={1024}
            className={`w-auto transition-all duration-500 ${scrolled ? "h-12" : "h-14 sm:h-16"}`} />
        </Link>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold-light after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-500 ${isActive(l.href) ? "text-gold-light after:w-full" : "text-cream/85 after:w-0 hover:after:w-full"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-1" aria-label={nav.language}>
            {locales.map((l) => (
              <li key={l}>
                <Link href={switchTo(l)} hrefLang={l} lang={l} title={localeNames[l]} aria-label={localeNames[l]}
                  aria-current={l === lang ? "true" : undefined}
                  className={`px-1.5 py-1 text-[11px] font-medium tracking-[0.14em] transition-colors ${l === lang ? "text-gold-light" : "text-cream/55 hover:text-cream"}`}>
                  {localeShort[l]}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/appointment/`}
            className="border border-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold hover:text-ink">
            {nav.book}
          </Link>
        </div>

        <button ref={toggleRef} type="button" onClick={() => setOpen((o) => !o)}
          className="-mr-2 p-2 text-cream lg:hidden" aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? nav.close : nav.menu}>
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      <div id="mobile-menu" hidden={!open}
        className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-64px)] overflow-y-auto border-t border-cream/10 bg-ink px-6 pb-28 pt-4 lg:hidden">
        <nav aria-label="Mobil menü">
          <ul className="divide-y divide-cream/10">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`block py-4 font-serif text-2xl ${isActive(l.href) ? "text-gold-light" : "text-cream"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={`/${lang}/appointment/`}
          className="mt-8 block bg-gold py-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-ink">
          {nav.book}
        </Link>
        <p className="mt-10 text-[10px] uppercase tracking-luxe text-cream/50">{nav.language}</p>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {locales.map((l) => (
            <li key={l}>
              <Link href={switchTo(l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}
                className={`block border py-3 text-center text-xs tracking-[0.14em] ${l === lang ? "border-gold text-gold-light" : "border-cream/20 text-cream/80"}`}>
                {localeShort[l]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
