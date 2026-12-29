import { MessageCircle } from "lucide-react";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const waUrl = generateWhatsAppUrl(WA_MESSAGES.general);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-lg transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        Butuh estimasi cepat? Chat kami
      </a>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp BangunDanRenov"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-950/25 transition-all hover:scale-105 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-500 opacity-30 motion-safe:animate-ping"
        />
        <MessageCircle className="relative h-7 w-7 fill-white/15" aria-hidden="true" />
      </a>
    </div>
  );
}
