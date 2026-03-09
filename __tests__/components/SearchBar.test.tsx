import { render, screen, act, fireEvent } from "@testing-library/react";
import SearchBar from "@/components/menu/SearchBar";

jest.useFakeTimers();

describe("SearchBar", () => {
  afterEach(() => {
    jest.clearAllTimers();
  });

  it("renderiza com placeholder padrão", () => {
    render(<SearchBar value="" onChange={jest.fn()} />);
    expect(screen.getByPlaceholderText("Buscar prato...")).toBeInTheDocument();
  });

  it("renderiza com placeholder customizado", () => {
    render(<SearchBar value="" onChange={jest.fn()} placeholder="Pesquisar..." />);
    expect(screen.getByPlaceholderText("Pesquisar...")).toBeInTheDocument();
  });

  it("chama onChange após debounce de 300ms com 2+ caracteres", () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    const input = screen.getByTestId("search-bar");

    fireEvent.change(input, { target: { value: "fi" } });

    expect(onChange).not.toHaveBeenCalled();

    act(() => jest.advanceTimersByTime(300));

    expect(onChange).toHaveBeenCalledWith("fi");
  });

  it("não chama onChange para input de 1 caractere", () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    const input = screen.getByTestId("search-bar");

    fireEvent.change(input, { target: { value: "a" } });
    act(() => jest.advanceTimersByTime(300));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("chama onChange com string vazia quando campo limpo", () => {
    const onChange = jest.fn();
    render(<SearchBar value="filé" onChange={onChange} />);
    const input = screen.getByTestId("search-bar");

    fireEvent.change(input, { target: { value: "" } });
    act(() => jest.advanceTimersByTime(300));

    expect(onChange).toHaveBeenCalledWith("");
  });

  it("reseta input quando value prop muda para vazio", () => {
    const { rerender } = render(<SearchBar value="filé" onChange={jest.fn()} />);

    rerender(<SearchBar value="" onChange={jest.fn()} />);

    expect(screen.getByTestId("search-bar")).toHaveValue("");
  });

  it("debounce cancela chamada anterior quando usuário continua digitando", () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    const input = screen.getByTestId("search-bar");

    fireEvent.change(input, { target: { value: "fi" } });
    act(() => jest.advanceTimersByTime(100));

    fireEvent.change(input, { target: { value: "filé" } });
    act(() => jest.advanceTimersByTime(300));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("filé");
  });

  it("não dispara onChange antes dos 300ms", () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    const input = screen.getByTestId("search-bar");

    fireEvent.change(input, { target: { value: "sa" } });
    act(() => jest.advanceTimersByTime(299));

    expect(onChange).not.toHaveBeenCalled();

    act(() => jest.advanceTimersByTime(1));

    expect(onChange).toHaveBeenCalledWith("sa");
  });
});
