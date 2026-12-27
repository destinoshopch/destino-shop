import { toast } from "sonner";

import {
  SHOPIFY_API_VERSION,
  SHOPIFY_STORE_DOMAIN,
  SHOPIFY_STOREFRONT_TOKEN,
  SHOPIFY_USE_STOREFRONT_PROXY,
} from "@/lib/shopifyConfig";

const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
const SHOPIFY_PROXY_URL = "/api/shopify";

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    productType: string;
    tags: string[];
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    compareAtPriceRange?: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          weight?: number | null;
          weightUnit?: string | null;
          price: {
            amount: string;
            currencyCode: string;
          };
          availableForSale: boolean;
          compareAtPrice?: {
            amount: string;
            currencyCode: string;
          } | null;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
        };
      }>;
    };
    options: Array<{
      name: string;
      values: string[];
    }>;
  };
}

export async function storefrontApiRequest(query: string, variables: any = {}) {
  if (SHOPIFY_USE_STOREFRONT_PROXY) {
    const response = await fetch(SHOPIFY_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
    });

    if (response.status === 402) {
      toast.error("Shopify: Payment required", {
        description:
          "Shopify API access requires an active Shopify billing plan. Visit https://admin.shopify.com to upgrade.",
      });
      return;
    }

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error(`Error calling Shopify: ${data.errors.map((e: any) => e.message).join(", ")}`);
    }

    return data;
  }

  if (!SHOPIFY_STOREFRONT_TOKEN) {
    throw new Error("VITE_SHOPIFY_STOREFRONT_TOKEN is required for local Shopify API access.");
  }

  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (response.status === 402) {
    toast.error("Shopify: Payment required", {
      description: "Shopify API access requires an active Shopify billing plan. Visit https://admin.shopify.com to upgrade.",
    });
    return;
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  if (data.errors) {
    throw new Error(`Error calling Shopify: ${data.errors.map((e: any) => e.message).join(', ')}`);
  }

  return data;
}

const PRODUCTS_PAGE_QUERY = `
  query GetProducts($first: Int!, $after: String, $query: String) {
    products(first: $first, after: $after, query: $query) {
      pageInfo {
        hasNextPage
        endCursor
      }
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

export function isProductAvailable(product: ShopifyProduct): boolean {
  return product.node.variants.edges.some((variant) => variant.node.availableForSale);
}

export function sortProductsWithOutOfStockLast(products: ShopifyProduct[]): ShopifyProduct[] {
  const available = products.filter(isProductAvailable);
  const outOfStock = products.filter((product) => !isProductAvailable(product));
  return [...available, ...outOfStock];
}

/** Embaralha disponíveis; esgotados permanecem no final. */
export function shuffleProductsWithOutOfStockLast(products: ShopifyProduct[]): ShopifyProduct[] {
  const available = products.filter(isProductAvailable);
  const outOfStock = products.filter((product) => !isProductAvailable(product));
  const shuffled = [...available];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return [...shuffled, ...outOfStock];
}

const PAGE_SIZE = 50;
const ACTIVE_PRODUCTS_QUERY = "status:active";

async function fetchProductsPage(after: string | null, shopifyQuery?: string) {
  const data = await storefrontApiRequest(PRODUCTS_PAGE_QUERY, {
    first: PAGE_SIZE,
    after,
    query: shopifyQuery ?? ACTIVE_PRODUCTS_QUERY,
  });
  const connection = data?.data?.products;
  const edges: ShopifyProduct[] = connection?.edges || [];
  return {
    edges,
    hasNextPage: Boolean(connection?.pageInfo?.hasNextPage),
    endCursor: (connection?.pageInfo?.endCursor as string | null) ?? null,
  };
}

/** Carrega todos os produtos ativos com paginação por cursor. */
export async function fetchAllProducts(shopifyQuery?: string): Promise<ShopifyProduct[]> {
  const all: ShopifyProduct[] = [];
  let after: string | null = null;
  let hasNext = true;

  while (hasNext) {
    const page = await fetchProductsPage(after, shopifyQuery);
    all.push(...page.edges);
    hasNext = page.hasNextPage;
    after = page.endCursor;
    if (hasNext && !after) {
      break;
    }
  }

  return sortProductsWithOutOfStockLast(all);
}

export async function getProducts(count: number = 20, query?: string): Promise<ShopifyProduct[]> {
  if (query) {
    const page = await fetchProductsPage(null, query);
    const sliced = page.edges.slice(0, count);
    return sortProductsWithOutOfStockLast(sliced);
  }

  const all = await fetchAllProducts();
  return count < all.length ? all.slice(0, count) : all;
}

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      handle
      productType
      tags
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 50) {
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
`;

export async function getProductByHandle(handle: string) {
  const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
  return data?.data?.product || null;
}
