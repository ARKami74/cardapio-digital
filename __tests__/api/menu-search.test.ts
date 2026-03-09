import { filterMenuItems } from "@/lib/menu-filter";
import { MenuItem } from "@/types/menu";

const mockItems: MenuItem[] = [
  {
    id: "1",
    category_id: "entradas",
    name: "Bruschetta ao Tomate",
    description: "Fatias de pão italiano",
    price: 2490,
    image_url: null,
    available: true,
    tags: ["vegetariano", "vegano"],
  },
  {
    id: "2",
    category_id: "pratos-principais",
    name: "Salmão Grelhado",
    description: "Filé de salmão fresco",
    price: 6890,
    image_url: null,
    available: true,
    tags: ["sem_gluten", "sem_lactose"],
  },
  {
    id: "3",
    category_id: "entradas",
    name: "Caldo de Açaí",
    description: "Caldo especial de açaí",
    price: 1500,
    image_url: null,
    available: true,
    tags: ["vegano", "sem_gluten", "sem_lactose"],
  },
  {
    id: "4",
    category_id: "pratos-principais",
    name: "Risoto de Funghi",
    description: "Risoto cremoso",
    price: 5290,
    image_url: null,
    available: true,
    tags: ["vegetariano", "sem_gluten"],
  },
];

describe("filterMenuItems", () => {
  describe("busca textual", () => {
    it("retorna itens com nome correspondente (parcial, case-insensitive)", () => {
      const result = filterMenuItems(mockItems, { q: "brusc" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1");
    });

    it("busca sem distinção de maiúsculas e minúsculas", () => {
      const result = filterMenuItems(mockItems, { q: "SALMÃO" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("2");
    });

    it("busca sem distinção de acentos (acai vs açaí)", () => {
      const result = filterMenuItems(mockItems, { q: "acai" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });

    it("ignora query com menos de 2 caracteres", () => {
      const result = filterMenuItems(mockItems, { q: "a" });
      expect(result).toHaveLength(mockItems.length);
    });

    it("retorna array vazio quando nenhum item encontrado", () => {
      const result = filterMenuItems(mockItems, { q: "pizza" });
      expect(result).toHaveLength(0);
    });

    it("busca por query com 2 caracteres exatos", () => {
      const result = filterMenuItems(mockItems, { q: "ri" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("4");
    });
  });

  describe("filtro por categoria", () => {
    it("filtra itens pela categoria especificada", () => {
      const result = filterMenuItems(mockItems, { category: "entradas" });
      expect(result).toHaveLength(2);
      result.forEach((item) => expect(item.category_id).toBe("entradas"));
    });

    it("retorna vazio quando categoria não tem itens", () => {
      const result = filterMenuItems(mockItems, { category: "sobremesas" });
      expect(result).toHaveLength(0);
    });
  });

  describe("filtro por tags dietéticas", () => {
    it("filtra itens que possuem a tag selecionada", () => {
      const result = filterMenuItems(mockItems, { tags: ["vegano"] });
      expect(result).toHaveLength(2);
      result.forEach((item) => expect(item.tags).toContain("vegano"));
    });

    it("filtra itens com múltiplas tags (lógica AND)", () => {
      const result = filterMenuItems(mockItems, { tags: ["vegano", "sem_gluten"] });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });

    it("retorna vazio quando nenhum item tem todas as tags selecionadas", () => {
      const result = filterMenuItems(mockItems, { tags: ["vegetariano", "sem_lactose"] });
      expect(result).toHaveLength(0);
    });
  });

  describe("filtro por faixa de preço", () => {
    it("filtra por preço mínimo (em centavos)", () => {
      const result = filterMenuItems(mockItems, { price_min: 2000 });
      expect(result.every((item) => item.price >= 2000)).toBe(true);
    });

    it("filtra por preço máximo (em centavos)", () => {
      const result = filterMenuItems(mockItems, { price_max: 3000 });
      expect(result.every((item) => item.price <= 3000)).toBe(true);
    });

    it("filtra por faixa de preço completa", () => {
      const result = filterMenuItems(mockItems, { price_min: 1000, price_max: 3000 });
      expect(result).toHaveLength(2);
      result.forEach((item) => {
        expect(item.price).toBeGreaterThanOrEqual(1000);
        expect(item.price).toBeLessThanOrEqual(3000);
      });
    });

    it("inclui itens com preço exatamente igual aos limites", () => {
      const result = filterMenuItems(mockItems, { price_min: 1500, price_max: 1500 });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });
  });

  describe("filtros combinados", () => {
    it("combina busca textual e categoria", () => {
      const result = filterMenuItems(mockItems, { q: "Caldo", category: "entradas" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });

    it("combina tags e preço máximo", () => {
      const result = filterMenuItems(mockItems, { tags: ["vegano"], price_max: 2000 });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });

    it("combina categoria, tags e faixa de preço", () => {
      const result = filterMenuItems(mockItems, {
        category: "pratos-principais",
        tags: ["sem_gluten"],
        price_min: 5000,
      });
      expect(result).toHaveLength(2);
    });
  });

  describe("sem filtros", () => {
    it("retorna todos os itens quando nenhum filtro aplicado", () => {
      const result = filterMenuItems(mockItems, {});
      expect(result).toHaveLength(mockItems.length);
    });

    it("retorna todos os itens com objeto de filtro vazio", () => {
      const result = filterMenuItems(mockItems, {});
      expect(result).toEqual(mockItems);
    });
  });
});
