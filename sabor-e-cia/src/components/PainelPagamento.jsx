import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from './Modal'
import { Button } from './Button'
import { Input } from './Input'
import { useCarrinho } from '../context/useCarrinho'
import { formatarPreco } from '../utils/formatarPreco'
import { enviarPedido } from '../services/pedidoService'
import styles from '../styles/components/PainelPagamento.module.css'

const valoresIniciais = {
    nome: '',
    telefone: '',
    entrega: 'mesa',
    mesa: '',
    pagamento: 'pix',
    troco: '',
    observacoes: '',
}

// "50,00" -> 50 | "1.250,50" -> 1250.5
function paraNumero(texto) {
    return parseFloat(texto.replace(/\./g, '').replace(',', '.'))
}

// O esquema precisa do total do pedido para validar o troco, por isso é uma função.
function criarEsquema(total) {
    return z
        .object({
            nome: z.string().trim().min(2, 'Informe seu nome.'),
            telefone: z.string().refine((valor) => {
                const digitos = valor.replace(/\D/g, '')
                return digitos.length === 10 || digitos.length === 11
            }, 'Informe o WhatsApp com DDD.'),
            entrega: z.enum(['mesa', 'balcao']),
            mesa: z.string().trim(),
            pagamento: z.enum(['pix', 'credito', 'debito', 'dinheiro']),
            troco: z.string().trim(),
            observacoes: z.string().trim(),
        })
        // Regras que dependem de mais de um campo
        .superRefine((dados, ctx) => {
            if (dados.entrega === 'mesa' && !dados.mesa) {
                ctx.addIssue({ code: 'custom', path: ['mesa'], message: 'Informe o número da mesa.' })
            }
            if (dados.pagamento === 'dinheiro' && dados.troco) {
                const valor = paraNumero(dados.troco)
                if (Number.isNaN(valor) || valor < total) {
                    ctx.addIssue({
                        code: 'custom',
                        path: ['troco'],
                        message: 'O valor do troco deve ser maior ou igual ao total.',
                    })
                }
            }
        })
}

function PainelPagamento({ open, onClose, onVoltar }) {
    const { itens, total, limpar } = useCarrinho()
    const [enviado, setEnviado] = useState(false)
    const [numeroPedido, setNumeroPedido] = useState(null)
    const [mensagemConfirmacao, setMensagemConfirmacao] = useState('')
    const [erroEnvio, setErroEnvio] = useState('')

    const resolver = useMemo(() => zodResolver(criarEsquema(total)), [total])

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors, isSubmitting },
    } = useForm({ resolver, defaultValues: valoresIniciais })

    // useWatch observa um campo e redesenha só quando ele muda
    const entrega = useWatch({ control, name: 'entrega' })
    const pagamento = useWatch({ control, name: 'pagamento' })

    async function aoEnviar(dados) {
        setErroEnvio('')
        const pedido = {
            cliente: { nome: dados.nome, telefone: dados.telefone },
            entrega: dados.entrega,
            mesa: dados.entrega === 'mesa' ? dados.mesa : null,
            pagamento: dados.pagamento,
            troco: dados.pagamento === 'dinheiro' && dados.troco ? dados.troco : null,
            observacoes: dados.observacoes,
            itens: itens.map(({ id, nome, preco, quantidade }) => ({ id, nome, preco, quantidade })),
            total,
            criadoEm: new Date().toISOString(),
        }

        try {
            const resposta = await enviarPedido(pedido)
            limpar()
            setNumeroPedido(resposta?.numero ?? null)
            setMensagemConfirmacao(resposta?.mensagem ?? 'Pedido registrado com sucesso.')
            setEnviado(true)
        } catch (erro) {
            setErroEnvio(erro.message || 'Não conseguimos enviar o pedido. Tente de novo ou chame um atendente.')
        }
    }

    function fechar() {
        if (enviado) {
            reset()
            setEnviado(false)
            setNumeroPedido(null)
            setMensagemConfirmacao('')
        }
        onClose()
    }

    if (enviado) {
        return (
            <Modal open={open} onClose={fechar} title='Pedido enviado'>
                <p className={styles.confirmacao} role='status'>
                    {numeroPedido ? `Pedido nº ${numeroPedido} registrado!` : 'Pedido registrado!'} Seu pedido foi salvo para demonstração.
                    {mensagemConfirmacao && <span> {mensagemConfirmacao}</span>}
                </p>
                <Button onClick={fechar}>Voltar ao cardápio</Button>
            </Modal>
        )
    }

    return (
        <Modal open={open} onClose={fechar} title='Finalizar pedido' size='lg'>
            <form className={styles.form} onSubmit={handleSubmit(aoEnviar)} noValidate>
                <div className={styles.resumo}>
                    <h3 className={styles.resumoTitulo}>Resumo</h3>
                    <ul className={styles.resumoLista}>
                        {itens.map((item) => (
                            <li key={item.id}>
                                <span>{item.quantidade}x {item.nome}</span>
                                <span>{formatarPreco(item.preco * item.quantidade)}</span>
                            </li>
                        ))}
                    </ul>
                    <div className={styles.resumoTotal}>
                        <span>Total</span>
                        <span>{formatarPreco(total)}</span>
                    </div>
                </div>

                <Input id='nome' label='Seu nome' autoComplete='name' error={errors.nome?.message} {...register('nome')} />
                <Input
                    id='telefone'
                    label='WhatsApp'
                    type='tel'
                    inputMode='tel'
                    autoComplete='tel'
                    placeholder='(35) 90000-0000'
                    error={errors.telefone?.message}
                    {...register('telefone')}
                />

                <fieldset className={styles.grupo}>
                    <legend>Como você quer receber?</legend>
                    <label className={styles.opcao}>
                        <input type='radio' value='mesa' {...register('entrega')} /> Vou consumir na mesa
                    </label>
                    <label className={styles.opcao}>
                        <input type='radio' value='balcao' {...register('entrega')} /> Retirar no balcão
                    </label>
                </fieldset>

                {entrega === 'mesa' && (
                    <Input id='mesa' label='Número da mesa' inputMode='numeric' error={errors.mesa?.message} {...register('mesa')} />
                )}

                <fieldset className={styles.grupo}>
                    <legend>Forma de pagamento</legend>
                    {/* TODO: confirmar com o cliente quais formas ele aceita */}
                    <label className={styles.opcao}>
                        <input type='radio' value='pix' {...register('pagamento')} /> Pix
                    </label>
                    <label className={styles.opcao}>
                        <input type='radio' value='credito' {...register('pagamento')} /> Cartão de crédito
                    </label>
                    <label className={styles.opcao}>
                        <input type='radio' value='debito' {...register('pagamento')} /> Cartão de débito
                    </label>
                    <label className={styles.opcao}>
                        <input type='radio' value='dinheiro' {...register('pagamento')} /> Dinheiro
                    </label>
                </fieldset>

                <p className={styles.avisoPagamento} role='note'>
                    Esta é uma demonstração: a forma escolhida será anotada no pedido, mas nenhum pagamento será processado pelo site.
                </p>

                {pagamento === 'dinheiro' && (
                    <Input
                        id='troco'
                        label='Troco para quanto? (opcional)'
                        inputMode='decimal'
                        placeholder='Ex.: 50,00'
                        error={errors.troco?.message}
                        {...register('troco')}
                    />
                )}

                <div className={styles.campo}>
                    <label htmlFor='observacoes' className={styles.rotulo}>Observações (opcional)</label>
                    <textarea
                        id='observacoes'
                        className={styles.textarea}
                        placeholder='Ex.: sem açúcar, cortar o bolo ao meio'
                        {...register('observacoes')}
                    />
                </div>

                {erroEnvio && <p className={styles.erro} role='alert'>{erroEnvio}</p>}

                <div className={styles.acoes}>
                    <Button type='submit' disabled={isSubmitting || itens.length === 0}>Confirmar pedido</Button>
                    <Button variant='ghost' onClick={onVoltar}>Voltar ao carrinho</Button>
                </div>
            </form>
        </Modal>
    )
}

export { PainelPagamento }
