# Product Requirements Document (PRD): Website Landing Page BangunDanRenov

## 1. Ringkasan Proyek
| Atribut | Detail |
| :--- | :--- |
| **Nama Produk** | Website Landing Page BangunDanRenov |
| **Target Domain** | `www.bangundanrenov.com` *(status: belum dibeli, disarankan segera diamankan beserta sertifikat SSL/HTTPS)* |
| **Tipe Website** | Single-Page Application (Landing Page) Interaktif |
| **Tujuan Utama** | Membangun kepercayaan calon klien dan mengonversi pengunjung menjadi prospek (*leads*) melalui tombol WhatsApp. |
| **Target Audiens** | Pemilik rumah, pemilik ruko/kantor, dan investor properti (usia 28–55 tahun) yang mencari jasa renovasi transparan dan cepat dihubungi. |

---

## 2. Struktur & Fitur Utama (Functional Requirements)
Agar terasa **dinamis dan interaktif** namun tetap **ringan**, fitur interaktif difokuskan pada elemen yang langsung membantu calon klien mengambil keputusan tanpa animasi berat yang memperlambat *loading*.

### A. Navigasi & Hero Section (Above the Fold)
* **Sticky Header Minimalis:** Logo, maksimal 4 tautan navigasi (*Layanan, Portofolio, Simulasi Biaya, FAQ*), dan 1 tombol CTA kontras (**"Konsultasi Gratis"** $\rightarrow$ WhatsApp).
* **Hero Banner:** Headline kuat (*value proposition*), sub-headline singkat, dan 2 tombol aksi: CTA utama ke WhatsApp dan CTA sekunder (*scroll* ke Simulasi Biaya).
* **Trust Bar:** Deretan angka ringkas (misal: *150+ Proyek Selesai, Garansi Pekerjaan, Survei Gratis*) dengan animasi *counter* ringan saat halaman dibuka.

### B. Fitur Interaktif 1: Kalkulator Estimasi Biaya Renovasi (Mini-App)
Elemen dinamis utama untuk menahan pengunjung lebih lama dan menyaring prospek berkualitas.
* **Input Pengguna:**
  1. Jenis pekerjaan (*Renovasi Ringan, Renovasi Total, Bangun Baru, Interior/Kitchen Set*).
  2. Luas area (menggunakan *slider* interaktif dalam satuan $m^2$).
  3. Kualitas material (*Standar, Menengah, Premium*).
* **Output Real-Time:** Menampilkan kisaran estimasi biaya (contoh: *Rp 45.000.000 – Rp 55.000.000*) secara instan tanpa *reload* halaman.
* **Integrasi WhatsApp:** Tombol **"Tanya Detail Estimasi Ini"** yang otomatis membawa data input pengguna ke dalam pesan WhatsApp.

### C. Katalog Layanan (Interactive Tabs / Cards)
* Menggunakan sistem **Tab atau Filter Kategori** (*Atap & Plafon, Kamar Mandi, Dapur, Pengecatan, Struktur*) agar halaman tidak terlalu panjang.
* Setiap kartu layanan memiliki tombol langsung **"Pesan Layanan Ini"** yang mengarah ke WhatsApp dengan teks pesan spesifik sesuai layanan yang diklik.

### D. Fitur Interaktif 2: Galeri Portofolio (Before–After Slider)
* Menampilkan perbandingan foto kondisi sebelum dan sesudah renovasi menggunakan **Before–After Image Slider** yang bisa digeser dengan jari (*touch-friendly*) atau kursor.
* Dilengkapi filter kategori proyek dan informasi singkat (*Lokasi, Durasi Pengerjaan, Luas*).

### E. Alur Kerja (How It Works) & Testimoni
* **4 Langkah Mudah:** Visualisasi langkah yang jelas (*Hubungi WA* $\rightarrow$ *Survei Lokasi* $\rightarrow$ *Penawaran & RAB* $\rightarrow$ *Pengerjaan & Garansi*).
* **Testimoni Klien:** *Carousel* ringan berisi ulasan klien beserta foto hasil proyek (bukan sekadar teks agar lebih kredibel).

### F. FAQ (Accordion) & Floating WhatsApp
* **FAQ Accordion:** Daftar pertanyaan umum (*Apakah survei berbayar? Bagaimana sistem pembayaran? Apakah ada garansi?*) yang bisa dibuka-tutup untuk menghemat ruang layar.
* **Floating WhatsApp Button:** Ikon WhatsApp melayang di sudut kanan bawah layar dengan *tooltip* singkat (misal: *"Butuh estimasi cepat? Chat kami"*) yang selalu mudah dijangkau.

---

## 3. Alur Konversi WhatsApp (Dynamic Pre-filled Message)
Setiap tombol WhatsApp di website **tidak boleh** hanya membuka ruang obrolan kosong. Gunakan format URL `https://wa.me/628xxxxxxxxxx?text=...` dengan pesan otomatis sesuai konteks tombol yang ditekan:

* **Dari Hero / Floating Button:**
  > *"Halo BangunDanRenov, saya ingin konsultasi mengenai rencana renovasi bangunan saya."*
* **Dari Kartu Layanan (Contoh: Renovasi Dapur):**
  > *"Halo BangunDanRenov, saya tertarik dengan layanan Renovasi Dapur. Boleh info estimasi dan jadwal surveinya?"*
* **Dari Kalkulator Estimasi:**
  > *"Halo BangunDanRenov, saya baru mencoba kalkulator di website untuk [Jenis Pekerjaan] seluas [X] m2 dengan material [Kualitas]. Estimasi muncul [Rp X - Rp Y]. Bisa bantu buatkan RAB detailnya?"*

---

## 4. Persyaratan Non-Fungsional & Performa (NFR)
Untuk memastikan website ringan, cepat, dan nyaman digunakan di jaringan seluler Indonesia:

| Kategori | Standar & Target |
| :--- | :--- |
| **Kecepatan (Performance)** | Skor Google PageSpeed Insights / Lighthouse **minimal 90+** di perangkat *Mobile* dan *Desktop*. Waktu muat awal (*First Contentful Paint*) kurang dari 1,5 detik. |
| **Optimasi Aset** | Semua gambar wajib menggunakan format **WebP** atau **AVIF** dengan ukuran maksimal 150 KB per foto, serta menerapkan *Lazy Loading* untuk gambar di bawah layar pertama. |
| **Desain Responsif** | **Mobile-First Design** (mayoritas trafik lokal dan pengguna WhatsApp berasal dari *smartphone*). Ukuran tombol minimal $44 \times 44\text{ px}$ agar mudah ditekan. |
| **Animasi** | Menggunakan transisi CSS ringan (*fade-in*, *hover scale*). Hindari *library* animasi 3D atau video *background* beresolusi tinggi yang memakan kuota dan RAM. |
| **SEO Dasar** | Struktur heading semantik (`H1`–`H3`), *Meta Title* & *Description* teroptimasi kata kunci jasa renovasi, *Open Graph* (agar tampilan rapi saat tautan dibagikan ke WhatsApp), dan *Schema Markup* LocalBusiness. |
| **Keamanan** | Wajib menggunakan protokol **HTTPS** (SSL aktif). |

---

## 5. Rekomendasi Arsitektur & Tech Stack
Karena website hanya berupa *landing page* tanpa *database* transaksi, pendekatan **Static Site Generation (SSG)** adalah pilihan terbaik untuk kecepatan maksimal dan biaya server yang sangat rendah:

* **Framework Frontend:** **Astro** atau **Next.js (Static Export)** — menghasilkan HTML/CSS statis yang sangat ringan, dengan JavaScript hanya dimuat pada komponen interaktif (Kalkulator & *Before-After Slider*).
* **Styling:** **Tailwind CSS** — ukuran file CSS akhir sangat kecil dan mudah dikustomisasi.
* **Hosting:** **Cloudflare Pages** atau **Vercel** (tersedia paket gratis dengan CDN global yang sangat cepat di Indonesia).
* **Analitik & Tracking:** **Google Analytics 4 (GA4)** + **Google Tag Manager** untuk melacak berapa kali tombol WhatsApp diklik (*event tracking*).

---

## 6. Metrik Keberhasilan (KPI)
1. **WhatsApp Click-Through Rate (CTR):** Minimal 5%–10% dari total pengunjung mengklik salah satu tombol WhatsApp.
2. **Interaksi Kalkulator:** Persentase pengunjung yang menggunakan fitur simulasi biaya.
3. **Bounce Rate:** Di bawah 50% (menandakan halaman cepat terbuka dan kontennya relevan).