import { render, screen } from "@testing-library/react";
import Card from "@/app/components/Card";
import type { Artigo } from "@/app/types/types";

const artigoMock: Artigo = {
  id: 99,
  slug: "artigo-de-teste",
  title: "Artigo de Teste",
  author: "Ana Silva",
  description: "Resumo curto do artigo de teste.",
  content: "Conteúdo completo do artigo de teste.",
  imagem: "https://placehold.co/300x200?text=Teste",
  date: "30/12/2026",
};

describe("Card", () => {
  it("exibe título, autor e link apontando para o slug do artigo", () => {
    render(<Card artigo={artigoMock} />);

    expect(screen.getByText("Artigo de Teste")).toBeInTheDocument();
    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/artigos/artigo-de-teste"
    );
  });
});