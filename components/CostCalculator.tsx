"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  Info,
  MessageCircle,
  Ruler,
  Sparkles,
} from "lucide-react";
import { JOB_TYPE_OPTIONS, MATERIAL_TIER_OPTIONS } from "@/data/fallback";
import { calculateEstimate, formatRupiah } from "@/lib/format";
import { logCalculatorLead } from "@/lib/supabase-lead";
import type { JobTypeId, MaterialTierId } from "@/lib/types";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";

const AREA_PRESETS = [12, 24, 45, 90, 150];

export function CostCalculator() {
  const [selectedJobId, setSelectedJobId] =
    useState<JobTypeId>("renovasi-ringan");
  const [areaSqm, setAreaSqm] = useState<number>(24);
  const [selectedTierId, setSelectedTierId] =
    useState<MaterialTierId>("menengah");

  const selectedJob = useMemo(
    () =>
      JOB_TYPE_OPTIONS.find((item) => item.id === selectedJobId) ||
      JOB_TYPE_OPTIONS[0],
    [selectedJobId]
  );

  const selectedTier = useMemo(
    () =>
      MATERIAL_TIER_OPTIONS.find((item) => item.id === selectedTierId) ||
      MATERIAL_TIER_OPTIONS[1],
    [selectedTierId]
  );

  const estimate = useMemo(
    () =>
      calculateEstimate({
        minPerSqm: selectedJob.minPerSqm,
        maxPerSqm: selectedJob.maxPerSqm,
        areaSqm,
        multiplier: selectedTier.multiplier,
      }),
    [selectedJob, areaSqm, selectedTier]
  );

  const formattedMin = formatRupiah(estimate.min);
  const formattedMax = formatRupiah(estimate.max);
  const avgPerSqmDisplay = formatRupiah(
    Math.round(estimate.midpoint / Math.max(areaSqm, 1))
  );

  const waUrl = generateWhatsAppUrl(
    WA_MESSAGES.calculator({
      jobType: selectedJob.label,
      areaSqm,
      materialTier: selectedTier.label,
      formattedRange: `${formattedMin} - ${formattedMax}`,
    })
  );

  const sliderProgress = ((areaSqm - 5) / (300 - 5)) * 100;

  const handleLeadClick = () => {
    logCalculatorLead({
      job_type: selectedJob.label,
      area_sqm: areaSqm,
      material_tier: selectedTier.label,
      estimated_min: estimate.min,
      estimated_max: estimate.max,
    });
  };

  return (
    <section
      id="simulasi-biaya"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="heading-kalkulator"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Calculator className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            Simulasi Biaya Real-Time
          </div>
          <h2
            id="heading-kalkulator"
            className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            Berapa Biaya Renovasi Anda?{" "}
            <span className="text-amber-600">Hitung Sendiri dalam 10 Detik.</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Pilih jenis pekerjaan, geser luas area, dan tentukan kualitas
            material untuk mendapatkan kisaran anggaran awal yang realistis.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Controls Panel */}
          <div className="space-y-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8 lg:col-span-7">
            {/* Step 1: Job Type Pill Buttons */}
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  1
                </span>
                <label className="text-sm font-bold text-slate-900 sm:text-base">
                  Pilih Jenis Pekerjaan
                </label>
              </div>
              <div
                className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                role="radiogroup"
                aria-label="Jenis Pekerjaan"
              >
                {JOB_TYPE_OPTIONS.map((job) => {
                  const active = job.id === selectedJobId;
                  return (
                    <button
                      key={job.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedJobId(job.id)}
                      className={`flex min-h-[56px] flex-col items-start justify-center rounded-2xl border-2 px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white shadow-md"
                          : "border-slate-200 bg-white text-slate-800 hover:border-amber-400"
                      }`}
                    >
                      <span className="text-sm font-bold sm:text-[15px]">
                        {job.label}
                      </span>
                      <span
                        className={`mt-0.5 text-xs ${
                          active ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {job.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Area Range Slider */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    2
                  </span>
                  <label
                    htmlFor="area-range-slider"
                    className="text-sm font-bold text-slate-900 sm:text-base"
                  >
                    Tentukan Luas Area
                  </label>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3.5 py-1.5 text-lg font-extrabold text-amber-900 tabular-nums">
                  <Ruler className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  <span>{areaSqm} m²</span>
                </div>
              </div>

              <div className="mt-5 px-1">
                <input
                  id="area-range-slider"
                  type="range"
                  min={5}
                  max={300}
                  step={1}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  className="renov-slider"
                  style={{
                    background: `linear-gradient(to right, #d97706 0%, #d97706 ${sliderProgress}%, #cbd5e1 ${sliderProgress}%, #cbd5e1 100%)`,
                  }}
                />
                <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>5 m²</span>
                  <span>150 m²</span>
                  <span>300 m²</span>
                </div>
              </div>

              {/* Quick preset pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {AREA_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAreaSqm(preset)}
                    className={`inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-bold transition-colors sm:min-h-[44px] sm:px-3.5 ${
                      areaSqm === preset
                        ? "border-amber-600 bg-amber-50 text-amber-900"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {preset} m²
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Material Quality Radio Cards */}
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  3
                </span>
                <label className="text-sm font-bold text-slate-900 sm:text-base">
                  Kualitas Material
                </label>
              </div>
              <div
                className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                role="radiogroup"
                aria-label="Kualitas Material"
              >
                {MATERIAL_TIER_OPTIONS.map((tier) => {
                  const active = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`relative flex min-h-[112px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                        active
                          ? "border-amber-500 bg-amber-50/70 shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {tier.label}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? "border-amber-600 bg-amber-600 text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {active && (
                              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                            )}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-amber-700">
                          {tier.subtitle}
                        </p>
                      </div>
                      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600">
                        {tier.highlights}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Estimasi Biaya Sementara
              </div>

              <p className="mt-5 text-sm font-medium text-slate-300">
                Kisaran anggaran yang disarankan:
              </p>

              <div
                aria-live="polite"
                className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-2xl font-extrabold leading-tight tracking-tight text-white tabular-nums sm:text-[28px]">
                  {formattedMin}
                </p>
                <p className="my-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
                  sampai dengan
                </p>
                <p className="text-2xl font-extrabold leading-tight tracking-tight text-amber-400 tabular-nums sm:text-[28px]">
                  {formattedMax}
                </p>
              </div>

              {/* Summary Breakdown */}
              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Jenis Pekerjaan</dt>
                  <dd className="font-bold text-white text-right">
                    {selectedJob.label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Luas Area</dt>
                  <dd className="font-bold text-white tabular-nums">
                    {areaSqm} m²
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Kualitas Material</dt>
                  <dd className="font-bold text-white">{selectedTier.label}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Rata-rata per m²</dt>
                  <dd className="font-bold text-amber-300 tabular-nums">
                    ± {avgPerSqmDisplay} / m²
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLeadClick}
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-5 py-3.5 text-center text-sm font-extrabold text-white shadow-lg shadow-emerald-950/30 transition-all hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Tanya Detail &amp; Minta RAB via WhatsApp
              </a>

              <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <p>
                  Angka di atas adalah estimasi kasar (±10%) untuk membantu
                  perencanaan awal. Nilai RAB pasti dihitung setelah survei
                  lokasi gratis &amp; penyesuaian spesifikasi material.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
