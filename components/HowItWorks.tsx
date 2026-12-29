import {
  ClipboardCheck,
  FileSpreadsheet,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/fallback";

const STEP_ICONS = [
  MessageCircle,
  ClipboardCheck,
  FileSpreadsheet,
  ShieldCheck,
];

export function HowItWorks() {
  return (
    <section
      id="alur-kerja"
      className="bg-slate-900 py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="heading-alur"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Alur Kerja Jelas
          </span>
          <h2
            id="heading-alur"
            className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            4 Langkah Mudah Menuju Rumah Nyaman
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Proses terstruktur dari obrolan pertama hingga serah terima kunci
            dengan garansi tertulis.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] || ShieldCheck;
            return (
              <li
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-colors hover:border-amber-400/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-slate-950 shadow-md shadow-amber-950/30">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-black tracking-tight text-white/15 tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
