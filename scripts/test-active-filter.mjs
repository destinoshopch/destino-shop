const url = "https://shop-destinohub-ch-12soc.myshopify.com/api/2025-07/graphql.json";

async function count(query) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  if (json.errors) return `ERR: ${json.errors[0].message}`;
  return json.data.products.edges.length;
}

console.log("no filter", await count("{ products(first:250) { edges { node { title }}} }"));
console.log("status:active", await count('{ products(first:250, query: "status:active") { edges { node { title }}} }'));