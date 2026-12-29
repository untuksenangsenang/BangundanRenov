import { ArrowUpRight, Calculator, MessageCircle } from "lucide-react";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function FinalCta() {
  const waUrl = generateWhatsAppUrl(WA_MESSAGES.survey);

  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-16 lg:px-20">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-600/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
              Gratis Survei &amp; Konsultasi RAB
            </span>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Siap Mengubah Rumah Anda Jadi Lebih Nyaman?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Diskusikan rencana renovasi Anda sekarang bersama tim teknis kami.
              Dapatkan estimasi biaya transparan dan jadwal survei tanpa biaya.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-7 text-base font-extrabold text-slate-950 shadow-lg transition-all hover:bg-amber-400 hover:-translate-y-0.5 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Jadwalkan Survei Gratis Sekarang
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#simulasi-biaya"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 text-base font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
              >
                <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                Buka Kalkulator
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
