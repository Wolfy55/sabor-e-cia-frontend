import { LandingHero } from "../components/LandingHero";
import { Contato } from "../components/Contato";
import { useSearchParams } from "react-router-dom";
import styles from "../styles/pages/LandingPage.module.css";

function LandingPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const voltouDoPagamento = searchParams.get('pagamento') === 'retorno'

    function limparRetornoPagamento() {
        setSearchParams({}, { replace: true })
    }

    return (
      <>
        {voltouDoPagamento && (
          <section className={styles.retornoPagamento} role='status'>
            Retorno do Mercado Pago recebido. A equipe verificará a confirmação do pagamento. Se precisar, fale com a cafeteria.
            <button type='button' onClick={limparRetornoPagamento}>Fechar</button>
          </section>
        )}
        <LandingHero />
        <Contato />
      </>
    );
}

export { LandingPage };
