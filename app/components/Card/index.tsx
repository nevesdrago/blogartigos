import { Artigo } from "@/app/types/types";
import styles from "./Card.module.css"
import Link from "next/link";
type Props = {
    artigo: Artigo
}

const Card = ({ artigo }: Props) => {
    const { slug, id, title, description, imagem, date, author } = artigo;
    return (
        <div className={styles.card}>
            <Link href={`/artigos/${slug}`}>
                <img className={styles.card__poster} src={imagem} alt={`Poster do artigo ${artigo}`} width={300} height={200} />
                <div className={styles.card__info}>
                    <h3 className={styles.card__title}>{title}</h3>
                    <h4 className={styles.card__title}>{author}</h4>
                    <p className={styles.card__description}>{description}</p>
                    <p className={styles.card__description}>{date}</p>
                </div>
            </Link>
        </div>
    )
}

export default Card;