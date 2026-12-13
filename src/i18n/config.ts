export const locales = ["tr", "en", "ru", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";
export const localeNames: Record<Locale, string> = { tr: "Türkçe", en: "English", ru: "Русский", de: "Deutsch" };
export const localeShort: Record<Locale, string> = { tr: "TR", en: "EN", ru: "RU", de: "DE" };
export const ogLocale: Record<Locale, string> = { tr: "tr_TR", en: "en_GB", ru: "ru_RU", de: "de_DE" };
export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}
export type L10n = Record<Locale, string>;
/** Boş çeviride Türkçe metne düşer */
export function pick(v: Partial<L10n> | undefined, lang: Locale): string {
  if (!v) return "";
  return (v[lang] && v[lang]!.trim()) || v.tr || "";
}
