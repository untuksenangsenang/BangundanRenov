"use client";

import { useEffect, useRef, useState } from "react";

interface TrustMetric {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

interface TrustCounterProps {
  metrics: TrustMetric[];
}

export function TrustCounter({ metrics }: TrustCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    metrics.map((m) => m.value)
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(metrics.map((m) => Math.round(m.value * eased)));
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        setCounts(metrics.map(() => 0));
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, metrics]);

  return (
    <div
      ref={containerRef}
      className="mx-auto grid max-w-3xl grid-cols-1 gap-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-900/5 sm:grid-cols-3 sm:p-6"
    >
      {metrics.map((metric, idx) => (
        <div
          key={metric.label}
          className={`flex flex-col items-center justify-center text-center ${
            idx > 0 ? "sm:border-l sm:border-slate-200" : ""
          }`}
        >
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
            {metric.prefix ? (
              <span className="text-amber-600">{metric.prefix}</span>
            ) : (
              <>
                {counts[idx]}
                <span className="text-amber-600">{metric.suffix}</span>
              </>
            )}
          </span>
          <span className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
            {metric.label}
          </span>
        </div>
      ))}
    </div>
  );
}
