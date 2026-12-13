import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { categories } from "@/lib/content";
import { neighborhoods } from "@/data/neighborhoods";
import { focusServices } from "@/data/focus-services";
import { absUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { p: "", pr: 1 }, { p: "about/", pr: 0.8 }, { p: "services/", pr: 0.9 }, { p: "gallery/", pr: 0.7 },
    { p: "prices/", pr: 0.8 }, { p: "contact/", pr: 0.8 }, { p: "appointment/", pr: 0.8 }, { p: "kemer/", pr: 0.6 },
    { p: "privacy/", pr: 0.2 },
    ...categories.map((c) => ({ p: `services/${c.slug}/`, pr: 0.8 })),
    ...focusServices.map((f) => ({ p: `services/${f.category}/${f.slug}/`, pr: 0.8 })),
    ...neighborhoods.map((n) => ({ p: `kemer/${n.slug}/`, pr: 0.6 })),
  ];
  const now = new Date();
  return paths.flatMap(({ p, pr }) =>
    locales.map((l) => ({
      url: absUrl(`/${l}/${p}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: pr,
      alternates: { languages: { ...Object.fromEntries(locales.map((x) => [x, absUrl(`/${x}/${p}`)])), "x-default": absUrl(`/tr/${p}`) } },
    })),
  );
}
