const CHAVE = 'sabor-e-cia:carrinho'

// Aceita só itens com o formato certo, para um dado antigo ou estragado não quebrar o site.
function itemValido(item){
    return item
        && Number.isInteger(item.id) && item.id > 0
        && typeof item.nome === 'string'
        && typeof item.preco === 'number'
        && Number.isInteger(item.quantidade)
        && item.quantidade > 0
}

function lerCarrinhoSalvo(){
    try{
        const texto = localStorage.getItem(CHAVE)
        if(!texto) return []

        const dados = JSON.parse(texto)
        return Array.isArray(dados) ? dados.filter(itemValido) : []
    } catch {
        return []
    }
}

function salvarCarrinho(itens){
    try{
        localStorage.setItem(CHAVE, JSON.stringify(itens))
    } catch {
        // sem espaço ou bloqueado pelo navegador: o carrinho continua funcionando, só não é guardado
    }
}

export { lerCarrinhoSalvo, salvarCarrinho }
