-- =====================================================================
-- BangunDanRenov - Supabase Schema & Row Level Security (RLS) Policies
-- =====================================================================
-- Jalankan script ini di Supabase Dashboard -> SQL Editor.
-- Catatan: Jika environment variable Supabase belum diisi di aplikasi,
-- website akan otomatis menggunakan data statis dari data/fallback.ts.

-- 1. Tabel portfolios (Galeri proyek Before-After)
create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  location text not null,
  duration text not null,
  area_sqm integer not null check (area_sqm > 0),
  description text not null,
  before_image_url text not null,
  after_image_url text not null,
  created_at timestamptz not null default now()
);

-- 2. Tabel testimonials (Ulasan klien)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  project_type text not null,
  quote text not null,
  rating smallint not null default 5 check (rating >= 1 and rating <= 5),
  image_url text not null,
  created_at timestamptz not null default now()
);

-- 3. Tabel calculator_leads (Log anonim klik WhatsApp dari Kalkulator)
create table if not exists public.calculator_leads (
  id uuid primary key default gen_random_uuid(),
  job_type text not null,
  area_sqm integer not null check (area_sqm > 0),
  material_tier text not null,
  estimated_min bigint not null check (estimated_min >= 0),
  estimated_max bigint not null check (estimated_max >= estimated_min),
  created_at timestamptz not null default now()
);

-- =====================================================================
-- Row Level Security (RLS)
-- =====================================================================
alter table public.portfolios enable row level security;
alter table public.testimonials enable row level security;
alter table public.calculator_leads enable row level security;

-- Public READ untuk portfolios
drop policy if exists "Public can read portfolios" on public.portfolios;
create policy "Public can read portfolios"
  on public.portfolios
  for select
  to anon, authenticated
  using (true);

-- Public READ untuk testimonials
drop policy if exists "Public can read testimonials" on public.testimonials;
create policy "Public can read testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (true);

-- Public INSERT anonim untuk calculator_leads (tanpa akses baca publik)
drop policy if exists "Public can insert calculator leads" on public.calculator_leads;
create policy "Public can insert calculator leads"
  on public.calculator_leads
  for insert
  to anon, authenticated
  with check (
    area_sqm >= 5
    and area_sqm <= 300
    and estimated_min >= 0
    and estimated_max >= estimated_min
  );

-- =====================================================================
-- Seed Data Contoh (Opsional)
-- =====================================================================
-- Hapus komentar di bawah ini jika ingin mengisi data awal ke Supabase.
/*
insert into public.portfolios
  (title, category, location, duration, area_sqm, description, before_image_url, after_image_url)
values
  (
    'Renovasi Total Dapur & Kitchen Set Modern',
    'Dapur & Kamar Mandi',
    'Bintaro, Tangerang Selatan',
    '24 Hari',
    18,
    'Perombakan dapur lama menjadi dapur terang bergaya modern minimalis dengan island meja makan dan top table kuarsa.',
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80'
  );

insert into public.testimonials
  (client_name, project_type, quote, rating, image_url)
values
  (
    'Bapak Hendra Wijaya',
    'Renovasi Dapur & Kitchen Set • Bintaro',
    'Semua item ditulis detail di RAB, progres dikirim foto tiap minggu, dan hasilnya selesai tepat waktu.',
    5,
    'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1000&q=80'
  );
*/
