import type { Language } from "@/lib/translations";
import type { CategorySlug } from "@/lib/catalog";

type Labels = Record<CategorySlug, string>;

const de: Labels = {
  mercearia: "Lebensmittel",
  "graos-e-farinhas": "Getreide und Mehl",
  "temperos-molhos-e-conservas": "Gewürze, Saucen und Konserven",
  "biscoitos-e-snacks": "Kekse und Snacks",
  "balas-e-doces": "Süssigkeiten",
  bebidas: "Getränke",
  "chimarrao-e-chas": "Chimarrão und Tee",
  cabelos: "Haarpflege",
  "higiene-e-beleza": "Hygiene und Schönheit",
  "casa-e-cozinha": "Haus und Küche",
  "arte-e-decoracao": "Kunst und Dekoration",
  outros: "Sonstiges",
};

const fr: Labels = {
  mercearia: "Épicerie",
  "graos-e-farinhas": "Grains et farines",
  "temperos-molhos-e-conservas": "Épices, sauces et conserves",
  "biscoitos-e-snacks": "Biscuits et snacks",
  "balas-e-doces": "Bonbons et sucreries",
  bebidas: "Boissons",
  "chimarrao-e-chas": "Chimarrão et thés",
  cabelos: "Cheveux",
  "higiene-e-beleza": "Hygiène et beauté",
  "casa-e-cozinha": "Maison et cuisine",
  "arte-e-decoracao": "Art et décoration",
  outros: "Autres",
};

const it: Labels = {
  mercearia: "Drogheria",
  "graos-e-farinhas": "Cereali e farine",
  "temperos-molhos-e-conservas": "Spezie, salse e conserve",
  "biscoitos-e-snacks": "Biscotti e snack",
  "balas-e-doces": "Caramelle e dolci",
  bebidas: "Bevande",
  "chimarrao-e-chas": "Chimarrão e tè",
  cabelos: "Capelli",
  "higiene-e-beleza": "Igiene e bellezza",
  "casa-e-cozinha": "Casa e cucina",
  "arte-e-decoracao": "Arte e decorazione",
  outros: "Altri",
};

const en: Labels = {
  mercearia: "Grocery",
  "graos-e-farinhas": "Grains and flours",
  "temperos-molhos-e-conservas": "Spices, sauces and preserves",
  "biscoitos-e-snacks": "Biscuits and snacks",
  "balas-e-doces": "Candy and sweets",
  bebidas: "Beverages",
  "chimarrao-e-chas": "Chimarrão and tea",
  cabelos: "Hair care",
  "higiene-e-beleza": "Hygiene and beauty",
  "casa-e-cozinha": "Home and kitchen",
  "arte-e-decoracao": "Art and decoration",
  outros: "Other",
};

const pt: Labels = {
  mercearia: "Mercearia",
  "graos-e-farinhas": "Grãos e farinhas",
  "temperos-molhos-e-conservas": "Temperos, molhos e conservas",
  "biscoitos-e-snacks": "Biscoitos e snacks",
  "balas-e-doces": "Balas e Doces",
  bebidas: "Bebidas",
  "chimarrao-e-chas": "Chimarrão e chás",
  cabelos: "Cabelos",
  "higiene-e-beleza": "Higiene e beleza",
  "casa-e-cozinha": "Casa e cozinha",
  "arte-e-decoracao": "Arte e Decoração",
  outros: "Outros",
};

const es: Labels = {
  mercearia: "Despensa",
  "graos-e-farinhas": "Granos y harinas",
  "temperos-molhos-e-conservas": "Especias, salsas y conservas",
  "biscoitos-e-snacks": "Galletas y snacks",
  "balas-e-doces": "Caramelos y dulces",
  bebidas: "Bebidas",
  "chimarrao-e-chas": "Chimarrão y tés",
  cabelos: "Cabello",
  "higiene-e-beleza": "Higiene y belleza",
  "casa-e-cozinha": "Hogar y cocina",
  "arte-e-decoracao": "Arte y decoración",
  outros: "Otros",
};

export const CATEGORY_LABELS: Record<Language, Labels> = { de, fr, it, en, pt, es };

export function categoryMetaDescription(language: Language, label: string): string {
  const templates: Record<Language, string> = {
    de: `${label} bei Destino Shop online kaufen. Originalprodukte mit Lieferung in der Schweiz.`,
    fr: `Achetez ${label} sur Destino Shop. Produits originaux avec livraison en Suisse.`,
    it: `Acquista ${label} su Destino Shop. Prodotti originali con consegna in Svizzera.`,
    en: `Shop ${label} at Destino Shop. Original products with delivery in Switzerland.`,
    pt: `Compre ${label} na Destino Shop. Produtos originais com entrega na Suíça.`,
    es: `Compra ${label} en Destino Shop. Productos originales con envío en Suiza.`,
  };
  return templates[language] ?? templates.de;
}