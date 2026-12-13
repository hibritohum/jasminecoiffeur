export default function SectionHeading({
  eyebrow, title, text, align = "center", as: Tag = "h2", light = false,
}: { eyebrow?: string; title: string; text?: string; align?: "center" | "left"; as?: "h1" | "h2"; light?: boolean }) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className={`mb-4 text-[11px] font-medium uppercase tracking-luxe ${light ? "text-gold-light" : "text-gold-dark"}`}>{eyebrow}</p>
      )}
      <Tag className={`font-serif text-4xl font-medium leading-[1.1] sm:text-5xl ${light ? "text-cream" : "text-ink"}`}>{title}</Tag>
      <div className={`my-6 flex items-center gap-3 ${center ? "justify-center" : ""}`} aria-hidden>
        <span className="h-px w-10 bg-gold/60" />
        <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
        <span className="h-px w-10 bg-gold/60" />
      </div>
      {text && <p className={`text-[15px] leading-relaxed ${light ? "text-champagne-light/80" : "text-mink-dark"}`}>{text}</p>}
    </div>
  );
}
