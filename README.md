# Destino Shop

Loja online de produtos brasileiros na Suíça: [https://destinoshop.ch](https://destinoshop.ch).

O catálogo e o checkout usam a Shopify Storefront API. O pagamento acontece no checkout hospedado da Shopify. Não há conta de cliente nem checkout próprio neste projeto.

## Stack

- Vite, React, TypeScript, Tailwind CSS e shadcn/ui
- React Router, Zustand e TanStack Query
- Função serverless em `api/shopify` na Vercel

## Desenvolvimento

É preciso Node.js 18 ou superior.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Preencha `SHOPIFY_STOREFRONT_TOKEN` ou `VITE_SHOPIFY_STOREFRONT_TOKEN` em `.env.local` para carregar o catálogo completo. Sem token, a Storefront devolve só parte dos produtos.

O servidor local sobe em `http://localhost:8080`.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run preview` — pré-visualização do build
- `npm run lint` — ESLint

## Produção

O deploy previsto é na Vercel, com rewrite SPA em `vercel.json`. As variáveis de servidor (`SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_API_VERSION`) ficam só no ambiente da Vercel, nunca no bundle do cliente.
