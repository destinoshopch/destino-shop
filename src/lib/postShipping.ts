import type { Language } from "@/lib/translations";

export const GRAMS_PER_PRODUCT = 400;
const PARCEL_MAX_GRAMS = 30_000;

const locales: Record<Language, string> = {
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  en: "en-CH",
  pt: "pt-CH",
  es: "de-CH",
};

export function cartWeightGrams(units: number) {
  return Math.max(0, units) * GRAMS_PER_PRODUCT;
}

export function postPacEconomyChf(grams: number) {
  if (grams <= 0) return 0;
  const fullParcels = Math.floor(grams / PARCEL_MAX_GRAMS);
  const rest = grams % PARCEL_MAX_GRAMS;
  if (rest === 0) return fullParcels * 21;
  const parcel = rest <= 2_000 ? 9 : rest <= 10_000 ? 12 : 21;
  return fullParcels * 21 + parcel;
}

export function postParcelCount(grams: number) {
  if (grams <= 0) return 0;
  return Math.ceil(grams / PARCEL_MAX_GRAMS);
}

export function postTierKey(grams: number) {
  if (grams <= 2_000) return "upTo2";
  if (grams <= 10_000) return "upTo10";
  return "upTo30";
}

export function formatCartWeight(grams: number, language: Language) {
  return `${new Intl.NumberFormat(locales[language], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(grams / 1000)} kg`;
}
