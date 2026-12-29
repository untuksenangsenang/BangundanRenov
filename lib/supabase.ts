import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { fallbackPortfolios, fallbackTestimonials } from "@/data/fallback";
import type { Portfolio, Testimonial } from "@/lib/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedClient;
}

export async function getPortfolios(): Promise<Portfolio[]> {
  const client = getSupabaseClient();
  if (!client) {
    return fallbackPortfolios;
  }

  try {
    const { data, error } = await client
      .from("portfolios")
      .select(
        "id, title, category, location, duration, area_sqm, description, before_image_url, after_image_url"
      )
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) {
      return fallbackPortfolios;
    }

    return data as Portfolio[];
  } catch {
    return fallbackPortfolios;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const client = getSupabaseClient();
  if (!client) {
    return fallbackTestimonials;
  }

  try {
    const { data, error } = await client
      .from("testimonials")
      .select("id, client_name, project_type, quote, rating, image_url")
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) {
      return fallbackTestimonials;
    }

    return data as Testimonial[];
  } catch {
    return fallbackTestimonials;
  }
}

export { logCalculatorLead } from "@/lib/supabase-lead";
