import manifest from "@/generated/images.json";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { GalleryViewItem } from "@/components/Gallery";
import { galleryItems, legacyGalleryCategory } from "./content";
import { asset } from "./site";

type Entry = { width: number; height: number; widths: number[]; base: string };
const m = manifest as Record<string, Entry>;

function variants(src: string) {
  const e = m[src];
  if (!e) return { thumb: { fallback: asset(src) }, full: asset(src) };
  const set = (fmt: string) => e.widths.map((w) => `${asset(`${e.base}-${w}.${fmt}`)} ${w}w`).join(", ");
  const largest = e.widths[e.widths.length - 1];
  const big = e.widths.find((w) => w >= 1600) ?? largest;
  return {
    thumb: { avif: set("avif"), webp: set("webp"), fallback: asset(`${e.base}-${Math.min(960, largest)}.webp`), w: e.width, h: e.height },
    full: asset(`${e.base}-${big}.webp`),
  };
}

export function galleryView(lang: Locale, defaultAlt: (cat: string) => string): GalleryViewItem[] {
  return galleryItems.map((it, i) => {
    const type = it.type === "before-after" ? "before-after" : "photo";
    const category = legacyGalleryCategory[it.category] || it.category;
    const alt = pick(it.alt, lang) || defaultAlt(category);
    if (type === "before-after" && it.before && it.after) {
      const a = variants(it.after);
      return {
        key: `g${i}`, type, category, alt, sample: !!it.sample, ...a,
        pair: { before: variants(it.before).full, after: a.full },
      };
    }
    const v = variants(it.src || "");
    return { key: `g${i}`, type: "photo", category, alt, sample: !!it.sample, ...v };
  });
}
