// Categorias das abas. A chave "todos" mostra tudo.
const categorias = [
    { id: 'todos', nome: 'Todos' },
    { id: 'cafes', nome: 'Cafés' },
    { id: 'bolos', nome: 'Bolos' },
    { id: 'paes', nome: 'Pães' },
    { id: 'tortas', nome: 'Tortas e sobremesas' },
    { id: 'salgados', nome: 'Salgados' },
]

// Preço sempre como número (18, 12.5), nunca como texto.
// TODO: trocar pelos itens, descrições e preços reais do cliente.
// TODO: quando tiver as fotos, importar cada uma ou guardar o caminho em "foto" (ex.: '/assets/torta-pistache.jpg').
// Os 3 primeiros vêm do protótipo. Os marcados com EXEMPLO são só para o filtro ter o que mostrar:
// TODO: trocar ou apagar os exemplos antes de publicar (nomes, descrições e preços reais do cliente).
const produtos = [
    {
        id: 'torta-pistache',
        nome: 'Torta de Pistache',
        descricao: 'Torta cremosa de pistache, com massa crocante e recheio macio.',
        preco: 18,
        categoria: 'tortas',
        foto: null,
    },
    {
        id: 'torta-limao',
        nome: 'Torta de Limão',
        descricao: 'Torta de limão com massa crocante e recheio cremoso, na medida certa.',
        preco: 18,
        categoria: 'tortas',
        foto: null,
    },
    {
        id: 'pao-cebola',
        nome: 'Pão de cebola',
        descricao: 'Pão saborizado de cebola.',
        preco: 18,
        categoria: 'paes',
        foto: null,
    },
    // EXEMPLO
    {
        id: 'cafe-expresso',
        nome: 'Café expresso',
        descricao: 'Café encorpado, servido na hora.',
        preco: 6,
        categoria: 'cafes',
        foto: null,
    },
    // EXEMPLO
    {
        id: 'cappuccino',
        nome: 'Cappuccino',
        descricao: 'Café com leite vaporizado e espuma cremosa.',
        preco: 10,
        categoria: 'cafes',
        foto: null,
    },
    // EXEMPLO
    {
        id: 'bolo-cenoura',
        nome: 'Bolo de cenoura',
        descricao: 'Fatia de bolo fofinho com cobertura de chocolate.',
        preco: 9,
        categoria: 'bolos',
        foto: null,
    },
    // EXEMPLO
    {
        id: 'coxinha',
        nome: 'Coxinha',
        descricao: 'Salgado de frango com massa macia, frito na hora.',
        preco: 7,
        categoria: 'salgados',
        foto: null,
    },
]

export { categorias, produtos }
