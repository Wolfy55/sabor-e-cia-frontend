import { Minus, Plus } from 'lucide-react'
import { Modal } from './Modal'
import { Button } from './Button'
import { useCarrinho } from '../context/useCarrinho'
import { formatarPreco } from '../utils/formatarPreco'
import styles from '../styles/components/PainelCarrinho.module.css'

function PainelCarrinho({ open, onClose, onContinuar }) {
    const { itens, quantidade, total, aumentar, diminuir, remover } = useCarrinho()
    const vazio = itens.length === 0

    return (
        <Modal open={open} onClose={onClose} title='Seu pedido'>
            {vazio ? (
                <p className={styles.vazio}>Seu carrinho está vazio. Volte ao cardápio e escolha seus itens.</p>
            ) : (
                <>
                    <ul className={styles.lista}>
                        {itens.map((item) => (
                            <li key={item.id} className={styles.item}>
                                <span className={styles.nome}>{item.nome}</span>
                                <span className={styles.preco}>{formatarPreco(item.preco * item.quantidade)}</span>

                                <div className={styles.quantidade}>
                                    <button
                                        type='button'
                                        className={styles.passo}
                                        aria-label={`Diminuir a quantidade de ${item.nome}`}
                                        onClick={() => diminuir(item.id)}
                                    >
                                        <Minus size={14} aria-hidden='true' />
                                    </button>
                                    <span aria-live='polite'>{item.quantidade}</span>
                                    <button
                                        type='button'
                                        className={styles.passo}
                                        aria-label={`Aumentar a quantidade de ${item.nome}`}
                                        onClick={() => aumentar(item.id)}
                                    >
                                        <Plus size={14} aria-hidden='true' />
                                    </button>
                                </div>

                                <button type='button' className={styles.remover} onClick={() => remover(item.id)}>
                                    Remover
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className={styles.totais}>
                        <div className={styles.linha}>
                            <span>Itens</span>
                            <span>{quantidade}</span>
                        </div>
                        <div className={`${styles.linha} ${styles.linhaFinal}`}>
                            <span>Total</span>
                            <span>{formatarPreco(total)}</span>
                        </div>
                    </div>
                </>
            )}

            <div className={styles.acoes}>
                <Button disabled={vazio} onClick={onContinuar}>Continuar para o pagamento</Button>
                <Button variant='ghost' onClick={onClose}>Continuar escolhendo</Button>
            </div>
        </Modal>
    )
}

export { PainelCarrinho }
