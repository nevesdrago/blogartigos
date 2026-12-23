import { getArtigos, getArtigoBySlug } from "@/app/lib/lib";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./DetalheArtigo.module.css"

type Props = {
    params: Promise<{
        slug: string;

    }>;
};


export async function generateStaticParams() {
    const artigos = await getArtigos();
    return artigos.map((artigo) => ({
        slug: artigo.slug
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const {slug} = await params;

    const details = await getArtigoBySlug(slug);

    if (!details) {
        return {
            title: "Artigo não encontrado | BlogArtigos",
            description: "O artigo solicitado não existe."
        };
    }
    
    return{
        title: `${details.title} | BlogArtigos`,
        description: details.description
    };
}

const DetalheArtigo = async ({ params }: Props) => {
    const { slug } = await params;

    const details = await getArtigoBySlug(slug);

    if (!details)
        return notFound();

    const { title, imagem, description, author, date, content } = details;
    return (
        <>
            <div className={styles.detalhes}>
                <div className={styles.detalhes__container}>
                    <Link className={styles.detalhes__voltar} href="/">Voltar</Link>
                    <section>
                        <figure>
                            <img src={imagem} alt={`Poster do artigo: ${title}`} />
                        </figure>
                        <article className={styles.detalhes__info}>
                            <h1>Título: {title}</h1>
                            <h3>Autor: {author}</h3>
                            <p>Descrição: {description}</p>
                            <p>Data de publicação: {date}</p>
                            <p>Conteúdo: {content}</p>
                        </article>
                    </section>
                </div>
            </div>
        </>
    )
}

export default DetalheArtigo;