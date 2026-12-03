import { useEffect, useReducer } from "react";
import { CarrinhoContext } from "./CarrinhoContext";
import { lerCarrinhoSalvo, salvarCarrinho } from "./CarrinhoStorage";

function carrinhoReducer(itens, acao){
    switch(acao.tipo){
        case 'adicionar': {
            const produto = acao.produto

            const jaExiste = itens.some((item) => item.id === produto.id)

            if(jaExiste){
                return itens.map((item) =>
                    item.id === produto.id
                    ? { ...item, quantidade: item.quantidade + 1} : item
                )
            }


            return [
                ...itens,
                { id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1 },
            ]
        }

        case 'aumentar':
            return itens.map((item) =>
                item.id === acao.id
                ? { ...item, quantidade: item.quantidade + 1 } : item
            )

        case 'diminuir':
            return itens
            .map((item) =>
                item.id === acao.id
                ? { ...item, quantidade: item.quantidade - 1 } : item
            )
            .filter((item) => item.quantidade > 0)

        case 'remover':
            return itens.filter((item) => item.id !== acao.id)

        case 'limpar':
            return []

        default:
            return itens
    }
}

function CarrinhoProvider({ children }){
    const [itens, dispatch] = useReducer(carrinhoReducer, undefined, lerCarrinhoSalvo)

    const quantidade = itens.reduce((acumulado, item) => acumulado + item.quantidade, 0)
    const total = itens.reduce((acumulado, item) => acumulado + item.preco * item.quantidade, 0)

    // Guarda o carrinho no navegador toda vez que os itens mudam (sobrevive a recarregar a página)
    useEffect(() => {
        salvarCarrinho(itens)
    }, [itens])

    const value = {
        itens,
        quantidade,
        total,
        adicionar: (produto) => dispatch({ tipo: 'adicionar', produto }),
        aumentar: (id) => dispatch({ tipo: 'aumentar', id }),
        diminuir: (id) => dispatch({ tipo: 'diminuir', id }),
        remover: (id) => dispatch({ tipo: 'remover', id }),
        limpar: () => dispatch({ tipo: 'limpar' }),
    }

    return <CarrinhoContext.Provider value={value}>{children}</CarrinhoContext.Provider>
}

export { CarrinhoProvider }
