import buttonStyles from "../styles/components/Button.module.css";
import { contato } from "../data/contato";
import styles from "../styles/components/Contato.module.css";

function Contato() {
  const linkMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contato.mapaBusca)}`;

  return (
    <section
      className={styles.contato}
      id="contato"
      aria-labelledby="contato-titulo"
    >
      <div className={styles.interno}>
        <h2 id="contato-titulo" className={styles.titulo}>
          Venha nos visitar
        </h2>

        <p className={styles.texto}>
          Estamos em Pouso Alegre. Passe por aqui ou fale com a gente.
        </p>

        <div className={styles.grade}>
          <div>
            <dl className={styles.dados}>
              <div className={styles.item}>
                <dt>Endereço</dt>
                <dd>{contato.endereco}</dd>
              </div>

              <div className={styles.item}>
                <dt>Horário de funcionamento</dt>
                <dd>
                  {contato.horarios.map((linha) => (
                    <span key={linha} className={styles.linha}>
                      {linha}
                    </span>
                  ))}
                </dd>
              </div>

              <div className={styles.item}>
                <dt>Telefone e WhatsApp</dt>
                <dd>
                  <a href={`tel:${contato.telefoneLink}`}>{contato.telefone}</a>
                </dd>
              </div>

              <div className={styles.item}>
                <dt>Redes sociais</dt>
                <dd>
                  <a
                    href={contato.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </dd>
              </div>
            </dl>

            <div className={styles.acoes}>
              <a
                className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
                href={`https://wa.me/${contato.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>

              <a
                className={`${buttonStyles.button} ${buttonStyles.ghost} ${buttonStyles.lg}`}
                href={linkMapa}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver no mapa
              </a>
            </div>
          </div>

          <div className={styles.mapa}>
            <iframe
              src={contato.mapaEmbedUrl}
              title="Mapa da localização da Sabor e Cia Café"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export { Contato };
