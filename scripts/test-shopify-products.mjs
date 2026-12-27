import fs from "fs";
import path from "path";

const envPath = path.join(process.cwd(), ".env.local");
let domain = "shop-destinohub-ch-12soc.myshopify.com";
let token = "";
let version = "2025-07";

if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key === "VITE_SHOPIFY_STORE_DOMAIN") domain = val;
    if (key === "VITE_SHOPIFY_STOREFRONT_TOKEN") token = val;
    if (key === "VITE_SHOPIFY_API_VERSION") version = val;
  }
}

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          title
          variants(first: 1) {
            edges {
              node {
                weight
                weightUnit
              }
            }
          }
        }
      }
    }
  }
`;

const url = `https://${domain}/api/${version}/graphql.json`;
console.log("URL:", url);
console.log("Token present:", Boolean(token));

const res = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": token,
  },
  body: JSON.stringify({ query: PRODUCTS_QUERY, variables: { first: 5 } }),
});

const data = await res.json();
console.log("HTTP", res.status);
if (data.errors) {
  console.log("ERRORS:", JSON.stringify(data.errors, null, 2));
} else {
  const edges = data?.data?.products?.edges ?? [];
  console.log("Product count:", edges.length);
  console.log("Sample:", edges.slice(0, 2).map((e) => e.node.title));
}