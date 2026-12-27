import { useLanguageStore, type Language } from "@/lib/translations";

/** Ative quando TWINT for aprovado no checkout. */
export const PAYMENT_INCLUDE_TWINT = false;

/** Ative quando PostFinance for aprovado no checkout. */
export const PAYMENT_INCLUDE_POSTFINANCE = false;

type MethodId = "visa" | "mastercard" | "amex" | "applePay" | "googlePay" | "twint" | "postFinance";

const LABELS: Record<Language, Record<MethodId, string>> = {
  pt: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
  de: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
  fr: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
  it: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
  en: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
  es: {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    applePay: "Apple Pay",
    googlePay: "Google Pay",
    twint: "TWINT",
    postFinance: "PostFinance",
  },
};

const LIST_SEPARATOR: Record<Language, string> = {
  pt: ", ",
  de: ", ",
  fr: ", ",
  it: ", ",
  en: ", ",
  es: ", ",
};

const FAQ_INTRO: Record<Language, string> = {
  pt: "Aceitamos ",
  de: "Wir akzeptieren ",
  fr: "Nous acceptons ",
  it: "Accettiamo ",
  en: "We accept ",
  es: "Aceptamos ",
};

function activeMethodIds(): MethodId[] {
  const ids: MethodId[] = ["visa", "mastercard", "amex", "applePay", "googlePay"];
  if (PAYMENT_INCLUDE_TWINT) ids.push("twint");
  if (PAYMENT_INCLUDE_POSTFINANCE) ids.push("postFinance");
  return ids;
}

/** Lista para chips, home, rodapé, etc. */
export function formatPaymentMethodsList(language: Language): string {
  const labels = LABELS[language];
  return activeMethodIds()
    .map((id) => labels[id])
    .join(LIST_SEPARATOR[language]);
}

export function formatPaymentMethodsFaqAnswer(language: Language): string {
  return `${FAQ_INTRO[language]}${formatPaymentMethodsList(language)}.`;
}

export function usePaymentMethodsList(): string {
  const language = useLanguageStore((state) => state.language);
  return formatPaymentMethodsList(language);
}

export function usePaymentMethodsFaqAnswer(): string {
  const language = useLanguageStore((state) => state.language);
  return formatPaymentMethodsFaqAnswer(language);
}