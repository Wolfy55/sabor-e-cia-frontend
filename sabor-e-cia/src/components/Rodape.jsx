import { Link } from 'react-router-dom'
import { contato } from '../data/contato'
import styles from '../styles/components/Rodape.module.css'

function Rodape() {
    return (
        <footer className={styles.rodape}>
            <span className={styles.marca}>Sabor e cia café</span>
            <nav className={styles.nav} aria-label='Rodapé'>
                <Link to='/' className={styles.link}>Início</Link>
                <Link to='/cardapio' className={styles.link}>Cardápio</Link>
                <Link to='/sobre' className={styles.link}>Sobre nós</Link>
                <Link to='/#contato' className={styles.link}>Contato</Link>
                <a href={contato.instagram} className={styles.link} target='_blank' rel='noopener noreferrer'>Instagram</a>
            </nav>
            <p className={styles.texto}>Cafeteria e panificação em Pouso Alegre, MG</p>
        </footer>
    )
}

export { Rodape }
