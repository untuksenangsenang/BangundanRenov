"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImageUrl: string;
  afterImageUrl: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  title,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relativeX = clientX - rect.left;
    const clamped = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Geser perbandingan sebelum dan sesudah untuk proyek ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="group relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden bg-slate-200 touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
    >
      {/* After Image (Full Background) */}
      <Image
        src={afterImageUrl}
        alt={`Kondisi sesudah renovasi - ${title}`}
        fill
        loading="lazy"
        draggable={false}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="pointer-events-none object-cover"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImageUrl}
          alt={`Kondisi sebelum renovasi - ${title}`}
          fill
          loading="lazy"
          draggable={false}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <span
        className={`pointer-events-none absolute top-3 left-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs transition-opacity ${
          position < 14 ? "opacity-0" : "opacity-100"
        }`}
      >
        Sebelum
      </span>
      <span
        className={`pointer-events-none absolute top-3 right-3 rounded-lg bg-amber-600/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs transition-opacity ${
          position > 86 ? "opacity-0" : "opacity-100"
        }`}
      >
        Sesudah
      </span>

      {/* Divider Line & Draggable Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(15,23,42,0.6)]"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-slate-900/90 text-amber-400 shadow-lg transition-transform ${
            isDragging ? "scale-110 bg-amber-600 text-white" : "group-hover:scale-105"
          }`}
        >
          <ChevronsLeftRight className="h-5 w-5" />
        </div>
      </div>

      {/* Subtle bottom helper chip */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/70 px-3 py-1 text-[10px] font-semibold tracking-wide text-white/95 backdrop-blur-xs"
      >
        Geser untuk bandingkan
      </span>
    </div>
  );
}
