const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')

const categorias = [
    { id: 'todos', nome: 'Todos' },
    { id: 'cafes', nome: 'Cafés' },
    { id: 'bolos', nome: 'Bolos' },
    { id: 'paes', nome: 'Pães' },
    { id: 'tortas', nome: 'Tortas e sobremesas' },
    { id: 'salgados', nome: 'Salgados' },
]

const slugsCategoria = {
    'cafés': 'cafes',
    'bolos': 'bolos',
    'pães': 'paes',
    'tortas e sobremesas': 'tortas',
    'salgados': 'salgados',
}

async function listarProdutos() {
    let resposta
    try {
        resposta = await fetch(`${API_URL}/products/?available=true`)
    } catch {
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
        categoria: slugsCategoria[String(produto.category_name ?? '').toLocaleLowerCase('pt-BR')] ?? 'todos',
        foto: produto.image ?? null,
    }))
}

export { categorias, listarProdutos }
