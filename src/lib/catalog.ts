import { useQuery } from "@tanstack/react-query";
import { getProducts, type ShopifyProduct } from "@/lib/shopify";

export type CatalogGroupId =
  | "lebensmittel"
  | "suessigkeiten"
  | "getraenke"
  | "koerperpflege"
  | "parfuemerie"
  | "koerperBad"
  | "schmuck"
  | "arte"
  | "casa";

export interface CatalogGroup {
  id: CatalogGroupId;
  tags: string[];
}

/** Groups mapped to the Shopify tags that already exist in the catalog. */
export const CATALOG_GROUPS: CatalogGroup[] = [
  {
    id: "lebensmittel",
    tags: [
      "Grãos e Cereais",
      "Farinhas e Polvilhos",
      "Fermentos",
      "Temperos",
      "Conservas",
      "Ingredientes para Confeitaria",
      "Queijos",
      "Requeijão",
      "Leite Condensado",
      "Temperos, molhos e conservas",
      "Grãos e farinhas",
      "Mercearia",
    ],
  },
  {
    id: "suessigkeiten",
    tags: ["Gelatinas", "Misturas Prontas", "Chocolates", "Balas e Doces", "Biscoitos", "Biscoitos e snacks"],
  },
  {
    id: "getraenke",
    tags: ["Refrigerantes", "Sucos Concentrados", "Sucos em Pó", "Bebidas", "Chimarrão e chás"],
  },
  {
    id: "koerperpflege",
    tags: ["Shampoo", "Máscaras Capilares", "Tratamentos Capilares", "Finalizadores", "Cabelos", "Higiene e beleza"],
  },
  {
    id: "parfuemerie",
    tags: ["Perfumes Femininos", "Perfumes Masculinos"],
  },
  {
    id: "koerperBad",
    tags: ["Sabonetes Natura", "Hidratantes", "Loções", "Óleos Corporais", "Natura Ecos"],
  },
  {
    id: "schmuck",
    tags: ["Anéis", "Brincos", "Colares", "Conjuntos", "Pulseiras", "Bijuterias", "Pingentes"],
  },
  {
    id: "arte",
    tags: ["Arte e Decoração"],
  },
  {
    id: "casa",
    tags: ["Casa e cozinha"],
  },
];

export const SUBCATEGORY_TRANSLATION_KEYS: Record<string, string> = {
  Refrigerantes: "refrigerantes",
  "Sucos Concentrados": "sucosConcentrados",
  "Sucos em Pó": "sucosPo",
  "Grãos e Cereais": "graosFeijoes",
  "Farinhas e Polvilhos": "farinhasPolvilhos",
  Fermentos: "fermentos",
  Temperos: "temperos",
  Conservas: "conservas",
  "Ingredientes para Confeitaria": "confeitaria",
  Gelatinas: "gelatinas",
  "Misturas Prontas": "misturasProntas",
  Chocolates: "chocolates",
  "Balas e Doces": "balasDoces",
  Biscoitos: "biscoitos",
  Queijos: "queijos",
  Requeijão: "requeijao",
  "Leite Condensado": "leiteCondensado",
  "Perfumes Femininos": "feminino",
  "Perfumes Masculinos": "masculino",
  "Sabonetes Natura": "sabonetes",
  Hidratantes: "hidratantes",
  Loções: "locoes",
  "Óleos Corporais": "oleosCorporais",
  "Natura Ecos": "naturaEcos",
  Shampoo: "shampoo",
  "Máscaras Capilares": "mascaras",
  "Tratamentos Capilares": "tratamentos",
  Finalizadores: "finalizadores",
  Anéis: "aneis",
  Brincos: "brincos",
  Colares: "colares",
  Conjuntos: "conjuntos",
  Pulseiras: "pulseiras",
  Bijuterias: "bijuterias",
  Pingentes: "pingentes",
  "Arte e Decoração": "arteDecoracao",
  "Temperos, molhos e conservas": "temperosMolhosConservas",
  "Grãos e farinhas": "graosFarinhas",
  Mercearia: "mercearia",
  "Biscoitos e snacks": "biscoitosSnacks",
  Bebidas: "bebidasGeral",
  "Chimarrão e chás": "chimarraoChas",
  Cabelos: "cabelosGeral",
  "Higiene e beleza": "higieneBeleza",
  "Casa e cozinha": "casaCozinha",
};

export function stripEmoji(value: string): string {
  return value
    .replace(/\p{Extended_Pictographic}|\uFE0F|[\u2600-\u27BF]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function productMatchesTag(product: ShopifyProduct, tag: string): boolean {
  const needle = tag.toLowerCase();
  const tags = (product.node.tags || []).map((item) => item.toLowerCase());
  const type = (product.node.productType || "").toLowerCase();
  return tags.includes(needle) || type === needle;
}

export function countProductsForTag(products: ShopifyProduct[], tag: string): number {
  return products.filter((product) => productMatchesTag(product, tag)).length;
}

export function groupProductCount(products: ShopifyProduct[], group: CatalogGroup): number {
  return products.filter((product) => group.tags.some((tag) => productMatchesTag(product, tag))).length;
}

export function activeCatalogGroups(products: ShopifyProduct[]): CatalogGroup[] {
  return CATALOG_GROUPS.filter((group) => groupProductCount(products, group) > 0).map((group) => ({
    ...group,
    tags: group.tags.filter((tag) => countProductsForTag(products, tag) > 0),
  }));
}

export function useCatalogProducts() {
  return useQuery({
    queryKey: ["shopify-products"],
    queryFn: () => getProducts(250),
    staleTime: 5 * 60 * 1000,
  });
}
