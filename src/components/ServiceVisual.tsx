import Picture from "./Picture";
import { CategoryIcon } from "./Icons";

/** Hizmet fotoğrafı; fotoğraf yüklenmemişse zarif bir çizim gösterir (gerçek çalışma gibi sunulmaz). */
export default function ServiceVisual({
  image, icon, alt, label, className = "", sizes,
}: { image?: string; icon: string; alt: string; label: string; className?: string; sizes?: string }) {
  if (image) {
    return (
      <Picture src={image} alt={alt} sizes={sizes} className={`block overflow-hidden ${className}`}
        imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
    );
  }
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-champagne-light via-beige to-champagne ${className}`}>
      <div className="absolute inset-3 border border-gold/40" aria-hidden />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cream/40 blur-2xl" aria-hidden />
      <div className="relative flex flex-col items-center gap-3 text-gold-dark">
        <CategoryIcon name={icon} className="h-14 w-14 transition-transform duration-700 group-hover:scale-110" strokeWidth={1} />
        <span className="text-[10px] font-medium uppercase tracking-luxe text-mink-dark/70">{label}</span>
      </div>
      <span className="sr-only">{alt}</span>
    </div>
  );
}
