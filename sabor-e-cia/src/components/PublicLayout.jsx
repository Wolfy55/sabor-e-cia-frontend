import { Outlet, ScrollRestoration } from "react-router-dom";
import { Header } from "./Header";
import { Rodape } from "./Rodape";
import styles from '../styles/components/PublicLayout.module.css'
function PublicLayout() {
  return (
    <div className={styles.shell}>
      <a href="#conteudo-principal" className={styles.skipLink}>
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo-principal" tabIndex={-1} className={styles.content}>
        <Outlet />
      </main>
      <Rodape />
      <ScrollRestoration />
    </div>
  );
}
export { PublicLayout };
