import { Artigo } from "@/app/types/types";
import Card from "../Card";
import styles from "./Grid.module.css"


type Props = {
    artigos: Artigo[],


}

const Grid = ({artigos} : Props) => {
    return(
        <section className={styles.grid}>
            {artigos.map(artigo => <Card key={artigo.id} artigo={artigo}></Card>)}
        </section>
    )
}

export default Grid;