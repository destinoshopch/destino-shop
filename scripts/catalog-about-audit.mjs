import fs from "node:fs";
import path from "node:path";

function loadLocalToken() {
  if (process.env.SHOPIFY_STOREFRONT_TOKEN?.trim()) {
    return process.env.SHOPIFY_STOREFRONT_TOKEN.trim();
  }
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8");
    const match = raw.match(/^SHOPIFY_STOREFRONT_TOKEN=(.+)$/m);
    return match?.[1]?.trim().replace(/^["']|["']$/g, "") || "";
  } catch {
    return "";
  }
}

const token = loadLocalToken();
if (!token) {
  console.error("SHOPIFY_STOREFRONT_TOKEN missing (.env.local or env)");
  process.exit(1);
}

const url = "https://shop-destinohub-ch-12soc.myshopify.com/api/2025-07/graphql.json";
const titles = [];
const types = new Set();

let cursor = null;
for (let page = 0; page < 20; page++) {
  const query = `
    query ($c: String) {
      products(first: 250, after: $c) {
        pageInfo { hasNextPage endCursor }
        edges { node { title productType tags } }
      }
    }
  `;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables: { c: cursor } }),
  });
  const json = await res.json();
  for (const edge of json.data.products.edges) {
    titles.push(edge.node.title);
    types.add(edge.node.productType || "(vazio)");
  }
  if (!json.data.products.pageInfo.hasNextPage) break;
  cursor = json.data.products.pageInfo.endCursor;
}

const countMatch = (re) => titles.filter((t) => re.test(t));

console.log(
  JSON.stringify(
    {
      total: titles.length,
      productTypes: [...types].sort(),
      avonCount: countMatch(/avon/i).length,
      avonSamples: countMatch(/avon/i).slice(0, 8),
      naturaCount: countMatch(/natura/i).length,
      naturaSamples: countMatch(/natura/i).slice(0, 8),
      kerastaseCount: countMatch(/kerastase/i).length,
      clothesCount: countMatch(/roupa|vestido|camisa|dress|shirt|blusa/i).length,
      jewelryCount: countMatch(/bijuter|brinco|colar|anel|earring|necklace|pulseira/i).length,
    },
    null,
    2,
  ),
);