const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')

function paraNumero(texto) {
    if (texto === null || texto === undefined || texto === '') return null
    const valor = Number(String(texto).replace(/\./g, '').replace(',', '.'))
    return Number.isFinite(valor) ? valor : null
}

function montarCorpo(pedido) {
    return {
        cliente: { nome: pedido.cliente.nome, telefone: pedido.cliente.telefone },
        entrega: pedido.entrega,
        mesa: pedido.mesa,
        pagamento: pedido.pagamento,
        troco: pedido.pagamento === 'dinheiro' ? paraNumero(pedido.troco) : null,
        observacoes: pedido.observacoes || null,
        itens: pedido.itens.map(({ id, quantidade }) => ({ id, quantidade })),
        total_exibido: pedido.total,
    }
}

async function enviarPedido(pedido) {
    let resposta
    try {
        resposta = await fetch(`${API_URL}/pedidos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(montarCorpo(pedido)),
        })
    } catch {
        throw new Error('Não foi possível conectar. Verifique se o backend está rodando e tente novamente.')
    }

    if (!resposta.ok) {
        let mensagem = ''
        try {
            const dados = await resposta.json()
            mensagem = typeof dados.detail === 'string' ? dados.detail : ''
        } catch {
            // Usa a mensagem padrão quando a API não retorna JSON.
        }
        throw new Error(mensagem || 'Não conseguimos enviar o pedido. Tente de novo ou chame um atendente.')
    }

    return resposta.json()
}

export { enviarPedido }
