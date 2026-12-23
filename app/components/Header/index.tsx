import Link from "next/link"
import styles from "./Header.module.css"

const Header = () => {
    return (
        <div>
            <header className={styles.header}>
                <Link href="/" className={styles.header__logo}>
                    <h1 className={styles.header__logo}>BlogArtigos</h1>
                </Link>
            </header>
        </div >

    )
}
export default Header;