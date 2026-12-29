import manifest from "@/generated/images.json";
import { asset } from "@/lib/site";

type Entry = { width: number; height: number; widths: number[]; base: string };
const m = manifest as Record<string, Entry>;

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Telefonda (640 px altı) kullanılacak ayrı görsel, ör. dikey salon fotoğrafı */
  mobileSrc?: string;
};

/** AVIF + WebP + duyarlı srcset; önceden scripts/optimize-images.mjs ile üretilir */
export default function Picture({ src, alt, sizes = "100vw", className, imgClassName, priority, mobileSrc }: Props) {
  const e = m[src];
  const loading = priority ? "eager" : "lazy";
  if (!e) {
    return (
      <img src={asset(src)} alt={alt} className={imgClassName ?? className} loading={loading} decoding="async" />
    );
  }
  const set = (fmt: string, en: Entry = e) => en.widths.map((w) => `${asset(`${en.base}-${w}.${fmt}`)} ${w}w`).join(", ");
  const me = mobileSrc ? m[mobileSrc] : undefined;
  const fallback = asset(`${e.base}-${e.widths[Math.min(1, e.widths.length - 1)]}.webp`);
  return (
    <picture className={className}>
      {me && <source media="(max-width: 639px)" type="image/avif" srcSet={set("avif", me)} sizes="100vw" />}
      {me && <source media="(max-width: 639px)" type="image/webp" srcSet={set("webp", me)} sizes="100vw" />}
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={e.width}
        height={e.height}
        loading={loading}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={imgClassName}
      />
    </picture>
  );
}
