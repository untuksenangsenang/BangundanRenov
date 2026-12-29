"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import { DOCUMENTATION_ITEMS } from "@/data/documentation";
import type { DocumentationItem } from "@/lib/types";

type DocFilter = "Semua" | "Foto" | "Video";

const FILTERS: DocFilter[] = ["Semua", "Foto", "Video"];

export function DocumentationSection() {
  const [activeFilter, setActiveFilter] = useState<DocFilter>("Semua");
  const [activeId, setActiveId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const counts = useMemo(
    () => ({
      Semua: DOCUMENTATION_ITEMS.length,
      Foto: DOCUMENTATION_ITEMS.filter((item) => item.type === "image").length,
      Video: DOCUMENTATION_ITEMS.filter((item) => item.type === "video").length,
    }),
    []
  );

  const filteredItems = useMemo(() => {
    if (activeFilter === "Foto") {
      return DOCUMENTATION_ITEMS.filter((item) => item.type === "image");
    }
    if (activeFilter === "Video") {
      return DOCUMENTATION_ITEMS.filter((item) => item.type === "video");
    }
    return DOCUMENTATION_ITEMS;
  }, [activeFilter]);

  const activeIndex = useMemo(
    () =>
      activeId ? filteredItems.findIndex((item) => item.id === activeId) : -1,
    [activeId, filteredItems]
  );

  const activeItem: DocumentationItem | null =
    activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const stopActiveVideo = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  }, []);

  const closeModal = useCallback(() => {
    stopActiveVideo();
    setActiveId(null);
  }, [stopActiveVideo]);

  const showPrev = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    stopActiveVideo();
    const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveId(filteredItems[prevIdx].id);
  }, [activeIndex, filteredItems, stopActiveVideo]);

  const showNext = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    stopActiveVideo();
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setActiveId(filteredItems[nextIdx].id);
  }, [activeIndex, filteredItems, stopActiveVideo]);

  // Keyboard navigation & scroll lock when lightbox/modal is open
  useEffect(() => {
    if (!activeItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        showPrev();
      } else if (e.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      stopActiveVideo();
    };
  }, [activeItem, closeModal, showNext, showPrev, stopActiveVideo]);

  // Trigger playback explicitly when user opens a video item in modal
  useEffect(() => {
    if (activeItem?.type !== "video") return;
    const el = videoRef.current;
    if (!el) return;
    el.load();
    void el.play().catch(() => {
      // Abaikan jika browser memblokir autoplay; kontrol tetap tersedia
    });
  }, [activeItem]);

  return (
    <section
      id="dokumentasi"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="heading-dokumentasi"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-700">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Dokumentasi Lapangan
            </span>
            <h2
              id="heading-dokumentasi"
              className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              Intip Proses Pengerjaan Tim Kami di Lapangan
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Foto dan video asli dokumentasi pengerjaan proyek renovasi &amp;
              bangun rumah di area Yogyakarta.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter media dokumentasi"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    closeModal();
                    setActiveFilter(filter);
                  }}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:px-5 ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-amber-500 hover:text-slate-900"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/20 text-amber-300"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Media Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-label={
                item.type === "video"
                  ? `Putar video: ${item.title}`
                  : `Perbesar foto: ${item.title}`
              }
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                {item.type === "image" ? (
                  <>
                    <Image
                      src={item.src}
                      alt={`${item.title} - ${item.location}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-slate-950/0 transition-colors duration-200 group-hover:bg-slate-950/25"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs"
                    >
                      <Camera className="h-3 w-3 text-amber-400" />
                      Foto
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </>
                ) : (
                  <>
                    {item.poster ? (
                      <Image
                        src={item.poster}
                        alt={`Cuplikan video ${item.title}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950"
                      >
                        <div className="h-full w-full bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:20px_20px] opacity-35" />
                        <div className="absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-amber-500/15 blur-2xl" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-slate-950/25 transition-colors group-hover:bg-slate-950/15"
                    />

                    {/* Video badge */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-950 shadow-xs"
                    >
                      <Film className="h-3 w-3" />
                      Video
                    </span>

                    {/* Duration badge */}
                    {item.duration && (
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 rounded-lg bg-slate-950/80 px-2 py-1 text-[11px] font-bold text-white tabular-nums backdrop-blur-xs"
                      >
                        {item.duration}
                      </span>
                    )}

                    {/* Play Button */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/90 bg-amber-500 text-slate-950 shadow-xl transition-transform duration-200 group-hover:scale-110 group-hover:bg-amber-400">
                        <Play className="ml-0.5 h-7 w-7 fill-slate-950" />
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-xs"
                    >
                      Klik untuk putar video
                    </span>
                  </>
                )}
              </div>

              {/* Card Meta */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    {item.category}
                  </span>
                  <h3 className="mt-2.5 text-sm font-extrabold leading-snug text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox / Video Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-doc-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                    {activeItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    {activeItem.location}
                  </span>
                </div>
                <h3
                  id="modal-doc-title"
                  className="mt-1.5 text-base font-extrabold text-white sm:text-lg"
                >
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup tampilan dokumentasi"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Media Area */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-slate-950 p-2 sm:p-4">
              {activeItem.type === "image" ? (
                <div className="relative h-[62vh] w-full">
                  <Image
                    src={activeItem.src}
                    alt={`${activeItem.title} - ${activeItem.location}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <video
                  key={activeItem.id}
                  ref={videoRef}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  playsInline
                  preload="none"
                  className="max-h-[62vh] w-full rounded-xl bg-black outline-none"
                >
                  Browser Anda tidak mendukung pemutaran video HTML5.
                </video>
              )}

              {/* Prev / Next Navigation */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Dokumentasi sebelumnya"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white shadow-lg backdrop-blur-xs transition-colors hover:bg-amber-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Dokumentasi berikutnya"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white shadow-lg backdrop-blur-xs transition-colors hover:bg-amber-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Footer indicator */}
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-slate-400">
              <span>
                {activeIndex + 1} / {filteredItems.length} •{" "}
                {activeItem.type === "video" ? "Video Lapangan" : "Foto Lapangan"}
              </span>
              <span className="hidden sm:inline">
                Tekan <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">Esc</kbd> untuk menutup atau panah kiri/kanan untuk berpindah
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
