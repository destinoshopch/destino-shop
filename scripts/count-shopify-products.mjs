const domain = "shop-destinohub-ch-12soc.myshopify.com";
const version = "2025-07";
const url = `https://${domain}/api/${version}/graphql.json`;

async function countProducts(queryFilter) {
  let total = 0;
  let cursor = null;
  for (let page = 0; page < 50; page++) {
    const q = `
      query ($cursor: String, $q: String) {
        products(first: 250, after: $cursor, query: $q) {
          pageInfo { hasNextPage endCursor }
          edges { node { title handle } }
        }
      }
    `;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, variables: { cursor, q: queryFilter ?? null } }),
    });
    const json = await res.json();
    if (json.errors) {
      console.error(queryFilter ?? "no filter", json.errors);
      return total;
    }
    const conn = json.data.products;
    total += conn.edges.length;
    if (!conn.pageInfo.hasNextPage) break;
    cursor = conn.pageInfo.endCursor;
  }
  return total;
}

const token = process.env.SHOPIFY_STOREFRONT_TOKEN?.trim();
const headers = { "Content-Type": "application/json" };
if (token) {
  headers["X-Shopify-Storefront-Access-Token"] = token;
  console.log("(com SHOPIFY_STOREFRONT_TOKEN no ambiente)");
} else {
  console.log("(sem token — catálogo limitado na Storefront API)");
}

// patch fetch headers for authenticated count
const origFetch = globalThis.fetch;
globalThis.fetch = (input, init = {}) =>
  origFetch(input, {
    ...init,
    headers: { ...headers, ...(init.headers || {}) },
  });

console.log("Sem filtro:", await countProducts(null));
console.log("status:active:", await countProducts("status:active"));
console.log("published_status:published:", await countProducts("published_status:published"));