import fs from "fs";
import path from "path";

const envPath = path.join(process.cwd(), ".env.local");
let domain = "shop-destinohub-ch-12soc.myshopify.com";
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
    if (key === "VITE_SHOPIFY_API_VERSION") version = val;
  }
}

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          description
          handle
          productType
          tags
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          compareAtPriceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                weight
                weightUnit
                price {
                  amount
                  currencyCode
                }
                availableForSale
                compareAtPrice {
                  amount
                  currencyCode
                }
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
          options {
            name
            values
          }
        }
      }
    }
  }
`;

const url = `https://${domain}/api/${version}/graphql.json`;
const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query: PRODUCTS_QUERY, variables: { first: 250 } }),
});
const data = await res.json();
if (data.errors) {
  console.log("ERRORS", data.errors);
} else {
  console.log("count", data.data.products.edges.length);
  const sample = data.data.products.edges[0]?.node;
  console.log("sample tags", sample?.tags, "type", sample?.productType);
}