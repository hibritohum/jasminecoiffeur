import Link from "next/link";
import { telHref } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * Masaüstü: sağ altta yuvarlak WhatsApp düğmesi.
 * Telefon ve tablet (md altı): ekranın altında sabit Ara · WhatsApp · Randevu çubuğu.
 */
export default function FloatingWhatsApp({ label, message, callLabel, bookLabel, bookHref }: {
  label: string; message: string; callLabel: string; bookLabel: string; bookHref: string;
}) {
  return (
    <>
      <a href={waLink(message)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
        className="group fixed bottom-5 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-[0_10px_30px_rgba(0,0,0,.25)] ring-4 ring-white/70 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:flex">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <nav aria-label={label}
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-gold/30 bg-ink text-cream shadow-[0_-8px_24px_rgba(0,0,0,.18)] md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <a href={telHref()} className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
          <PhoneIcon className="h-5 w-5 text-gold-light" />{callLabel}
        </a>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-[#1F7A4D] py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
          <WhatsAppIcon className="h-5 w-5" />WhatsApp
        </a>
        <Link href={bookHref} className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
          <CalendarIcon className="h-5 w-5 text-gold-light" />{bookLabel}
        </Link>
      </nav>
    </>
  );
}
