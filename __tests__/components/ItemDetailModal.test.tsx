import { render, screen, fireEvent } from "@testing-library/react";
import ItemDetailModal from "@/components/menu/ItemDetailModal";
import { MenuItem } from "@/types/menu";

const fullItem: MenuItem = {
  id: "1",
  category_id: "entradas",
  name: "Bruschetta ao Tomate",
  description: "Pão italiano grelhado com tomate fresco",
  full_description: "Descrição completa da bruschetta com mais detalhes.",
  price: 2490,
  image_url: null,
  available: true,
  tags: ["vegetariano", "vegano"],
  ingredients: ["Pão italiano", "Tomate cereja", "Alho", "Manjericão"],
  calories: 280,
  allergens: ["glúten"],
};

const minimalItem: MenuItem = {
  id: "6",
  category_id: "bebidas",
  name: "Suco de Laranja",
  description: "Suco espremido na hora",
  price: 1290,
  image_url: null,
  available: true,
  tags: [],
  ingredients: ["Laranja natural"],
  allergens: [],
};

const unavailableItem: MenuItem = {
  ...fullItem,
  id: "2",
  available: false,
};

describe("ItemDetailModal", () => {
  it("não renderiza quando item é null", () => {
    const { container } = render(
      <ItemDetailModal item={null} onClose={() => {}} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renderiza modal com item completo", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("item-detail-modal")).toBeInTheDocument();
    expect(screen.getByTestId("detail-name")).toHaveTextContent("Bruschetta ao Tomate");
    expect(screen.getByTestId("detail-price")).toHaveTextContent(/R\$\s*24,90/);
  });

  it("exibe full_description quando disponível", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-description")).toHaveTextContent(
      "Descrição completa da bruschetta com mais detalhes."
    );
  });

  it("exibe description quando full_description ausente", () => {
    const itemWithoutFull = { ...minimalItem };
    render(<ItemDetailModal item={itemWithoutFull} onClose={() => {}} />);
    expect(screen.getByTestId("detail-description")).toHaveTextContent(
      "Suco espremido na hora"
    );
  });

  it("exibe calorias quando definidas", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-calories")).toHaveTextContent("280 kcal");
  });

  it("exibe ingredientes", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-ingredients")).toHaveTextContent("Pão italiano");
    expect(screen.getByTestId("detail-ingredients")).toHaveTextContent("Tomate cereja");
  });

  it("exibe alérgenos", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-allergens")).toBeInTheDocument();
    expect(screen.getByTestId("allergen-glúten")).toBeInTheDocument();
  });

  it("exibe mensagem quando sem alérgenos", () => {
    render(<ItemDetailModal item={minimalItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-allergens-none")).toBeInTheDocument();
  });

  it("exibe badges dietéticos com cores corretas para item vegetariano/vegano", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("dietary-tag-vegetariano")).toBeInTheDocument();
    expect(screen.getByTestId("dietary-tag-vegano")).toBeInTheDocument();
  });

  it("placeholder de imagem quando image_url é null", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    expect(screen.getByTestId("detail-image-placeholder")).toBeInTheDocument();
  });

  it("botão de ação habilitado para item disponível", () => {
    render(<ItemDetailModal item={fullItem} onClose={() => {}} />);
    const btn = screen.getByTestId("detail-action-button");
    expect(btn).not.toBeDisabled();
    expect(btn).toHaveTextContent("Adicionar ao pedido");
  });

  it("botão de ação desabilitado para item indisponível", () => {
    render(<ItemDetailModal item={unavailableItem} onClose={() => {}} />);
    const btn = screen.getByTestId("detail-action-button");
    expect(btn).toBeDisabled();
    expect(btn).toHaveTextContent("Item indisponível no momento");
  });

  it("fecha ao clicar no backdrop", () => {
    const onClose = jest.fn();
    render(<ItemDetailModal item={fullItem} onClose={onClose} />);
    fireEvent.click(screen.getByTestId("modal-backdrop"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("fecha ao clicar no botão de fechar", () => {
    const onClose = jest.fn();
    render(<ItemDetailModal item={fullItem} onClose={onClose} />);
    fireEvent.click(screen.getByTestId("modal-close-button"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("fecha ao pressionar Escape", () => {
    const onClose = jest.fn();
    render(<ItemDetailModal item={fullItem} onClose={onClose} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("não exibe tags dietéticas quando array vazio", () => {
    render(<ItemDetailModal item={minimalItem} onClose={() => {}} />);
    expect(screen.queryByTestId("detail-dietary-tags")).not.toBeInTheDocument();
  });
});
