import { storefrontApiRequest } from "@/lib/shopify";
import { SHOPIFY_STORE_DOMAIN } from "@/lib/shopifyConfig";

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
        price {
          amount
          currencyCode
        }
      }
    }
  }
`;

export class CheckoutGuardError extends Error {
  constructor(public reason: "price" | "unavailable" | "invalid" | "redirect") {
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

export async function verifyCartWithShopify<T extends GuardedCartItem>(items: T[]) {
  const clean = sanitizeCartItems(items);
  if (clean.length === 0) throw new CheckoutGuardError("invalid");

  const data = await storefrontApiRequest(VARIANTS_QUERY, {
    ids: clean.map((item) => item.variantId),
  });
  const nodes = data?.data?.nodes;
  if (!Array.isArray(nodes)) throw new CheckoutGuardError("invalid");

  const live = new Map<string, { availableForSale?: boolean; price?: { amount: string; currencyCode: string } }>();
  for (const node of nodes) {
    if (node?.id) live.set(node.id, node);
  }

  let priceChanged = false;
  let removed = false;
  const next: T[] = [];

  for (const item of clean) {
    const variant = live.get(item.variantId);
    if (!variant?.availableForSale || !variant.price) {
      removed = true;
      continue;
    }
    const samePrice = cents(variant.price.amount) === cents(item.price.amount);
    const sameCurrency = variant.price.currencyCode === item.price.currencyCode;
    if (!samePrice || !sameCurrency) priceChanged = true;
    next.push({
      ...item,
      price: {
        amount: variant.price.amount,
        currencyCode: variant.price.currencyCode,
      },
    });
  }

  return { items: next, changed: priceChanged || removed, priceChanged, removed };
}
