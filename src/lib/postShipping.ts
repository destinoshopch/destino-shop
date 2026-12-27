import type { Language } from "@/lib/translations";
import type { CartItem } from "@/stores/cartStore";

export const FALLBACK_GRAMS_PER_UNIT = 400;
/** Máximo com tarifa PostPac Economy no checkout da Shopify (inclusive). */
export const SHIPPING_MAX_GRAMS = 40_000;

const locales: Record<Language, string> = {
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  en: "en-CH",
  pt: "pt-CH",
  es: "de-CH",
};

export type ShopifyWeightUnit = "KILOGRAMS" | "GRAMS" | "POUNDS" | "OUNCES" | string;

export function variantWeightGrams(
  weight: number | null | undefined,
  weightUnit: ShopifyWeightUnit | null | undefined,
): number | null {
  if (weight === null || weight === undefined || !Number.isFinite(weight) || weight <= 0) {
    return null;
  }

  switch (weightUnit) {
    case "KILOGRAMS":
      return Math.round(weight * 1000);
    case "GRAMS":
      return Math.round(weight);
    case "POUNDS":
      return Math.round(weight * 453.59237);
    case "OUNCES":
      return Math.round(weight * 28.349523125);
    default:
      return null;
  }
}

function cartLineVariant(item: CartItem) {
  return item.product.node.variants.edges.find((edge) => edge.node.id === item.variantId)?.node;
}

function lineWeightGrams(item: CartItem): number {
  const variant = cartLineVariant(item);
  const gramsPerUnit = variantWeightGrams(variant?.weight, variant?.weightUnit);
  if (gramsPerUnit !== null) {
    return gramsPerUnit * item.quantity;
  }

  const title = item.product.node.title || item.variantId;
  console.warn(
    `[Destino Shop] Peso ausente na variante "${title}" — usando ${FALLBACK_GRAMS_PER_UNIT} g por unidade no cálculo do frete.`,
  );
  return FALLBACK_GRAMS_PER_UNIT * item.quantity;
}

export function cartWeightGrams(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + lineWeightGrams(item), 0);
}

/** Tarifas PostPac Economy (loja + checkout Shopify). Acima de 40 kg retorna `null`. */
export function postPacEconomyChf(grams: number): number | null {
  if (grams <= 0) return 0;
  if (grams > SHIPPING_MAX_GRAMS) return null;
  if (grams <= 2_000) return 9;
  if (grams <= 10_000) return 12;
  if (grams <= 30_000) return 21;
  if (grams <= 32_000) return 30;
  return 33;
}

export function isShippingWeightAllowed(grams: number): boolean {
  return grams > 0 && grams <= SHIPPING_MAX_GRAMS;
}

export function postParcelCount(grams: number) {
  if (!isShippingWeightAllowed(grams)) return 0;
  return 1;
}

export function postTierKey(grams: number) {
  if (grams <= 2_000) return "upTo2";
  if (grams <= 10_000) return "upTo10";
  if (grams <= 30_000) return "upTo30";
  if (grams <= 32_000) return "upTo32";
  return "upTo40";
}

export function formatCartWeight(grams: number, language: Language) {
  const locale = locales[language] ?? locales.de;
  if (grams < 1000) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(grams)} g`;
  }
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(grams / 1000)} kg`;
}