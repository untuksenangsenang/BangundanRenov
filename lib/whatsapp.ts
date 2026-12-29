export const WA_NUMBER =
  (process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890").replace(/\D/g, "") ||
  "6281234567890";

export function generateWhatsAppUrl(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general:
    "Halo BangunDanRenov, saya ingin konsultasi mengenai rencana renovasi bangunan saya.",
  survey:
    "Halo BangunDanRenov, saya ingin menjadwalkan survei lokasi gratis untuk rencana renovasi rumah saya.",
  service: (serviceName: string) =>
    `Halo BangunDanRenov, saya tertarik dengan layanan ${serviceName}. Boleh info estimasi dan jadwal surveinya?`,
  calculator: (params: {
    jobType: string;
    areaSqm: number;
    materialTier: string;
    formattedRange: string;
  }) =>
    `Halo BangunDanRenov, saya baru mencoba kalkulator di website untuk ${params.jobType} seluas ${params.areaSqm} m2 dengan material ${params.materialTier}. Estimasi muncul ${params.formattedRange}. Bisa bantu buatkan RAB detailnya?`,
};
