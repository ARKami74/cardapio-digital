import { formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it("formata valor em centavos para BRL", () => {
    expect(formatPrice(2490)).toMatch(/R\$\s*24,90/);
  });

  it("formata preço zero", () => {
    expect(formatPrice(0)).toMatch(/R\$\s*0,00/);
  });

  it("formata preço com centavos simples", () => {
    expect(formatPrice(100)).toMatch(/R\$\s*1,00/);
  });

  it("formata preço grande", () => {
    expect(formatPrice(100000)).toMatch(/R\$\s*1\.000,00/);
  });
});
