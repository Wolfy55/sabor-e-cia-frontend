# Sabor e cia café

Site da cafeteria e panificação Sabor e cia (Pouso Alegre, MG): cardápio digital com carrinho e pedido.
React + Vite (JavaScript), CSS Modules, react-router-dom, react-hook-form + zod.

## Rodar o site
```bash
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # versão de produção
npm run lint     # confere o código
```
Precisa do Node 20.19+ ou 22.12+.

## Backend (pedidos e tela da cozinha)
A API FastAPI fica na pasta `../backend/`. Consulte o README da raiz do projeto para iniciar os dois serviços.
No site, crie `.env` com `VITE_API_URL=http://127.0.0.1:8000` (veja `.env.example`) para conectar à API local. O pagamento online fica oculto por padrão; habilite `VITE_MERCADO_PAGO_HABILITADO=true` somente depois de configurar as credenciais e o webhook no backend.

## Onde editar o conteúdo (sem mexer em componentes)
- `src/services/produtoService.js`   carrega o cardápio pela API. Produtos e preços são cadastrados no backend.
- `src/data/contato.js`    endereço, horários, telefone, WhatsApp, Instagram e mapa
- `src/data/ambiente.js`   fotos e vídeo da página "Sobre nós" (arquivos em `public/ambiente/`)

## Estrutura de `src/`
- `pages/`       LandingPage (/), SobrePage (/sobre), CardapioPage (/cardapio), NotFoundPage
- `components/`  Header, LandingHero, Cardapio, CardProduto, BarraPedido, PainelCarrinho, PainelPagamento,
                 CardapioComPedido, Contato, Rodape, Modal, Button, Input, Card, PublicLayout
- `context/`     carrinho (CarrinhoContext, CarrinhoProvider, useCarrinho, CarrinhoStorage)
- `services/`    pedidoService.js (envia o pedido para a API do backend)
- `styles/`      tokens/ (cores, espaços, tipografia...) e CSS Modules de cada componente
