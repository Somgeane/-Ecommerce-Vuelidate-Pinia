# E-commerce PrimeVue & Tailwind

Projeto desenvolvido como atividade prática do Curso TIC-HUB 12 | Programação Fullstack 2026.

## Objetivo

Desenvolver uma aplicação de e-commerce utilizando Vue 3, TypeScript, PrimeVue, Tailwind CSS e Vue Router, aplicando conceitos de componentização, tipagem forte, reatividade, navegação entre páginas e proteção de rotas.

## Funcionalidades

- Listagem de produtos
- Carrinho de compras
- Detalhes do produto
- Checkout
- Navegação com Vue Router
- Menu de navegação com PrimeVue
- Área administrativa
- Rotas protegidas por autenticação
- Controle de acesso por perfil (ADMIN)
- Interface responsiva com Tailwind CSS

## Tecnologias Utilizadas

- Vue 3
- TypeScript
- Vue Router
- PrimeVue
- Tailwind CSS
- Vite

## Estrutura do Projeto

- HomeView.vue: vitrine de produtos.
- ProductDetailsView.vue: detalhes do produto.
- CheckoutView.vue: finalização da compra.
- ConsumerLayout.vue: layout da área do consumidor.
- AdminLayout.vue: layout da área administrativa.
- Product.ts: interface do produto.
- Category.ts: interface da categoria.
- CartItem.ts: interface dos itens do carrinho.
- Cart.ts: lógica do carrinho.
- router/index.ts: configuração das rotas e guards.

## Como Executar

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

## Autor

Somgeane Sombra

Atividade desenvolvida para o Curso TIC-HUB 12 | Programação Fullstack 2026.