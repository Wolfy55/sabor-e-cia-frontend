import { useState } from 'react'
import { Cardapio } from './Cardapio'
import { BarraPedido } from './BarraPedido'
import { PainelCarrinho } from './PainelCarrinho'
import { PainelPagamento } from './PainelPagamento'

// Junta o cardápio, a barra do pedido e os dois painéis (carrinho e pagamento).
// Use UMA vez por página (o id "cardapio" não pode se repetir).
function CardapioComPedido() {
    // Qual painel está aberto: null (nenhum), 'carrinho' ou 'pagamento'
    const [painel, setPainel] = useState(null)

    return (
        <>
            <Cardapio />
            <BarraPedido onAbrir={() => setPainel('carrinho')} />
            <PainelCarrinho
                open={painel === 'carrinho'}
                onClose={() => setPainel(null)}
                onContinuar={() => setPainel('pagamento')}
            />
            <PainelPagamento
                open={painel === 'pagamento'}
                onClose={() => setPainel(null)}
                onVoltar={() => setPainel('carrinho')}
            />
        </>
    )
}

export { CardapioComPedido }
