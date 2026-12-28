"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { waLink } from "@/lib/whatsapp";
import { CheckIcon, WhatsAppIcon } from "./Icons";

type Cat = { slug: string; name: string; nameTr: string; items: { id: string; name: string; nameTr: string }[] };
type Errors = Partial<Record<"name" | "phone" | "email" | "category" | "date" | "time" | "consent" | "form", string>>;

const TIMES = Array.from({ length: 24 }, (_, i) => {
  const m = 9 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${m % 60 ? "30" : "00"}`;
});
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const clean = (s: string, max: number) => s.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export default function AppointmentForm({ lang, t, cats, idPrefix = "f" }: {
  lang: Locale; t: Dictionary["form"]; cats: Cat[]; idPrefix?: string;
}) {
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [minDate, setMinDate] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const id = (k: string) => `${idPrefix}-${k}`;

  useEffect(() => {
    setMinDate(todayISO());
    const q = new URLSearchParams(window.location.search).get("hizmet");
    if (q && cats.some((c) => c.slug === q)) setCategory(q);
  }, [cats]);
  useEffect(() => { if (sentUrl) successRef.current?.focus(); }, [sentUrl]);

  const cat = useMemo(() => cats.find((c) => c.slug === category), [cats, category]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => clean(String(fd.get(k) || ""), k === "note" ? 600 : 120);
    const name = v("name"), phone = v("phone"), email = v("email"), date = v("date"), time = v("time"), note = v("note");
    const serviceId = v("service");
    const errs: Errors = {};

    // Spam koruması: gizli alan doluysa ya da form çok hızlı gönderildiyse reddet
    if (v("website") || Date.now() - startedAt.current < 2500) errs.form = t.tooFast;
    if (name.length < 2) errs.name = t.required;
    const digits = phone.replace(/\D/g, "");
    if (!phone) errs.phone = t.required;
    else if (digits.length < 10 || digits.length > 15 || !/^[+\d\s()-]+$/.test(phone)) errs.phone = t.invalidPhone;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = t.invalidEmail;
    if (!category) errs.category = t.required;
    if (!date) errs.date = t.required;
    else if (date < todayISO()) errs.date = t.invalidDate;
    if (!time) errs.time = t.required;
    else if (!TIMES.includes(time)) errs.time = t.invalidTime;
    if (!fd.get("consent")) errs.consent = t.consentRequired;

    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs).find((k) => k !== "form");
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    const item = cat?.items.find((i) => i.id === serviceId);
    const both = (a: string, b: string) => (lang === "tr" || a === b ? a : `${a} (${b})`);
    const [y, m, d] = date.split("-");
    const lines = [
      t.waGreeting,
      "",
      `${t.name}: ${name}`,
      `${t.phone}: ${phone}`,
      email && `${t.email}: ${email}`,
      cat && `${t.category}: ${both(cat.name, cat.nameTr)}`,
      `${t.service}: ${item ? both(item.name, item.nameTr) : t.anyService}`,
      `${t.date}: ${d}.${m}.${y}`,
      `${t.time}: ${time}`,
      note && `${t.note}: ${note}`,
    ].filter(Boolean) as string[];
    const url = waLink(lines.join("\n"));
    setSentUrl(url);
    window.dispatchEvent(new CustomEvent("jc-appointment", { detail: { category } }));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (sentUrl) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border border-gold/40 bg-cream p-8 text-center outline-none">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold-dark">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-serif text-3xl text-ink">{t.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-mink-dark">{t.successText}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={sentUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1F7A4D] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#186640]">
            <WhatsAppIcon className="h-4 w-4" /> {t.openWa}
          </a>
          <button type="button" onClick={() => { setSentUrl(null); startedAt.current = Date.now(); }}
            className="border border-ink/60 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-cream">
            {t.newRequest}
          </button>
        </div>
      </div>
    );
  }

  const field = "mt-2 w-full border border-mink/30 bg-white/70 px-4 py-3 text-[15px] text-ink placeholder:text-mink/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold aria-[invalid=true]:border-red-700";
  const label = "text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft";
  const Err = ({ k }: { k: keyof Errors }) =>
    errors[k] ? <p id={id(k) + "-err"} className="mt-1.5 text-[12px] text-red-800">{errors[k]}</p> : null;
  const aria = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? id(k) + "-err" : undefined });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={id("name")} className={label}>{t.name} *</label>
        <input id={id("name")} name="name" autoComplete="name" required maxLength={80} className={field} {...aria("name")} />
        <Err k="name" />
      </div>
      <div>
        <label htmlFor={id("phone")} className={label}>{t.phone} *</label>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20}
          placeholder="+90 5xx xxx xx xx" className={field} {...aria("phone")} />
        <Err k="phone" />
      </div>
      <div>
        <label htmlFor={id("email")} className={label}>{t.email} <span className="normal-case tracking-normal text-mink-dark">({t.optional})</span></label>
        <input id={id("email")} name="email" type="email" autoComplete="email" maxLength={100} className={field} {...aria("email")} />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor={id("category")} className={label}>{t.category} *</label>
        <select id={id("category")} name="category" value={category} onChange={(e) => setCategory(e.target.value)} className={field} {...aria("category")}>
          <option value="">{t.choose}</option>
          {cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <Err k="category" />
      </div>
      <div>
        <label htmlFor={id("service")} className={label}>{t.service}</label>
        <select id={id("service")} name="service" disabled={!cat} className={`${field} disabled:opacity-50`} defaultValue="">
          <option value="">{t.anyService}</option>
          {cat?.items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={id("date")} className={label}>{t.date} *</label>
        <input id={id("date")} name="date" type="date" min={minDate || undefined} required className={field} {...aria("date")} />
        <Err k="date" />
      </div>
      <div>
        <label htmlFor={id("time")} className={label}>{t.time} *</label>
        <select id={id("time")} name="time" required className={field} defaultValue="" {...aria("time")}>
          <option value="">{t.choose}</option>
          {TIMES.map((x) => <option key={x} value={x}>{x}</option>)}
        </select>
        <Err k="time" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("note")} className={label}>{t.note}</label>
        <textarea id={id("note")} name="note" rows={4} maxLength={600} placeholder={t.notePh} className={field} />
      </div>
      {/* Bal küpü (honeypot) – gerçek kullanıcılar görmez */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
          <input id={id("consent")} name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#8C6B2F]" {...aria("consent")} />
          <span>{t.consent}{" "}
            <Link href={`/${lang}/privacy/#kvkk`} className="underline decoration-gold underline-offset-4 hover:text-gold-dark">{t.consentLink}</Link>
          </span>
        </label>
        <Err k="consent" />
      </div>
      {errors.form && <p role="alert" className="text-[13px] text-red-800 sm:col-span-2">{errors.form}</p>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit"
          className="inline-flex items-center justify-center gap-2.5 bg-ink px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream transition-colors hover:bg-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
          <WhatsAppIcon className="h-4 w-4" /> {t.submit}
        </button>
        <p className="text-[12px] text-mink-dark">{t.notConfirmed}</p>
      </div>
    </form>
  );
}
