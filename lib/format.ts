const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  // Replace non-breaking space from Intl with normal space for clean WhatsApp & UI formatting
  return rupiahFormatter.format(amount).replace(/\u00a0/g, " ");
}

export function roundToNearestHundredThousand(amount: number): number {
  return Math.round(amount / 100_000) * 100_000;
}

export function calculateEstimate(params: {
  minPerSqm: number;
  maxPerSqm: number;
  areaSqm: number;
  multiplier: number;
}): { min: number; max: number; midpoint: number } {
  const avgPerSqm = ((params.minPerSqm + params.maxPerSqm) / 2) * params.multiplier;
  const midpoint = roundToNearestHundredThousand(avgPerSqm * params.areaSqm);
  const min = roundToNearestHundredThousand(midpoint * 0.9);
  const max = roundToNearestHundredThousand(midpoint * 1.1);
  return { min, max, midpoint };
}
