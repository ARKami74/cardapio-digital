import { menuItems } from "@/data/menu-data";
import { MenuItem } from "@/types/menu";

function findItemById(id: string): MenuItem | undefined {
  return menuItems.find((i) => i.id === id);
}

describe("GET /api/menu/items/:id logic", () => {
  it("retorna item existente com campos básicos", () => {
    const item = findItemById("1");
    expect(item).toBeDefined();
    expect(item?.name).toBe("Bruschetta ao Tomate");
    expect(item?.price).toBe(2490);
  });

  it("retorna undefined para id inexistente", () => {
    const item = findItemById("999");
    expect(item).toBeUndefined();
  });

  it("item com todos os campos novos preenchidos", () => {
    const item = findItemById("1");
    expect(item?.full_description).toBeTruthy();
    expect(Array.isArray(item?.ingredients)).toBe(true);
    expect((item?.ingredients?.length ?? 0)).toBeGreaterThan(0);
    expect(typeof item?.calories).toBe("number");
    expect(Array.isArray(item?.allergens)).toBe(true);
  });

  it("item com campos opcionais vazios (bebidas sem alérgenos)", () => {
    const item = findItemById("6");
    expect(item).toBeDefined();
    expect(item?.allergens).toEqual([]);
  });

  it("item indisponível tem available=false", () => {
    const item = findItemById("2");
    expect(item?.available).toBe(false);
  });

  it("todos os itens têm ingredientes definidos", () => {
    for (const item of menuItems) {
      expect(Array.isArray(item.ingredients)).toBe(true);
    }
  });

  it("todos os itens têm alérgenos definidos (pode ser array vazio)", () => {
    for (const item of menuItems) {
      expect(Array.isArray(item.allergens)).toBe(true);
    }
  });

  it("item com lista longa de alérgenos (Filé Parmegiana)", () => {
    const item = findItemById("3");
    expect((item?.allergens?.length ?? 0)).toBeGreaterThan(1);
  });
});
