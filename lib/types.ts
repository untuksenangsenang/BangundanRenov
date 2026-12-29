export type ServiceCategory =
  | "Semua"
  | "Atap & Plafon"
  | "Dapur & Kamar Mandi"
  | "Struktur & Bangun Baru";

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "Semua">;
  description: string;
  priceHint: string;
  durationHint: string;
  features: string[];
  iconName:
    | "chef-hat"
    | "home"
    | "bath"
    | "building"
    | "paintbrush"
    | "layers";
}

export interface Portfolio {
  id: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  area_sqm: number;
  description: string;
  before_image_url: string;
  after_image_url: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  project_type: string;
  quote: string;
  rating: number;
  image_url: string;
}

export interface CalculatorLeadInput {
  job_type: string;
  area_sqm: number;
  material_tier: string;
  estimated_min: number;
  estimated_max: number;
}

export type JobTypeId =
  | "renovasi-ringan"
  | "renovasi-total"
  | "bangun-baru"
  | "interior-kitchen";

export type MaterialTierId = "standar" | "menengah" | "premium";

export interface JobTypeOption {
  id: JobTypeId;
  label: string;
  shortDesc: string;
  minPerSqm: number;
  maxPerSqm: number;
}

export interface MaterialTierOption {
  id: MaterialTierId;
  label: string;
  subtitle: string;
  multiplier: number;
  highlights: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DocumentationItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  location: string;
  category: string;
  duration?: string;
}
