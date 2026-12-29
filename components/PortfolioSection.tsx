"use client";

import { useMemo, useState } from "react";
import { Clock, MapPin, Maximize2, MessageCircle } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import type { Portfolio } from "@/lib/types";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

interface PortfolioSectionProps {
  portfolios: Portfolio[];
}

export function PortfolioSection({ portfolios }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolios.map((p) => p.category)));
    return ["Semua", ...unique];
  }, [portfolios]);

  const filtered =
    activeCategory === "Semua"
      ? portfolios
      : portfolios.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portofolio"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="heading-portofolio"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Portofolio Before – After
            </span>
            <h2
              id="heading-portofolio"
              className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              Bukti Nyata, Bukan Sekadar Janji
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Geser garis pada setiap foto untuk melihat langsung perbedaan
              kondisi sebelum dan sesudah dikerjakan tim BangunDanRenov.
            </p>
          </div>

          {categories.length > 2 && (
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter kategori portofolio"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-bold transition-colors ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-amber-500"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const waUrl = generateWhatsAppUrl(
              `Halo BangunDanRenov, saya suka hasil proyek "${project.title}" (${project.location}). Bisa diskusikan renovasi serupa untuk rumah saya?`
            );

            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 shadow-sm transition-shadow hover:shadow-lg"
              >
                <BeforeAfterSlider
                  beforeImageUrl={project.before_image_url}
                  afterImageUrl={project.after_image_url}
                  title={project.title}
                />

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800">
                      {project.category}
                    </span>

                    <h3 className="mt-3 text-lg font-extrabold leading-snug text-slate-900">
                      {project.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200">
                        <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200">
                        <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                        {project.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200">
                        <Maximize2 className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                        {project.area_sqm} m²
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-700/30 bg-white px-4 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-700 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Konsultasi Konsep Serupa
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
