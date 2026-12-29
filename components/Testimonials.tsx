import Image from "next/image";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      id="testimoni"
      className="border-b border-slate-200/70 bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="heading-testimoni"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Testimoni Klien
          </span>
          <h2
            id="heading-testimoni"
            className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            Cerita Pemilik Rumah yang Sudah Bekerja Sama
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Kepuasan klien dan hasil rapi sesuai jadwal adalah prioritas utama
            di setiap proyek BangunDanRenov.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              {/* Foto hasil proyek */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                <Image
                  src={item.image_url}
                  alt={`Foto hasil proyek milik ${item.client_name}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`Rating ${item.rating} dari 5 bintang`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-4 w-4 ${
                            starIdx < item.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-5 w-5 text-slate-300"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-extrabold text-slate-900">
                    {item.client_name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {item.project_type}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
