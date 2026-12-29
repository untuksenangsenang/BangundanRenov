"use client";

import { useState } from "react";
import {
  Bath,
  Building2,
  CheckCircle2,
  ChefHat,
  Clock,
  Home,
  Layers,
  MessageCircle,
  Paintbrush,
} from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/fallback";
import type { ServiceCategory, ServiceItem } from "@/lib/types";
import { generateWhatsAppUrl, WA_MESSAGES } from "@/lib/whatsapp";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const className = "h-6 w-6";
  switch (name) {
    case "chef-hat":
      return <ChefHat className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "bath":
      return <Bath className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "paintbrush":
      return <Paintbrush className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
  }
}

export function ServicesCatalog() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("Semua");

  const filteredServices =
    activeCategory === "Semua"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="layanan"
      className="border-y border-slate-200/70 bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="heading-layanan"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Katalog Layanan
            </span>
            <h2
              id="heading-layanan"
              className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              Solusi Lengkap Renovasi &amp; Bangun Rumah
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Pilih kategori pekerjaan sesuai kebutuhan rumah Anda. Setiap
              layanan dikerjakan tukang spesialis dengan pengawasan mandor.
            </p>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori layanan"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:px-5 ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-300 bg-white text-slate-700 hover:border-amber-500 hover:text-slate-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const waUrl = generateWhatsAppUrl(
              WA_MESSAGES.service(service.title)
            );
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-amber-400 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <ServiceIcon name={service.iconName} />
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-slate-100 py-3 text-xs font-bold">
                    <span className="text-amber-700">{service.priceHint}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.durationHint}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Pesan Layanan Ini
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
