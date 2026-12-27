import { storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";
import { SHOPIFY_STORE_DOMAIN } from "@/lib/shopifyConfig";
import type { CartItem } from "@/stores/cartStore";

export interface GuardedCartItem {
  variantId: string;
  quantity: number;
  price: {
    amount: string;
    currencyCode: string;
  };
}

export const MAX_LINE_QUANTITY = 24;
export const MAX_CART_LINES = 40;

const VARIANT_ID = /^gid:\/\/shopify\/ProductVariant\/\d+$/;
const CHECKOUT_HOSTS = new Set([
  SHOPIFY_STORE_DOMAIN,
  "checkout.destinoshop.ch",
  "checkout.shopify.com",
  "shop.app",
]);

const VARIANTS_QUERY = `
  query CartVariants($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        availableForSale
        weight
        weightUnit
        price {
          amount
          currencyCode
        }
        product {
          title
        }
      }
    }
  }
`;

type LiveVariant = {
  id: string;
  availableForSale?: boolean;
  weight?: number | null;
  weightUnit?: string | null;
  price?: { amount: string; currencyCode: string };
  product?: { title?: string };
};

export class CheckoutGuardError extends Error {
  constructor(public reason: "price" | "unavailable" | "invalid" | "redirect" | "shipping_weight") {
    super(reason);
  }
}

export function clampQuantity(quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1) return 0;
  return Math.min(quantity, MAX_LINE_QUANTITY);
}

function cents(amount: string) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100);
}

export function sanitizeCartItems<T extends GuardedCartItem>(items: T[]) {
  const seen = new Set<string>();
  const clean: T[] = [];

  for (const item of items) {
    if (!item || !VARIANT_ID.test(item.variantId) || seen.has(item.variantId)) continue;
    const quantity = clampQuantity(item.quantity);
    const priceCents = cents(item.price?.amount ?? "");
    if (!quantity || priceCents === null || !item.price?.currencyCode) continue;
    seen.add(item.variantId);
    clean.push({ ...item, quantity });
    if (clean.length >= MAX_CART_LINES) break;
  }

  return clean;
}

export function isAllowedCheckoutUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && CHECKOUT_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function mergeLiveVariantIntoProduct(product: ShopifyProduct, variantId: string, live: LiveVariant): ShopifyProduct {
  let found = false;
  const edges = product.node.variants.edges.map((edge) => {
    if (edge.node.id !== variantId) return edge;
    found = true;
    return {
      node: {
        ...edge.node,
        weight: live.weight ?? edge.node.weight,
        weightUnit: live.weightUnit ?? edge.node.weightUnit,
      },
    };
  });

  if (!found && live.price) {
    edges.push({
      node: {
        id: variantId,
        title: live.product?.title ?? "",
        weight: live.weight,
        weightUnit: live.weightUnit,
        price: live.price,
        availableForSale: Boolean(live.availableForSale),
        selectedOptions: [],
      },
    });
  }

  return {
    node: {
      ...product.node,
      variants: { edges },
    },
  };
}

function applyLiveVariantToCartItem<T extends CartItem>(item: T, live: LiveVariant): T {
  return {
    ...item,
    product: mergeLiveVariantIntoProduct(item.product, item.variantId, live),
  };
}

async function fetchLiveVariants(variantIds: string[]) {
  const data = await storefrontApiRequest(VARIANTS_QUERY, { ids: variantIds });
  const nodes = data?.data?.nodes;
  if (!Array.isArray(nodes)) return new Map<string, LiveVariant>();

  const live = new Map<string, LiveVariant>();
  for (const node of nodes) {
    if (node?.id) live.set(node.id, node as LiveVariant);
  }
  return live;
}

/** Atualiza preço e peso das variantes pela Shopify (carrinhos persistidos sem peso). */
export async function enrichCartItemsWithShopify(items: CartItem[]): Promise<CartItem[]> {
  const clean = sanitizeCartItems(items) as CartItem[];
  if (clean.length === 0) return [];

  const liveMap = await fetchLiveVariants(clean.map((item) => item.variantId));
  return clean.map((item) => {
    const variant = liveMap.get(item.variantId);
    if (!variant) return item;
    return applyLiveVariantToCartItem(item, variant);
  });
}

export async function verifyCartWithShopify<T extends GuardedCartItem & { product?: ShopifyProduct }>(items: T[]) {
  const clean = sanitizeCartItems(items);
  if (clean.length === 0) throw new CheckoutGuardError("invalid");

  const liveMap = await fetchLiveVariants(clean.map((item) => item.variantId));

  let priceChanged = false;
  let removed = false;
  const next: T[] = [];

  for (const item of clean) {
    const variant = liveMap.get(item.variantId);
    if (!variant?.availableForSale || !variant.price) {
      removed = true;
      continue;
    }
    const samePrice = cents(variant.price.amount) === cents(item.price.amount);
    const sameCurrency = variant.price.currencyCode === item.price.currencyCode;
    if (!samePrice || !sameCurrency) priceChanged = true;

    let merged = {
      ...item,
      price: {
        amount: variant.price.amount,
        currencyCode: variant.price.currencyCode,
      },
    } as T;

    if ("product" in item && item.product) {
      merged = applyLiveVariantToCartItem(merged as CartItem, variant) as T;
    }

    next.push(merged);
  }

  return { items: next, changed: priceChanged || removed, priceChanged, removed };
}