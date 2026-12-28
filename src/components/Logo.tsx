import { asset } from "@/lib/site";

/** Web için küçültülmüş logo (WebP + PNG yedek). Orijinal 1,9 MB'lık PNG sayfalarda kullanılmaz. */
export default function Logo({ alt, className, sizes = "200px", priority = false }: {
  alt: string; className?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/webp" sizes={sizes}
        srcSet={`${asset("/brand/logo-240.webp")} 240w, ${asset("/brand/logo-480.webp")} 480w, ${asset("/brand/logo-960.webp")} 960w`} />
      <img src={asset("/brand/logo-480.png")} alt={alt} width={480} height={320} className={className}
        loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : undefined} />
    </picture>
  );
}
