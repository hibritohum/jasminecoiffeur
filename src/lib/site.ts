import site from "@content/site.json";

export { site };
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Sitenin tam adresi (alt yol dahil). GitHub Actions'ta otomatik gelir. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl || "http://localhost:3000").replace(/\/+$/, "");

/** public/ altındaki dosya yolu → basePath eklenmiş yol */
export function asset(src: string): string {
  if (!src) return src;
  if (/^https?:\/\//.test(src)) return src;
  return BASE_PATH + (src.startsWith("/") ? src : "/" + src);
}
/** Site içi yol → mutlak URL (canonical, hreflang, sitemap için) */
export function absUrl(path: string): string {
  return SITE_URL + (path.startsWith("/") ? path : "/" + path);
}
export function telHref() {
  return `tel:${site.phoneE164}`;
}
