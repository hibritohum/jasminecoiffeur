import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp({ label, message }: { label: string; message: string }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-[0_10px_30px_rgba(0,0,0,.25)] ring-4 ring-white/70 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
