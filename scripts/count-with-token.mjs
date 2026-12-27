const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
if (!token) {
  console.error("Set SHOPIFY_STOREFRONT_TOKEN");
  process.exit(1);
}

const url = "https://shop-destinohub-ch-12soc.myshopify.com/api/2025-07/graphql.json";

async function countProducts({ queryFilter, inContext }) {
  let total = 0;
  let cursor = null;

  const gql = inContext
    ? `query GetProducts($first: Int!, $after: String, $query: String) {
        @inContext(country: CH) {
          products(first: $first, after: $after, query: $query) {
            pageInfo { hasNextPage endCursor }
            edges { node { title handle } }
          }
        }
      }`
    : `query GetProducts($first: Int!, $after: String, $query: String) {
        products(first: $first, after: $after, query: $query) {
          pageInfo { hasNextPage endCursor }
          edges { node { title handle } }
        }
      }`;

  for (let page = 0; page < 50; page++) {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({
        query: gql,
        variables: { first: 250, after: cursor, query: queryFilter ?? null },
      }),
    });
    const json = await res.json();
    if (json.errors?.length) {
      console.error("GraphQL error:", json.errors.map((e) => e.message).join("; "));
      return total;
    }

    const connection = inContext
      ? json.data?.products ?? Object.values(json.data ?? {})[0]?.products
      : json.data?.products;

    if (!connection?.edges) {
      console.error("Unexpected shape:", JSON.stringify(json.data).slice(0, 300));
      return total;
    }

    total += connection.edges.length;
    if (!connection.pageInfo.hasNextPage) break;
    cursor = connection.pageInfo.endCursor;
  }

  return total;
}

const label = (q, ch) => `${q ?? "sem filtro"}${ch ? " @inContext(CH)" : ""}`;
console.log(label(null, false), await countProducts({ queryFilter: null, inContext: false }));
console.log(label(null, true), await countProducts({ queryFilter: null, inContext: true }));
console.log(label("status:active", false), await countProducts({ queryFilter: "status:active", inContext: false }));