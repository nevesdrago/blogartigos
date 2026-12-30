import slugify from "slugify";
import { getArtigos, getArtigoBySlug } from "@/app/lib/lib";

describe("lib de artigos", () => {
  it("retorna os 4 artigos com slugs válidos, únicos e gerados pelo slugify", async () => {
    const artigos = await getArtigos();

    expect(artigos).toHaveLength(4);

    for (const artigo of artigos) {
      expect(artigo.slug).toMatch(/^[a-z0-9-]+$/);
      expect(artigo.slug).toBe(
        slugify(artigo.title, { lower: true, strict: true })
      );
    }

    const slugsUnicos = new Set(artigos.map((artigo) => artigo.slug));
    expect(slugsUnicos.size).toBe(artigos.length);
  });

  it("encontra um artigo existente e retorna undefined para slug inexistente", async () => {
    const artigos = await getArtigos();
    const primeiro = artigos[0];

    await expect(getArtigoBySlug(primeiro.slug)).resolves.toEqual(primeiro);
    await expect(getArtigoBySlug("slug-inexistente")).resolves.toBeUndefined();
  });
});