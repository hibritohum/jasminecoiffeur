import servicesData from "@content/services.json";
import pricesData from "@content/prices.json";
import galleryData from "@content/gallery.json";
import testimonialsData from "@content/testimonials.json";
import campaignsData from "@content/campaigns.json";
import type { L10n, Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";

export type ServiceItem = { id: string; name: L10n };
export type ServiceCategory = {
  slug: string; icon: string; image: string;
  name: L10n; summary: L10n; description: L10n; info: L10n;
  items: ServiceItem[];
};
export type GalleryItem = {
  type?: "photo" | "before-after";
  src?: string; before?: string; after?: string;
  category: string;
  alt: Partial<L10n>;
  sample?: boolean;
};
export type Testimonial = { name: string; text: Partial<L10n> | string; source?: string; date?: string };
export type Campaign = { active: boolean; title: Partial<L10n>; text: Partial<L10n>; validUntil?: string };

export const categories = servicesData.categories as ServiceCategory[];
export const prices: Record<string, string> = Object.fromEntries(
  (pricesData as { prices: { id: string; price: string }[] }).prices.map((p) => [p.id, p.price]),
);
export const galleryItems = (galleryData as { items: GalleryItem[] }).items;
export const testimonials = (testimonialsData as { testimonials: Testimonial[] }).testimonials;

export const galleryCategories = [
  "haircut", "balayage", "ombre", "highlights", "coloring", "keratin",
  "hair-care", "bridal", "updo", "extension", "brows", "makeup", "nails", "skin-care", "salon",
] as const;

/** Eski galeri kategori değerlerini güncel portföy kategorilerine eşler */
export const legacyGalleryCategory: Record<string, string> = {
  "hair-cut-design": "haircut", "hair-coloring": "coloring", "hair-care-repair": "hair-care", botox: "hair-care",
  "styling-special": "hair-care", "brows-lashes": "makeup", "hands-feet": "nails", waxing: "skin-care",
  "bridal-packages": "bridal", skincare: "skin-care",
};

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
export function priceFor(id: string): string {
  return (prices[id] || "").trim();
}
export function activeCampaigns(): Campaign[] {
  const today = new Date().toISOString().slice(0, 10);
  return (campaignsData as { campaigns: Campaign[] }).campaigns.filter(
    (c) => c.active && (!c.validUntil || c.validUntil >= today),
  );
}
export function categoryOptions(lang: Locale) {
  return categories.map((c) => ({
    slug: c.slug,
    name: pick(c.name, lang),
    nameTr: c.name.tr,
    items: c.items.map((i) => ({ id: i.id, name: pick(i.name, lang), nameTr: i.name.tr })),
  }));
}
