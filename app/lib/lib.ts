import slugify from "slugify";
import artigosJson from "@/data/artigos.json";
import { Artigo } from "../types/types";

const artigosBase: Omit<Artigo, "slug">[] = artigosJson;

export async function getArtigos(): Promise<Artigo[]> {
    return artigosBase.map((artigo) => ({
        ...artigo,
        slug: slugify(artigo.title, {lower: true, strict: true}),
    }));
}

export async function getArtigoBySlug(slug: string): Promise<Artigo | undefined> {
    const artigos = await getArtigos();
    return artigos.find((artigo) => artigo.slug === slug);
}


