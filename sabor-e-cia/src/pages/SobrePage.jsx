import { Link } from 'react-router-dom'
import buttonStyles from '../styles/components/Button.module.css'
import { video, fotos } from '../data/ambiente'
import styles from '../styles/pages/SobrePage.module.css'

function SobrePage() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <h1 className={styles.titulo}>Sobre nós</h1>
                {/* TODO: revisar o texto com o cliente */}
                <p className={styles.texto}>
                    A Sabor e cia é uma cafeteria e panificação em Pouso Alegre, no Sul de Minas.
                    Há mais de 3 anos servimos pães, bolos, tortas, salgados e cafés num espaço
                    familiar e aconchegante.
                </p>
            </header>

            <section aria-labelledby='espaco-titulo'>
                <h2 id='espaco-titulo' className={styles.subtitulo}>Nosso espaço</h2>
                <p className={styles.texto}>
                    Um lugar para tomar um café, provar um doce e receber a família.
                </p>

                <div className={styles.grade}>
                    {video.visivel && (
                        <figure className={`${styles.midia} ${styles.midiaVideo}`}>
                            {video.src ? (
                                <video controls preload='none' poster={video.poster ?? undefined}>
                                    <source src={video.src} type='video/mp4' />
                                    Seu navegador não consegue reproduzir este vídeo.
                                </video>
                            ) : (
                                <div className={styles.vazia}>
                                    <span className={styles.play} aria-hidden='true' />
                                    <span>{video.legenda}</span>
                                </div>
                            )}
                        </figure>
                    )}

                    {fotos.filter((foto) => foto.visivel !== false).map((foto) => (
                        <figure key={foto.id} className={styles.midia}>
                            {foto.src ? (
                                <img src={foto.src} alt={foto.alt} loading='lazy' />
                            ) : (
                                <div className={styles.vazia}>{foto.legenda}</div>
                            )}
                        </figure>
                    ))}
                </div>
            </section>

            <div className={styles.chamada}>
                <Link to='/cardapio' className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}>
                    Ver cardápio
                </Link>
            </div>
        </div>
    )
}

export { SobrePage }
