import { categories, menuItems } from "@/data/menu-data";
import { MenuCategory } from "@/types/menu";

function buildMenuResponse(): { categories: MenuCategory[] } {
  const menuCategories: MenuCategory[] = categories
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      ...category,
      items: menuItems.filter((item) => item.category_id === category.id),
    }));
  return { categories: menuCategories };
}

describe("Menu data — GET /api/menu logic", () => {
  it("retorna categorias com itens", () => {
    const { categories } = buildMenuResponse();
    expect(categories.length).toBeGreaterThan(0);
    for (const category of categories) {
      expect(Array.isArray(category.items)).toBe(true);
    }
  });

  it("categorias são ordenadas pela propriedade order", () => {
    const { categories } = buildMenuResponse();
    for (let i = 1; i < categories.length; i++) {
      expect(categories[i].order).toBeGreaterThanOrEqual(categories[i - 1].order);
    }
  });

  it("itens pertencem à categoria correta", () => {
    const { categories } = buildMenuResponse();
    for (const category of categories) {
      for (const item of category.items) {
        expect(item.category_id).toBe(category.id);
      }
    }
  });

  it("itens indisponíveis estão incluídos com available=false", () => {
    const { categories } = buildMenuResponse();
    const allItems = categories.flatMap((c) => c.items);
    const unavailable = allItems.filter((i) => !i.available);
    expect(unavailable.length).toBeGreaterThan(0);
  });

  it("as 4 categorias esperadas estão presentes", () => {
    const { categories } = buildMenuResponse();
    const ids = categories.map((c) => c.id);
    expect(ids).toContain("entradas");
    expect(ids).toContain("pratos-principais");
    expect(ids).toContain("bebidas");
    expect(ids).toContain("sobremesas");
  });
});
