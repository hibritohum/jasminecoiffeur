import type { Metadata } from "next";
import { langParams, resolveLang, type LangParams } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { categoryOptions } from "@/lib/content";
import { site, telHref } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import PageHero from "@/components/PageHero";
import AppointmentForm from "@/components/AppointmentForm";
import { ButtonLink } from "@/components/Button";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";

export const generateStaticParams = langParams;
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "appointment/", t.meta.appointmentTitle, t.meta.appointmentDesc);
}

export default async function AppointmentPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <PageHero eyebrow={t.nav.book} title={t.form.title} text={t.form.intro}
        crumbs={[{ href: `/${lang}/`, label: t.nav.home }, { href: `/${lang}/appointment/`, label: t.nav.book }]} />
      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <AppointmentForm lang={lang} t={t.form} cats={categoryOptions(lang)} idPrefix="appt" />
          <aside className="h-fit bg-ink p-8 text-cream lg:sticky lg:top-32">
            <h2 className="font-serif text-3xl">{t.home.waTitle}</h2>
            <p className="mt-3 text-[14px] text-cream/70">{t.home.waText}</p>
            <ButtonLink href={waLink(t.wa.book)} variant="wa" className="mt-6 w-full"><WhatsAppIcon className="h-4 w-4" />WhatsApp</ButtonLink>
            <ul className="mt-8 space-y-4 border-t border-cream/15 pt-8 text-[14px] text-cream/80">
              <li className="flex gap-3"><PhoneIcon className="h-5 w-5 shrink-0 text-gold" /><a href={telHref()} className="hover:text-gold-light">{site.phoneDisplay}</a></li>
              <li className="flex gap-3"><ClockIcon className="h-5 w-5 shrink-0 text-gold" />{t.contact.everyDay} {site.hours.open}–{site.hours.close}</li>
              <li className="flex gap-3"><PinIcon className="h-5 w-5 shrink-0 text-gold" />{site.address.full}</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
