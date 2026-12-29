import manifest from "@/generated/images.json";
import Picture from "./Picture";
import { CategoryIcon } from "./Icons";
import { realImages } from "@/data/real-images";

const m = manifest as Record<string, unknown>;

/** Hizmet görseli. Öncelik: panelden yüklenen fotoğraf (image) → salonun Instagram'dan seçilmiş gerçek fotoğrafı (realImages) → temsili görsel (stockKey, content/stock-images.json)
 *  → zarif çizim. Galeri ve öncesi/sonrası bölümleri bu bileşeni kullanmaz. */
export default function ServiceVisual({
  image, stockKey, icon, alt, label, className = "", sizes, priority,
}: { image?: string; stockKey?: string; icon: string; alt: string; label: string; className?: string; sizes?: string; priority?: boolean }) {
  const stock = stockKey ? `/images/stock/${stockKey}.jpg` : "";
  const real = stockKey ? realImages[stockKey] : "";
  const src = image || (real && m[real] ? real : "") || (stock && m[stock] ? stock : "");
  if (src) {
    return (
      <Picture src={src} alt={alt} sizes={sizes} priority={priority} className={`block overflow-hidden bg-beige ${className}`}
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
