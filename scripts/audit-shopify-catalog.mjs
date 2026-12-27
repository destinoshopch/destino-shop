import fs from "fs";
import path from "path";

const envPath = path.join(process.cwd(), ".env.local");
let domain = "shop-destinohub-ch-12soc.myshopify.com";
let version = "2025-07";
let token = "";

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
    if (key === "VITE_SHOPIFY_API_VERSION") version = val;
    if (key === "SHOPIFY_STOREFRONT_TOKEN" || key === "VITE_SHOPIFY_STOREFRONT_TOKEN") token = val;
  }
}

const PAGE = `
  query ($cursor: String) {
    products(first: 250, after: $cursor) {
      pageInfo { hasNextPage endCursor }
      edges {
        node {
          title
          productType
          tags
        }
      }
    }
  }
`;

const url = `https://${domain}/api/${version}/graphql.json`;
const headers = { "Content-Type": "application/json" };
if (token) headers["X-Shopify-Storefront-Access-Token"] = token;

const types = new Map();
const tags = new Map();
let total = 0;
let cursor = null;

for (let page = 0; page < 20; page++) {
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: PAGE, variables: { cursor } }),
  });
  const json = await res.json();
  if (json.errors) {
    console.error(json.errors);
    break;
  }
  const conn = json.data.products;
  for (const { node } of conn.edges) {
    total++;
    const t = node.productType?.trim() || "(vazio)";
    types.set(t, (types.get(t) || 0) + 1);
    for (const tag of node.tags || []) {
      tags.set(tag, (tags.get(tag) || 0) + 1);
    }
  }
  if (!conn.pageInfo.hasNextPage) break;
  cursor = conn.pageInfo.endCursor;
}

console.log("Total products:", total);
console.log("\nProduct types:", [...types.entries()].sort((a, b) => b[1] - a[1]));
console.log("\nTags (top 40):", [...tags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40));