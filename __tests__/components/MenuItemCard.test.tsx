import { render, screen } from "@testing-library/react";
import MenuItemCard from "@/components/menu/MenuItemCard";
import { MenuItem } from "@/types/menu";

const baseItem: MenuItem = {
  id: "1",
  category_id: "entradas",
  name: "Bruschetta ao Tomate",
  description: "Pão italiano grelhado com tomate fresco",
  price: 2490,
  image_url: null,
  available: true,
  tags: [],
};

describe("MenuItemCard", () => {
  it("renderiza nome, descrição e preço formatado", () => {
    render(<MenuItemCard item={baseItem} />);
    expect(screen.getByText("Bruschetta ao Tomate")).toBeInTheDocument();
    expect(screen.getByText("Pão italiano grelhado com tomate fresco")).toBeInTheDocument();
    expect(screen.getByText(/R\$\s*24,90/)).toBeInTheDocument();
  });

  it("exibe placeholder quando image_url é null", () => {
    render(<MenuItemCard item={baseItem} />);
    expect(screen.getByTestId("image-placeholder")).toBeInTheDocument();
  });

  it("não exibe badge de indisponível para item disponível", () => {
    render(<MenuItemCard item={baseItem} />);
    expect(screen.queryByTestId("unavailable-badge")).not.toBeInTheDocument();
  });

  it("exibe badge 'Indisponível' e opacidade reduzida para item indisponível", () => {
    const unavailableItem = { ...baseItem, available: false };
    render(<MenuItemCard item={unavailableItem} />);

    const badge = screen.getByTestId("unavailable-badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("Indisponível");

    const card = screen.getByTestId("menu-item-card");
    expect(card).toHaveClass("opacity-50");
  });

  it("marca o item com data-available=false quando indisponível", () => {
    const unavailableItem = { ...baseItem, available: false };
    render(<MenuItemCard item={unavailableItem} />);
    const card = screen.getByTestId("menu-item-card");
    expect(card).toHaveAttribute("data-available", "false");
  });
});
