import type { CalculatorLeadInput } from "@/lib/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

/**
 * Mencatat log simulasi kalkulator secara anonim ke Supabase REST API
 * menggunakan native fetch (tanpa membebani bundle JS client dengan SDK penuh)
 * dan opsi keepalive agar tidak menghambat redirect ke WhatsApp.
 */
export function logCalculatorLead(payload: CalculatorLeadInput): void {
  if (!supabaseUrl || !supabaseAnonKey) {
    return;
  }

  const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/calculator_leads`;

  void fetch(endpoint, {
    method: "POST",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  }).catch(() => {
    // Abaikan error analitik background agar UX konversi tetap mulus
  });
}
