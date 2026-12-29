import type { DocumentationItem } from "@/lib/types";

/**
 * Daftar dokumentasi foto & video lapangan dari folder `public/images/doc/`.
 * Urutan disusun secara kronologis mengikuti progres pekerjaan di lapangan.
 *
 * Tips:
 * - Untuk menambah file baru, simpan ke `public/images/doc/` lalu tambahkan objek di array ini.
 * - Untuk video, Anda dapat menambahkan properti `poster: "/images/doc/nama-poster.jpg"`
 *   agar kartu menampilkan gambar sampul tanpa mengunduh file `.mp4` saat halaman dibuka.
 */
export const DOCUMENTATION_ITEMS: DocumentationItem[] = [
  {
    id: "doc-1",
    type: "image",
    src: "/images/doc/1.jpeg",
    title: "Gambar Kerja & Desain Tampak Depan",
    location: "Yogyakarta",
    category: "Perencanaan",
  },
  {
    id: "doc-2",
    type: "video",
    src: "/images/doc/3.mp4",
    title: "Pemasangan Bekisting & Pembesian Kolom",
    location: "Yogyakarta",
    category: "Struktur",
    duration: "0:07",
  },
  {
    id: "doc-3",
    type: "video",
    src: "/images/doc/5.mp4",
    title: "Perakitan Besi & Bekisting Dak Lantai 2",
    location: "Yogyakarta",
    category: "Struktur",
    duration: "0:10",
  },
  {
    id: "doc-4",
    type: "video",
    src: "/images/doc/6.mp4",
    title: "Pengecoran Dak Beton Ready Mix",
    location: "Yogyakarta",
    category: "Struktur",
    duration: "0:05",
  },
  {
    id: "doc-5",
    type: "video",
    src: "/images/doc/8.mp4",
    title: "Pemasangan Dinding Bata & Kolom Lantai 2",
    location: "Yogyakarta",
    category: "Struktur",
    duration: "0:10",
  },
  {
    id: "doc-6",
    type: "video",
    src: "/images/doc/7.mp4",
    title: "Pemasangan Genteng Atap Bitumen",
    location: "Yogyakarta",
    category: "Atap & Plafon",
    duration: "0:04",
  },
  {
    id: "doc-7",
    type: "image",
    src: "/images/doc/2.jpeg",
    title: "Tahap Plester, Acian & Profil Fasad",
    location: "Yogyakarta",
    category: "Finishing Fasad",
  },
  {
    id: "doc-8",
    type: "image",
    src: "/images/doc/4.jpeg",
    title: "Fasad & Pagar Besi Tempa Siap Finishing Akhir",
    location: "Yogyakarta",
    category: "Finishing Fasad",
  },
];
