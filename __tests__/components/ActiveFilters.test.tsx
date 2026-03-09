import { render, screen, fireEvent } from "@testing-library/react";
import ActiveFilters from "@/components/menu/ActiveFilters";
import { Category } from "@/types/menu";

const mockCategories: Category[] = [
  { id: "entradas", name: "Entradas", order: 1, icon: "🥗" },
  { id: "pratos-principais", name: "Pratos Principais", order: 2, icon: "🍽️" },
];

const defaultProps = {
  query: "",
  selectedCategory: "",
  selectedTags: [] as never[],
  priceMin: "",
  priceMax: "",
  categories: mockCategories,
  onClearQuery: jest.fn(),
  onClearCategory: jest.fn(),
  onRemoveTag: jest.fn(),
  onClearPrice: jest.fn(),
  onClearAll: jest.fn(),
};

describe("ActiveFilters", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("não renderiza nada quando nenhum filtro está ativo", () => {
    const { container } = render(<ActiveFilters {...defaultProps} />);
    expect(container.firstChild).toBeNull();
  });

  it("não exibe chip para query com menos de 2 caracteres", () => {
    const { container } = render(<ActiveFilters {...defaultProps} query="a" />);
    expect(container.firstChild).toBeNull();
  });

  it("exibe chip para query de busca ativa (2+ chars)", () => {
    render(<ActiveFilters {...defaultProps} query="filé" />);
    expect(screen.getByText(/"filé"/)).toBeInTheDocument();
  });

  it("exibe chip para categoria selecionada", () => {
    render(<ActiveFilters {...defaultProps} selectedCategory="entradas" />);
    expect(screen.getByText("Entradas")).toBeInTheDocument();
  });

  it("exibe chip para cada tag selecionada", () => {
    render(
      <ActiveFilters
        {...defaultProps}
        selectedTags={["vegetariano", "vegano"]}
      />
    );
    expect(screen.getByText("Vegetariano")).toBeInTheDocument();
    expect(screen.getByText("Vegano")).toBeInTheDocument();
  });

  it("exibe chip de faixa de preço com min e max", () => {
    render(<ActiveFilters {...defaultProps} priceMin="20" priceMax="50" />);
    expect(screen.getByText("R$ 20 – R$ 50")).toBeInTheDocument();
  });

  it("exibe chip 'a partir de' quando só preço mínimo definido", () => {
    render(<ActiveFilters {...defaultProps} priceMin="30" />);
    expect(screen.getByText("A partir de R$ 30")).toBeInTheDocument();
  });

  it("exibe chip 'até' quando só preço máximo definido", () => {
    render(<ActiveFilters {...defaultProps} priceMax="60" />);
    expect(screen.getByText("Até R$ 60")).toBeInTheDocument();
  });

  it("chama onClearQuery ao remover chip de busca", () => {
    const onClearQuery = jest.fn();
    render(<ActiveFilters {...defaultProps} query="filé" onClearQuery={onClearQuery} />);

    const removeButtons = screen.getAllByTestId("chip-remove");
    fireEvent.click(removeButtons[0]);

    expect(onClearQuery).toHaveBeenCalledTimes(1);
  });

  it("chama onClearCategory ao remover chip de categoria", () => {
    const onClearCategory = jest.fn();
    render(
      <ActiveFilters
        {...defaultProps}
        selectedCategory="entradas"
        onClearCategory={onClearCategory}
      />
    );

    fireEvent.click(screen.getByTestId("chip-remove"));
    expect(onClearCategory).toHaveBeenCalledTimes(1);
  });

  it("chama onRemoveTag com a tag correta ao remover chip de tag", () => {
    const onRemoveTag = jest.fn();
    render(
      <ActiveFilters
        {...defaultProps}
        selectedTags={["vegetariano"]}
        onRemoveTag={onRemoveTag}
      />
    );

    fireEvent.click(screen.getByTestId("chip-remove"));
    expect(onRemoveTag).toHaveBeenCalledWith("vegetariano");
  });

  it("chama onClearPrice ao remover chip de preço", () => {
    const onClearPrice = jest.fn();
    render(
      <ActiveFilters
        {...defaultProps}
        priceMin="20"
        priceMax="50"
        onClearPrice={onClearPrice}
      />
    );

    fireEvent.click(screen.getByTestId("chip-remove"));
    expect(onClearPrice).toHaveBeenCalledTimes(1);
  });

  it("chama onClearAll ao clicar em 'Limpar todos'", () => {
    const onClearAll = jest.fn();
    render(<ActiveFilters {...defaultProps} query="filé" onClearAll={onClearAll} />);

    fireEvent.click(screen.getByTestId("clear-all-filters"));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });

  it("exibe botão 'Limpar todos' quando há filtros ativos", () => {
    render(<ActiveFilters {...defaultProps} query="filé" />);
    expect(screen.getByTestId("clear-all-filters")).toBeInTheDocument();
  });

  it("exibe múltiplos chips simultaneamente", () => {
    render(
      <ActiveFilters
        {...defaultProps}
        query="sal"
        selectedCategory="pratos-principais"
        selectedTags={["sem_gluten"]}
        priceMin="40"
      />
    );

    expect(screen.getAllByTestId("filter-chip")).toHaveLength(4);
  });
});
