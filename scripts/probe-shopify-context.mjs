const domain = "shop-destinohub-ch-12soc.myshopify.com";
const version = "2025-07";
const url = `https://${domain}/api/${version}/graphql.json`;

async function gql(query) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  return res.json();
}

const ch = await gql(`
  query @inContext(country: CH) {
    products(first: 250) { edges { node { title } } }
  }
`);
console.log("inContext CH products:", ch.data?.products?.edges?.length, ch.errors?.[0]?.message);

const collections = await gql(`
  {
    collections(first: 20) {
      edges {
        node {
          title
          handle
          products(first: 250) { edges { node { title handle } } }
        }
      }
    }
  }
`);
if (collections.errors) {
  console.log("collections err", collections.errors);
} else {
  const edges = collections.data?.collections?.edges ?? [];
  const handles = new Set();
  let total = 0;
  for (const { node } of edges) {
    total += node.products.edges.length;
    for (const p of node.products.edges) handles.add(p.node.handle);
  }
  console.log("collections:", edges.length, "product refs:", total, "unique handles:", handles.size);
}

const shop = await gql(`{ shop { name primaryDomain { url } } }`);
console.log("shop:", shop.data?.shop);