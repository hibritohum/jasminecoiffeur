import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  gold: "bg-gold text-ink hover:bg-gold-light",
  dark: "bg-ink text-cream hover:bg-ink-soft",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
  outlineLight: "border border-cream/70 text-cream hover:bg-cream hover:text-ink",
  wa: "bg-[#1F7A4D] text-white hover:bg-[#186640]",
};
type Variant = keyof typeof styles;
const base =
  "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export function ButtonLink({ href, children, variant = "gold", className = "", external }: {
  href: string; children: ReactNode; variant?: Variant; className?: string; external?: boolean;
}) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    const blank = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={cls}>{children}</Link>;
}
