import { useLanguageStore, type Language } from "@/lib/translations";

const locales: Record<Language, string> = {
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  en: "en-CH",
  pt: "pt-CH",
  es: "de-CH",
};

export function formatMoney(
  amount: string | number,
  currency = "CHF",
  language: Language = "de",
): string {
  const value = typeof amount === "string" ? Number.parseFloat(amount) : amount;
  if (!Number.isFinite(value)) return "";

  return new Intl.NumberFormat(locales[language] || "de-CH", {
    style: "currency",
    currency: currency || "CHF",
  }).format(value);
}

export function useFormatMoney() {
  const language = useLanguageStore((state) => state.language);
  return (amount: string | number, currency = "CHF") => formatMoney(amount, currency, language);
}
