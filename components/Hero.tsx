import Image from "next/image";
import {
  ArrowDown,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { TRUST_METRICS } from "@/data/fallback";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";
import { TrustCounter } from "@/components/TrustCounter";

export function Hero() {
  const waUrl = generateWhatsAppUrl(WA_MESSAGES.general);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      {/* Subtle architectural grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-bold tracking-wide text-amber-800 sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>Jasa Renovasi &amp; Bangun Rumah Terpercaya di Yogyakarta</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Wujudkan Rumah Impian di Jogja Tanpa Pusing{" "}
              <span className="text-amber-600">Biaya Membengkak</span> &amp;{" "}
              Tukang Kabur.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Melayani Kota Yogyakarta, Sleman, Bantul, hingga sekitarnya. Dari renovasi dapur, perbaikan atap, 
              hingga bangun rumah atau kos dari nol dikerjakan tim profesional dengan RAB transparan, jadwal pasti, dan bergaransi.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-6 text-base font-bold text-white shadow-md shadow-emerald-900/15 transition-all hover:bg-emerald-800 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Konsultasi Gratis via WhatsApp
              </a>

              <a
                href="#simulasi-biaya"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-6 text-base font-bold text-slate-900 transition-all hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Hitung Estimasi Biaya
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Micro reassurance */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Kontrak kerja tertulis
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Pembayaran per termin
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Respon cepat di WA
              </span>
            </div>
          </div>

          {/* Image column */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-2xl shadow-slate-900/10">
              <Image
                src="/images/hero-home.jpg"
                alt="Interior ruang tamu dan dapur modern minimalis hasil renovasi BangunDanRenov"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Bottom gradient vignette for floating card legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/60 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Hasil Nyata
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Renovasi Total Rumah Tropis Minimalis
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-amber-400">
                  Garansi 6 Bln
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="mt-10 lg:mt-14">
          <TrustCounter metrics={TRUST_METRICS} />
        </div>
      </div>
    </section>
  );
}
