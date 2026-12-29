import type {
  FaqItem,
  JobTypeOption,
  MaterialTierOption,
  Portfolio,
  ServiceCategory,
  ServiceItem,
  Testimonial,
} from "@/lib/types";

export const SITE_INFO = {
  brand: "BangunDanRenov",
  domain: "www.bangundanrenov.com",
  tagline: "Jasa Renovasi & Bangun Rumah Terpercaya di Yogyakarta",
  phoneDisplay: "+62 812-1937-3372",
  hours: "Senin – Sabtu, 09.00 – 17.00 WIB",
  serviceArea: "Kota Yogyakarta & Sekitarnya",
  locate: "Tamanan Wetan, RT.04, Tamanan, Kec. Banguntapan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55191",
};

export const TRUST_METRICS = [
  { value: 150, suffix: "+", label: "Proyek Selesai" },
  { value: 100, suffix: "%", label: "RAB Transparan" },
  { value: 0, prefix: "Gratis", suffix: "", label: "Survei Lokasi" },
];

export const JOB_TYPE_OPTIONS: JobTypeOption[] = [
  {
    id: "renovasi-ringan",
    label: "Renovasi Ringan",
    shortDesc: "Cat ulang, plafon, perbaikan atap, keramik",
    minPerSqm: 1_500_000,
    maxPerSqm: 2_500_000,
  },
  {
    id: "renovasi-total",
    label: "Renovasi Total",
    shortDesc: "Ubah layout, bongkar total, instalasi baru",
    minPerSqm: 3_000_000,
    maxPerSqm: 4_500_000,
  },
  {
    id: "bangun-baru",
    label: "Bangun Baru",
    shortDesc: "Konstruksi rumah/ruko dari nol sampai serah terima",
    minPerSqm: 4_000_000,
    maxPerSqm: 6_500_000,
  },
  {
    id: "interior-kitchen",
    label: "Interior & Kitchen Set",
    shortDesc: "Kitchen set custom, backdrop TV, partisi, lemari",
    minPerSqm: 2_500_000,
    maxPerSqm: 4_500_000,
  },
];

export const MATERIAL_TIER_OPTIONS: MaterialTierOption[] = [
  {
    id: "standar",
    label: "Standar",
    subtitle: "Hemat & Fungsional",
    multiplier: 0.85,
    highlights: "Keramik standar SNI, cat ekonomis tahan cuaca, rangka baja ringan SNI",
  },
  {
    id: "menengah",
    label: "Menengah",
    subtitle: "Paling Populer",
    multiplier: 1.0,
    highlights: "Granit 60×60, cat washable premium, sanitary setara Toto/American Standard",
  },
  {
    id: "premium",
    label: "Premium",
    subtitle: "Mewah & Tahan Lama",
    multiplier: 1.3,
    highlights: "Granit slab/marmer, finishing HPL Taco/Duco, kusen aluminium powder coating",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Semua",
  "Atap & Plafon",
  "Dapur & Kamar Mandi",
  "Struktur & Bangun Baru",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "renovasi-dapur",
    title: "Renovasi Dapur & Kitchen Set",
    category: "Dapur & Kamar Mandi",
    description:
      "Sulap dapur sempit menjadi ruang masak ergonomis dengan kabinet custom, top table granit, dan pencahayaan hangat.",
    priceHint: "Mulai Rp 2,5 jt/m²",
    durationHint: "2 – 4 minggu",
    features: [
      "Desain layout 3D fungsional",
      "Instalasi pipa & exhaust rapi",
      "Finishing HPL / Duco tahan lembap",
    ],
    iconName: "chef-hat",
  },
  {
    id: "atap-plafon",
    title: "Perbaikan Atap & Plafon",
    category: "Atap & Plafon",
    description:
      "Solusi tuntas atap bocor, ganti rangka baja ringan SNI, hingga pemasangan plafon gypsum atau PVC modern.",
    priceHint: "Mulai Rp 1,5 jt/m²",
    durationHint: "1 – 2 minggu",
    features: [
      "Baja ringan SNI anti karat",
      "Waterproofing area rawan bocor",
      "Finishing shadow line & drop ceiling",
    ],
    iconName: "home",
  },
  {
    id: "kamar-mandi",
    title: "Renovasi Kamar Mandi",
    category: "Dapur & Kamar Mandi",
    description:
      "Pembaruan total lantai anti-slip, waterproofing berlapis, partisi shower kaca tempered, dan instalasi water heater.",
    priceHint: "Mulai Rp 2,8 jt/m²",
    durationHint: "10 – 18 hari",
    features: [
      "Waterproofing uji rendam 24 jam",
      "Kemiringan lantai presisi anti genang",
      "Pemasangan sanitary rapi & bergaransi",
    ],
    iconName: "bath",
  },
  {
    id: "renovasi-total",
    title: "Renovasi Total & Bangun Baru",
    category: "Struktur & Bangun Baru",
    description:
      "Bangun rumah dari lahan kosong atau tambah lantai dengan perhitungan struktur aman dan pengawasan mandor harian.",
    priceHint: "Mulai Rp 3,0 jt/m²",
    durationHint: "2 – 6 bulan",
    features: [
      "Gambar kerja & RAB per item transparan",
      "Laporan progres mingguan via WhatsApp",
      "Pembayaran bertahap sesuai termin",
    ],
    iconName: "building",
  },
  {
    id: "pengecatan-finishing",
    title: "Pengecatan & Finishing",
    category: "Atap & Plafon",
    description:
      "Perbaikan dinding retak rambut, pengacian ulang halus, serta pengecatan interior & eksterior tahan cuaca tropis.",
    priceHint: "Mulai Rp 1,2 jt/m²",
    durationHint: "5 – 14 hari",
    features: [
      "Pelapis dasar alkali resisting primer",
      "Proteksi furnitur & lantai area kerja",
      "Pilihan cat washable & anti jamur",
    ],
    iconName: "paintbrush",
  },
  {
    id: "kanopi-fasad",
    title: "Pemasangan Kanopi & Fasad",
    category: "Struktur & Bangun Baru",
    description:
      "Tingkatkan tampilan depan rumah dengan kanopi alderon/tempered glass, kisi-kisi kayu WPC, dan batu alam estetik.",
    priceHint: "Mulai Rp 1,8 jt/m²",
    durationHint: "1 – 3 minggu",
    features: [
      "Struktur besi hollow galvanis kokoh",
      "Kombinasi fasad modern minimalis",
      "Finishing cat anti karat 2 lapis",
    ],
    iconName: "layers",
  },
];

export const fallbackPortfolios: Portfolio[] = [
  {
    id: "port-1",
    title: "Renovasi Total Dapur & Kitchen Set Modern",
    category: "Dapur & Kamar Mandi",
    location: "Bantul, Yogyakarta",
    duration: "24 Hari",
    area_sqm: 18,
    description:
      "Perombakan dapur lama yang gelap dan sempit menjadi dapur terang bergaya modern minimalis dengan island meja makan, kabinet HPL tahan lembap, dan top table kuarsa.",
    before_image_url: "/images/kitchen-before.jpg",
    after_image_url: "/images/kitchen-after.jpg",
  },
  {
    id: "port-2",
    title: "Transformasi Kamar Mandi Utama Minimalis",
    category: "Dapur & Kamar Mandi",
    location: "Sleman, Yogyakarta",
    duration: "14 Hari",
    area_sqm: 9,
    description:
      "Penggantian keramik kusam & kebocoran pipa lama dengan waterproofing dua lapis, granit motif travertine, partisi kaca tempered, dan pencahayaan indirect hangat.",
    before_image_url: "/images/bathroom-before.jpg",
    after_image_url: "/images/bathroom-after.jpg",
  },
  {
    id: "port-3",
    title: "Renovasi Fasad & Carport Tropis Minimalis",
    category: "Struktur & Bangun Baru",
    location: "Sleman, Yogyakarta",
    duration: "38 Hari",
    area_sqm: 45,
    description:
      "Pembaruan total tampak depan rumah 2 lantai dengan kanopi minimalis, aksen kisi-kisi kayu WPC, dinding cat tekstur tahan cuaca, dan pencahayaan eksterior warm white.",
    before_image_url: "/images/facade-before.jpg",
    after_image_url: "/images/facade-after.jpg",
  },
];

export const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Konsultasi via WhatsApp",
    description:
      "Ceritakan kebutuhan, luas area, dan perkiraan anggaran Anda. Tim kami siap merespons cepat di jam operasional.",
  },
  {
    number: "02",
    title: "Survei Lokasi Gratis",
    description:
      "Tim teknis datang langsung untuk mengukur area, mengecek kondisi struktur, serta mendiskusikan pilihan material.",
  },
  {
    number: "03",
    title: "Terima RAB Transparan",
    description:
      "Kami kirimkan Rencana Anggaran Biaya (RAB) rinci per item pekerjaan beserta estimasi jadwal dan kontrak jelas.",
  },
  {
    number: "04",
    title: "Pengerjaan & Serah Terima Bergaransi",
    description:
      "Tim berpengalaman mengerjakan proyek sesuai jadwal dengan laporan progres rutin, diakhiri garansi pemeliharaan hingga 6 bulan.",
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: "testi-1",
    client_name: "Bapak Hendra Wijaya",
    project_type: "Renovasi Dapur & Kitchen Set • Bantul",
    quote:
      "Awalnya takut biaya membengkak seperti pengalaman sebelumnya. Di BangunDanRenov semua item ditulis detail di RAB, progres dikirim foto tiap minggu, dan hasilnya sesuai gambar tepat waktu.",
    rating: 5,
    image_url: "/images/kitchen-after.jpg",
  },
  {
    id: "testi-2",
    client_name: "Ibu Ratna Sari",
    project_type: "Renovasi Kamar Mandi • Yogyakarta",
    quote:
      "Kamar mandi lantai 2 dulu sering rembes ke plafon bawah. Setelah dibongkar dan di-waterproofing ulang oleh tim BangunDanRenov, sampai sekarang kering sempurna dan tampilannya seperti hotel.",
    rating: 5,
    image_url: "/images/bathroom-after.jpg",
  },
  {
    id: "testi-3",
    client_name: "Bapak Dimas Prasetyo",
    project_type: "Renovasi Fasad & Kanopi • Sleman",
    quote:
      "Tukangnya rapi, sopan, dan mandornya komunikatif sekali saat ada penyesuaian warna kisi-kisi kayu. Rumah jadi terlihat jauh lebih modern dan nyaman untuk keluarga.",
    rating: 5,
    image_url: "/images/facade-after.jpg",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah survei lokasi dan pembuatan RAB benar-benar gratis?",
    answer:
      "Ya, survei lokasi dan konsultasi awal untuk area layanan kami 100% gratis tanpa ikatan apa pun. Setelah pengukuran selesai, kami susunkan penawaran RAB terperinci agar Anda bisa mempertimbangkan dengan tenang.",
  },
  {
    question: "Bagaimana sistem pembayaran proyek di BangunDanRenov?",
    answer:
      "Pembayaran dilakukan secara bertahap (termin) yang tertuang resmi di kontrak kerja sesuai progres di lapangan—umumnya DP persiapan kerja, termin progres 50%, termin progres 85%, dan pelunasan setelah serah terima kunci.",
  },
  {
    question: "Apakah bisa sistem jasa saja atau harus borongan berikut material?",
    answer:
      "Kami fleksibel. Anda bisa memilih paket borongan penuh (terima beres lengkap dengan material sesuai spesifikasi di RAB) agar tidak repot belanja, maupun sistem jasa tenaga saja jika material ingin disediakan sendiri.",
  },
  {
    question: "Wilayah mana saja yang dilayani oleh BangunDanRenov?",
    answer:
      "Kami melayani seluruh wilayah Daerah Istimewa Yogyakarta (Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul) serta area penyangga seperti Klaten dan Magelang.",
  },
  {
    question: "Apakah biaya bisa membengkak di tengah jalan?",
    answer:
      "Selama tidak ada permintaan perubahan desain atau tambah pekerjaan (kerja tambah/kurang) dari pemilik rumah, biaya akan tetap mengacu pada nilai kontrak awal. Setiap perubahan wajib disetujui secara tertulis sebelum dikerjakan.",
  },
   {
    question: "Apakah survei lokasi di area Yogyakarta benar-benar gratis?",
    answer:
      "Ya, survei lokasi dan pembuatan estimasi awal (RAB) untuk wilayah DIY 100% gratis tanpa kewajiban harus langsung deal.",
  },
];
