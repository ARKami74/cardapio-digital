import { MenuItem, SearchFilters } from "@/types/menu";

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filterMenuItems(items: MenuItem[], filters: SearchFilters): MenuItem[] {
  let results = [...items];

  if (filters.q && filters.q.length >= 2) {
    const normalized = normalizeText(filters.q);
    results = results.filter((item) =>
      normalizeText(item.name).includes(normalized)
    );
  }

  if (filters.category) {
    results = results.filter((item) => item.category_id === filters.category);
  }

  if (filters.tags && filters.tags.length > 0) {
    results = results.filter((item) =>
      (filters.tags as string[]).every((tag) => item.tags.includes(tag as never))
    );
  }

  if (filters.price_min !== undefined) {
    results = results.filter((item) => item.price >= filters.price_min!);
  }

  if (filters.price_max !== undefined) {
    results = results.filter((item) => item.price <= filters.price_max!);
  }

  return results;
}
