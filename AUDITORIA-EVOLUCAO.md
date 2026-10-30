# Auditoria e evolução — Destino Shop

Data: 29 de outubro de 2026.

O projeto não é um repositório Git. Nada foi descartado. A stack não foi trocada.

## Stack identificada

- Vite 5, React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix).
- Rotas com React Router em `src/App.tsx`.
- Estado do carrinho com Zustand, persistido em `localStorage`.
- Catálogo e checkout pela Shopify Storefront API (`shop-destinohub-ch-12soc.myshopify.com`), moeda CHF.
- Tradução de interface já existente em `src/lib/translations.ts` e `src/lib/pageTranslations.ts` (de, fr, it, en, pt, es). Alemão continua o padrão.
- Tradução automática de títulos de produto via função Supabase `translate`. Sem `.env`, o cliente Supabase não é criado e os títulos permanecem no idioma original do catálogo.
- Não há login, conta de cliente nem checkout próprio. O pagamento acontece no checkout hospedado da Shopify.

## Estrutura

- Páginas: início, loja, produto, sobre, contato, envio, devolução, privacidade, termos, FAQ, Foods e link na bio.
- Componentes de loja: header, footer, card, carrinho, ações flutuantes.
- Integrações: `src/lib/shopify.ts`, `src/integrations/supabase`, `src/stores/cartStore.ts`.

## Problemas encontrados

- A loja abria em branco sem `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`, porque o cliente Supabase era criado na importação do módulo.
- O cabeçalho não tinha busca. O menu de categorias estava definido e não era usado.
- Havia dois seletores de idioma, identificados só por bandeira, e a troca recarregava a página.
- A home listava categorias mesmo sem produto e repetia carrosséis. Uma seção filtrava tags que não batem com o catálogo.
- A newsletter mostrava sucesso sem enviar o e-mail a lugar nenhum.
- A ordenação “mais vendidos” e “novidades” não tinha dados de venda nem data. A função que mandava esgotados para o fim embaralhava a lista e desfazia a ordenação por preço.
- O preço máximo padrão de CHF 1000 podia esconder produtos mais caros.
- O detalhe do produto exibia um trecho do ID da Shopify como se fosse SKU.
- Preços usavam `toFixed(2)` em vez da formatação suíça.
- Botões fantasma e com contorno ficavam vermelhos no hover, porque a cor de acento é o vermelho da marca.
- Imagens da Foods pesam mais de 1 MB cada. O logo pesa cerca de 300 KB. O banner desktop pesa cerca de 389 KB.

## Melhorias implementadas

- Cliente Supabase só é criado quando as duas variáveis existem. A tradução automática falha em silêncio e mantém o texto original.
- Cabeçalho fixo com logo, busca, idioma (código e nome), carrinho com quantidade e menu mobile. Categorias do menu vêm só dos grupos que têm produto.
- Idioma persiste, não recarrega a página e atualiza `lang` do HTML, o título e o canonical.
- Textos novos ficam em `src/lib/uiCopy.ts` (de, fr, it, en, pt, es). Os textos antigos continuam nos arquivos de tradução existentes.
- Categorias ativas, conferidas no catálogo real: Lebensmittel, Süssigkeiten, Getränke, Körperpflege e Kunst & Dekoration. Parfümerie, Körper & Bad e Schmuck & Accessoires existem no mapa, mas não aparecem enquanto não houver produto com as tags correspondentes.
- Home reorganizada: hero, categorias reais, benefícios já escritos pela loja (sem emoji no título), produtos disponíveis e um bloco de contato. A newsletter falsa foi removida.
- Loja: filtros só com tags que existem, busca por `q`, categoria por `group`, ordenação por catálogo, nome e preço, “mostrar mais” de 24 em 24, estado vazio e erro com nova tentativa.
- Cards com proporção quadrada, preço em CHF e preço comparado só quando o valor da Shopify é maior que zero e maior que o preço atual.
- Carrinho formata o mesmo valor da variante. Checkout continua na Shopify.
- Detalhe do produto ganhou dados estruturados com nome, imagem, preço e disponibilidade reais. O SKU inventado saiu.
- Rotas em lazy loading. `prefers-reduced-motion` e foco visível no CSS. Sitemap estático das páginas institucionais em `public/sitemap.xml`.
- Hover dos botões fantasma e com contorno voltou ao bege da marca.

## Páginas alteradas

`Index`, `Products`, `ProductDetail`, `App`. As páginas legais, Sobre, Contato, Foods e Link na bio continuam com o conteúdo que já tinham.

## Componentes e módulos

- Alterados: `Header`, `HeaderLanguageSelector`, `ProductCard`, `CartDrawer`, `FloatingActions`, `DocumentMeta` (novo), `button`, `index.css`.
- Novos módulos: `src/lib/catalog.ts`, `src/lib/money.ts`, `src/lib/uiCopy.ts`.
- O seletor flutuante de idioma saiu da árvore. O botão de WhatsApp e o atalho do carrinho permanecem.

## Internacionalização

A solução existente (Zustand + dicionários) foi mantida, porque já cobre os seis idiomas e as páginas legais. O padrão segue alemão, em `useLanguageStore`. Trocar o idioma não muda a URL. URLs por idioma e `hreflang` não foram criados, para não duplicar as rotas atuais.

## Categorias configuradas

Mapeadas para as tags já cadastradas na Shopify, em `src/lib/catalog.ts`. Só entram na interface quando a contagem é maior que zero. Produtos não foram criados, apagados nem reprecificados.

## Responsividade

O menu inferior a `lg` concentra busca, categorias e idioma. Os botões de quantidade do carrinho e o de adicionar no card passaram a ter área de toque de 44 px. Na viewport usada no teste não houve rolagem horizontal.

## Performance

Rotas separadas no build. Imagens de produto com `loading="lazy"`. O hero usa `picture` para não baixar os dois banners. Não houve medição Lighthouse. As fotos da página Foods e o logo continuam pesados; comprimi-los mudaria os arquivos de imagem e ficou pendente.

## SEO

Título por rota, `lang`, canonical apontando para `https://destinoshop.ch` mais o caminho, `robots.txt` com o sitemap e JSON-LD de produto sem avaliações inventadas. O sitemap não lista cada produto, porque os handles vêm da Shopify em tempo de execução.

## Testes executados

- `npx tsc --noEmit`: passou, sem erros.
- `npm run build`: passou em 29,88 s (Vite 5.4.19).
- Não há suíte de testes nem Playwright no projeto. Nada foi instalado.
- No navegador, em `http://127.0.0.1:8080/`:
  - A home carregou em alemão, com as cinco categorias que têm produto.
  - Adicionar “Farinha de Milho Flocão Yoki” gravou 1 item a CHF 4.57, o mesmo preço do card, e o contador do carrinho foi para 1.
  - Lebensmittel abriu `/produtos?group=lebensmittel` com 28 produtos.
  - A troca para português manteve a URL, mudou o título para “Loja | Destino Shop”, os botões e o preço para o formato `4,57 CHF`. O idioma foi devolvido ao alemão no `localStorage` ao fim do teste.

## Resultado do build

Sucesso. O CSS final tem 77,46 kB (12,88 kB gzip). O JS principal tem 401,69 kB (130,32 kB gzip). Aviso do Vite: a base `caniuse-lite` está desatualizada. Não rodei `npx update-browserslist-db`.

## Pendências

- Criar `destinoshop/.env` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` para a tradução automática de títulos voltar a funcionar. O projeto Supabase indicado em `supabase/config.toml` é `ppcymfdtducobxzjmeqs`.
- Algumas subcategorias ainda caem no texto original quando a chave não existe no idioma (exemplo visto: “Fermentos” no filtro em alemão).
- Páginas legais e a Foods não foram reescritas. A link na bio segue em português fixo e não tem o cabeçalho da loja.
- URLs localizadas, `hreflang` e sitemap de produtos dependem de uma decisão de indexação.
- Imagens grandes da Foods, do logo e do hero não foram recomprimidas.
- O checkout, impostos e regras de frete continuam os da Shopify. Os textos de TWINT, PostFinance, Visa, Mastercard e “3–5 dias úteis em toda a Suíça” já estavam no projeto e foram mantidos.
- `npm audit` havia apontado 24 vulnerabilidades na instalação. Não foi aplicado `npm audit fix`.
- Não há testes automatizados no repositório.

## Dependências externas

Shopify Storefront (catálogo e checkout), Supabase (só tradução, se configurada), WhatsApp `+41 76 627 71 77`, Instagram e o e-mail já publicados no rodapé.

## O que precisa da sua intervenção

- Colar a URL e a chave publicável do Supabase no `.env`, se quiser a tradução automática.
- Confirmar se Parfümerie, Körper & Bad e Schmuck devem aparecer: hoje não há produtos com essas tags.
- Autorizar qualquer mudança de preço, frete ou texto legal. Nada disso foi alterado.
