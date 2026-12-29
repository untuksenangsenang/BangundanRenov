import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_INFO } from "@/data/fallback";
import { WA_NUMBER } from "@/lib/whatsapp";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.bangundanrenov.com";

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BangunDanRenov | Jasa Renovasi & Bangun Rumah Terpercaya",
    template: "%s | BangunDanRenov",
  },
  description:
    "Jasa renovasi rumah, dapur, kamar mandi, atap, hingga bangun rumah baru dengan RAB transparan, jadwal pasti, survei gratis, dan garansi pemeliharaan hingga 6 bulan.",
  keywords: [
    "jasa renovasi rumah",
    "jasa bangun rumah",
    "renovasi dapur",
    "renovasi kamar mandi",
    "kontraktor rumah terpercaya",
    "estimasi biaya renovasi",
    "RAB renovasi rumah",
    "BangunDanRenov",
  ],
  authors: [{ name: SITE_INFO.brand, url: siteUrl }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: SITE_INFO.brand,
    title: "BangunDanRenov | Wujudkan Rumah Impian Tanpa Pusing Biaya Membengkak",
    description:
      "Hitung estimasi biaya renovasi dalam 10 detik. Gratis survei lokasi, RAB transparan per item, dikerjakan tim profesional & bergaransi hingga 6 bulan.",
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1200,
        height: 900,
        alt: "Hasil renovasi rumah modern minimalis oleh BangunDanRenov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BangunDanRenov | Jasa Renovasi & Bangun Rumah Terpercaya",
    description:
      "RAB transparan, gratis survei lokasi, dan garansi pekerjaan hingga 6 bulan. Konsultasi gratis via WhatsApp.",
    images: ["/images/hero-home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: SITE_INFO.brand,
    url: siteUrl,
    telephone: `+${WA_NUMBER}`,
    address: SITE_INFO.locate,
    description:
      "Jasa renovasi rumah, perbaikan atap, dapur & kamar mandi, interior, serta bangun baru dengan RAB transparan dan bergaransi.",
    areaServed: [SITE_INFO.serviceArea],
    openingHours: "Mo-Sa 09:00-17:00",
    priceRange: "Rp",
  };

  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
