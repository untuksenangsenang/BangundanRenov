import { Clock, Globe, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/fallback";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const waUrl = generateWhatsAppUrl(WA_MESSAGES.general);

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Brand */}
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-white"
              aria-label="Kembali ke atas"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-amber-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M3 10.5L12 3l9 7.5" />
                  <path d="M5.5 9.5V20h13V9.5" stroke="#ffffff" />
                  <path d="M10 20v-5h4v5" />
                </svg>
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Bangun<span className="text-amber-400">Dan</span>Renov
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Partner renovasi dan bangun rumah terpercaya dengan sistem RAB
              transparan, pengawasan lapangan disiplin, dan garansi pemeliharaan
              hingga 6 bulan.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_INFO.domain}
            </p>
          </div>

          {/* Column 2: Jam Operasional & Area Layanan */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Operasional &amp; Area Layanan
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{SITE_INFO.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{SITE_INFO.serviceArea}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold">
              <a href="#layanan" className="text-slate-300 hover:text-amber-400">
                Layanan
              </a>
              <a href="#portofolio" className="text-slate-300 hover:text-amber-400">
                Portofolio
              </a>
              <a
                href="#simulasi-biaya"
                className="text-slate-300 hover:text-amber-400"
              >
                Simulasi Biaya
              </a>
              <a href="#faq" className="text-slate-300 hover:text-amber-400">
                FAQ
              </a>
            </div>
          </div>

          {/* Column 3: Kontak & Sosmed */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Kontak &amp; Media Sosial
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-slate-300 transition-colors hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-slate-300 transition-colors hover:text-emerald-400"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>{SITE_INFO.locate}</span>
                </a>
              </li>
             
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; {currentYear} {SITE_INFO.brand}. Seluruh hak cipta
            dilindungi.
          </p>
          <p className="mt-2 sm:mt-0">
            RAB transparan • Survei gratis • Garansi hingga 6 bulan
          </p>
        </div>
      </div>
    </footer>
  );
}
