import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CategoryList from "@/components/menu/CategoryList";
import { MenuCategory } from "@/types/menu";

const mockCategories: MenuCategory[] = [
  {
    id: "entradas",
    name: "Entradas",
    order: 1,
    icon: "🥗",
    items: [
      {
        id: "1",
        category_id: "entradas",
        name: "Bruschetta",
        description: "Pão italiano com tomate",
        price: 2490,
        image_url: null,
        available: true,
        tags: [],
      },
    ],
  },
  {
    id: "bebidas",
    name: "Bebidas",
    order: 3,
    icon: "🥤",
    items: [
      {
        id: "6",
        category_id: "bebidas",
        name: "Suco de Laranja",
        description: "500ml natural",
        price: 1290,
        image_url: null,
        available: true,
        tags: [],
      },
    ],
  },
  {
    id: "vazia",
    name: "Vazia",
    order: 99,
    icon: "❓",
    items: [],
  },
];

describe("CategoryList", () => {
  it("renderiza todas as abas de categorias", () => {
    render(<CategoryList categories={mockCategories} />);
    expect(screen.getByText("Entradas")).toBeInTheDocument();
    expect(screen.getByText("Bebidas")).toBeInTheDocument();
  });

  it("exibe itens da primeira categoria por padrão", () => {
    render(<CategoryList categories={mockCategories} />);
    expect(screen.getByText("Bruschetta")).toBeInTheDocument();
    expect(screen.queryByText("Suco de Laranja")).not.toBeInTheDocument();
  });

  it("troca de categoria ao clicar na aba", async () => {
    const user = userEvent.setup();
    render(<CategoryList categories={mockCategories} />);

    await user.click(screen.getByRole("tab", { name: /bebidas/i }));

    expect(screen.getByText("Suco de Laranja")).toBeInTheDocument();
    expect(screen.queryByText("Bruschetta")).not.toBeInTheDocument();
  });

  it("exibe mensagem quando categoria não tem itens", async () => {
    const user = userEvent.setup();
    render(<CategoryList categories={mockCategories} />);

    await user.click(screen.getByRole("tab", { name: /vazia/i }));

    expect(screen.getByText("Nenhum item nesta categoria.")).toBeInTheDocument();
  });
});
