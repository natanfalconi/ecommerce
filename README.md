# Ecommerce storefront

Protótipo visual de ecommerce feito com Next.js, React, TypeScript e Tailwind CSS. O carrinho usa armazenamento local do navegador; não há API, banco de dados ou checkout conectado.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Rotas

- `/` — vitrine inicial
- `/categoria/[slug]` — listagem de produtos por categoria
- `/produto/[slug]` — detalhes do produto
- `/carrinho` — carrinho local

As fotos são servidas pelo Unsplash e otimizadas pelo componente de imagem do Next.js.
