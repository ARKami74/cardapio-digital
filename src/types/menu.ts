export type DietaryTag = "vegetariano" | "vegano" | "sem_gluten" | "sem_lactose";

export const DIETARY_TAG_LABELS: Record<DietaryTag, string> = {
  vegetariano: "Vegetariano",
  vegano: "Vegano",
  sem_gluten: "Sem Glúten",
  sem_lactose: "Sem Lactose",
};

export const DIETARY_TAG_COLORS: Record<DietaryTag, string> = {
  vegetariano: "#22c55e",
  vegano: "#a855f7",
  sem_gluten: "#eab308",
  sem_lactose: "#3b82f6",
};

export interface Category {
  id: string;
  name: string;
  order: number;
  icon: string;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number; // em centavos
  image_url: string | null;
  available: boolean;
  tags: DietaryTag[];
  full_description?: string;
  ingredients?: string[];
  calories?: number;
  allergens?: string[];
}

export interface MenuCategory extends Category {
  items: MenuItem[];
}

export interface MenuResponse {
  categories: MenuCategory[];
}

export interface SearchFilters {
  q?: string;
  category?: string;
  tags?: DietaryTag[];
  price_min?: number; // centavos
  price_max?: number; // centavos
}

export interface SearchResponse {
  items: MenuItem[];
  total: number;
}
