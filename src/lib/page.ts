import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export type LangParams = { params: Promise<{ lang: string }> };
export const langParams = () => locales.map((lang) => ({ lang }));

export async function resolveLang(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang: lang as Locale, t: getDictionary(lang as Locale) };
}
