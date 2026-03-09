import { render, screen, fireEvent } from "@testing-library/react";
import FilterPanel from "@/components/menu/FilterPanel";
import { Category } from "@/types/menu";

const mockCategories: Category[] = [
  { id: "entradas", name: "Entradas", order: 1, icon: "🥗" },
  { id: "pratos-principais", name: "Pratos Principais", order: 2, icon: "🍽️" },
];

const defaultProps = {
  categories: mockCategories,
  selectedCategory: "",
  selectedTags: [] as never[],
  priceMin: "",
  priceMax: "",
  onCategoryChange: jest.fn(),
  onTagsChange: jest.fn(),
  onPriceMinChange: jest.fn(),
  onPriceMaxChange: jest.fn(),
};

describe("FilterPanel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza o painel de filtros", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByTestId("filter-panel")).toBeInTheDocument();
  });

  it("chama onCategoryChange quando categoria é selecionada", () => {
    const onCategoryChange = jest.fn();
    render(<FilterPanel {...defaultProps} onCategoryChange={onCategoryChange} />);

    const select = screen.getByTestId("category-select");
    fireEvent.change(select, { target: { value: "entradas" } });

    expect(onCategoryChange).toHaveBeenCalledWith("entradas");
  });

  it("chama onCategoryChange com vazio ao selecionar 'Todas as categorias'", () => {
    const onCategoryChange = jest.fn();
    render(
      <FilterPanel
        {...defaultProps}
        selectedCategory="entradas"
        onCategoryChange={onCategoryChange}
      />
    );

    const select = screen.getByTestId("category-select");
    fireEvent.change(select, { target: { value: "" } });

    expect(onCategoryChange).toHaveBeenCalledWith("");
  });

  it("chama onTagsChange adicionando tag quando checkbox marcado", () => {
    const onTagsChange = jest.fn();
    render(<FilterPanel {...defaultProps} onTagsChange={onTagsChange} />);

    const checkbox = screen.getByTestId("tag-checkbox-vegetariano");
    fireEvent.click(checkbox);

    expect(onTagsChange).toHaveBeenCalledWith(["vegetariano"]);
  });

  it("chama onTagsChange removendo tag quando checkbox desmarcado", () => {
    const onTagsChange = jest.fn();
    render(
      <FilterPanel
        {...defaultProps}
        selectedTags={["vegetariano"]}
        onTagsChange={onTagsChange}
      />
    );

    const checkbox = screen.getByTestId("tag-checkbox-vegetariano");
    fireEvent.click(checkbox);

    expect(onTagsChange).toHaveBeenCalledWith([]);
  });

  it("chama onTagsChange com múltiplas tags ao marcar segunda tag", () => {
    const onTagsChange = jest.fn();
    render(
      <FilterPanel
        {...defaultProps}
        selectedTags={["vegetariano"]}
        onTagsChange={onTagsChange}
      />
    );

    const checkbox = screen.getByTestId("tag-checkbox-vegano");
    fireEvent.click(checkbox);

    expect(onTagsChange).toHaveBeenCalledWith(["vegetariano", "vegano"]);
  });

  it("chama onPriceMinChange quando preço mínimo é alterado", () => {
    const onPriceMinChange = jest.fn();
    render(<FilterPanel {...defaultProps} onPriceMinChange={onPriceMinChange} />);

    const input = screen.getByTestId("price-min-input");
    fireEvent.change(input, { target: { value: "20" } });

    expect(onPriceMinChange).toHaveBeenCalledWith("20");
  });

  it("chama onPriceMaxChange quando preço máximo é alterado", () => {
    const onPriceMaxChange = jest.fn();
    render(<FilterPanel {...defaultProps} onPriceMaxChange={onPriceMaxChange} />);

    const input = screen.getByTestId("price-max-input");
    fireEvent.change(input, { target: { value: "50" } });

    expect(onPriceMaxChange).toHaveBeenCalledWith("50");
  });

  it("exibe contagem de filtros ativos no botão mobile", () => {
    render(
      <FilterPanel
        {...defaultProps}
        selectedCategory="entradas"
        selectedTags={["vegetariano"]}
      />
    );

    const toggleBtn = screen.getByRole("button", { name: /filtros/i });
    expect(toggleBtn).toHaveTextContent("(2)");
  });

  it("exibe todas as 4 tags dietéticas", () => {
    render(<FilterPanel {...defaultProps} />);

    expect(screen.getByTestId("tag-checkbox-vegetariano")).toBeInTheDocument();
    expect(screen.getByTestId("tag-checkbox-vegano")).toBeInTheDocument();
    expect(screen.getByTestId("tag-checkbox-sem_gluten")).toBeInTheDocument();
    expect(screen.getByTestId("tag-checkbox-sem_lactose")).toBeInTheDocument();
  });

  it("exibe categorias no select", () => {
    render(<FilterPanel {...defaultProps} />);

    const select = screen.getByTestId("category-select");
    expect(select).toHaveTextContent("Entradas");
    expect(select).toHaveTextContent("Pratos Principais");
  });
});
