import { API_URL } from './api'

function normalizarNome(nome) {
    return String(nome ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLocaleLowerCase('pt-BR')
}

function obterFotoPadraoProduto(nome) {
    const nomeNormalizado = normalizarNome(nome)
    if (nomeNormalizado.includes('cappuccino')) return '/produtos/cappuccino.jpg'
    if (nomeNormalizado.includes('torta de limao')) return '/produtos/torta-limao.jpg'
    return null
}

async function buscarComTimeout(url) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 10000)
    try {
        return await fetch(url, { signal: controller.signal })
    } finally {
        window.clearTimeout(timeout)
    }
}

async function listarProdutos() {
    let resposta
    try {
        resposta = await buscarComTimeout(`${API_URL}/products/?available=true`)
    } catch (erro) {
        if (erro.name === 'AbortError') {
            throw new Error('A API demorou para responder. Confira se o backend está rodando e tente novamente.')
        }
        throw new Error('Não foi possível conectar ao cardápio. Confira se o backend está rodando.')
    }

    if (!resposta.ok) {
        throw new Error('Não foi possível carregar os produtos. Tente novamente.')
    }

    const dados = await resposta.json()
    return dados.map((produto) => ({
        id: produto.id,
        nome: produto.name,
        descricao: produto.description ?? '',
        preco: Number(produto.price),
        categoria: String(produto.category_id),
        foto: produto.image || obterFotoPadraoProduto(produto.name),
    }))
}

async function listarCategorias() {
    let resposta
    try {
        resposta = await buscarComTimeout(`${API_URL}/categories/`)
    } catch (erro) {
        if (erro.name === 'AbortError') {
            throw new Error('A API demorou para responder. Confira se o backend está rodando e tente novamente.')
        }
        throw new Error('Não foi possível conectar às categorias. Confira se o backend está rodando.')
    }

    if (!resposta.ok) {
        throw new Error('Não foi possível carregar as categorias. Tente novamente.')
    }

    const dados = await resposta.json()
    return dados.map((categoria) => ({
        id: String(categoria.id),
        nome: categoria.name,
    }))
}

export { listarCategorias, listarProdutos, obterFotoPadraoProduto }
