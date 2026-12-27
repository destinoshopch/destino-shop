const url = "https://shop-destinohub-ch-12soc.myshopify.com/api/2025-07/graphql.json";
const query = `
  query {
    daTerrinha: collection(handle: "da-terrinha") {
      products(first: 250) { edges { node { title handle } } }
    }
    frontpage: collection(handle: "frontpage") {
      products(first: 250) { edges { node { title handle } } }
    }
  }
`;
const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
const json = await res.json();
console.log(JSON.stringify(json.data, null, 2));