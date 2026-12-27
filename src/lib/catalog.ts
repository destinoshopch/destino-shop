import { useQuery } from "@tanstack/react-query";
import { fetchAllProducts, type ShopifyProduct } from "@/lib/shopify";

export const OUTROS_SLUG = "outros" as const;

export type CategorySlug =
  | "mercearia"
  | "graos-e-farinhas"
  | "temperos-molhos-e-conservas"
  | "biscoitos-e-snacks"
  | "balas-e-doces"
  | "bebidas"
  | "chimarrao-e-chas"
  | "cabelos"
  | "higiene-e-beleza"
  | "casa-e-cozinha"
  | "arte-e-decoracao"
  | typeof OUTROS_SLUG;

export interface ProductCategory {
  slug: CategorySlug;
  /** Nome canônico (referência Shopify / PT). */
  canonicalName: string;
}

/** Ordem fixa pedida — não inclui "Outros" (slug dinâmico). */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { slug: "mercearia", canonicalName: "Mercearia" },
  { slug: "graos-e-farinhas", canonicalName: "Grãos e farinhas" },
  { slug: "temperos-molhos-e-conservas", canonicalName: "Temperos, molhos e conservas" },
  { slug: "biscoitos-e-snacks", canonicalName: "Biscoitos e snacks" },
  { slug: "balas-e-doces", canonicalName: "Balas e Doces" },
  { slug: "bebidas", canonicalName: "Bebidas" },
  { slug: "chimarrao-e-chas", canonicalName: "Chimarrão e chás" },
  { slug: "cabelos", canonicalName: "Cabelos" },
  { slug: "higiene-e-beleza", canonicalName: "Higiene e beleza" },
  { slug: "casa-e-cozinha", canonicalName: "Casa e cozinha" },
  { slug: "arte-e-decoracao", canonicalName: "Arte e Decoração" },
];

const CANONICAL_SLUG_BY_KEY = new Map(
  PRODUCT_CATEGORIES.map((category) => [normalizeProductTypeKey(category.canonicalName), category.slug])
);

/** Unifica nomes antigos e variações comuns de productType na Shopify. */
const PRODUCT_TYPE_ALIAS_TO_SLUG: Record<string, CategorySlug> = {
  temperos: "temperos-molhos-e-conservas",
  biscoitos: "biscoitos-e-snacks",
  "graos e cereais": "graos-e-farinhas",
  "farinhas e polvilhos": "graos-e-farinhas",
  fermentos: "mercearia",
  conservas: "temperos-molhos-e-conservas",
  "ingredientes para confeitaria": "mercearia",
  queijos: "mercearia",
  requeijao: "mercearia",
  "leite condensado": "mercearia",
  gelatinas: "balas-e-doces",
  "misturas prontas": "balas-e-doces",
  chocolates: "balas-e-doces",
  refrigerantes: "bebidas",
  "sucos concentrados": "bebidas",
  "sucos em po": "bebidas",
  shampoo: "cabelos",
  "mascaras capilares": "cabelos",
  "tratamentos capilares": "cabelos",
  finalizadores: "cabelos",
  "perfumes femininos": "higiene-e-beleza",
  "perfumes masculinos": "higiene-e-beleza",
  "sabonetes natura": "higiene-e-beleza",
  hidratantes: "higiene-e-beleza",
  locoes: "higiene-e-beleza",
  "oleos corporais": "higiene-e-beleza",
  "natura ecos": "higiene-e-beleza",
  aneis: "casa-e-cozinha",
  brincos: "casa-e-cozinha",
  colares: "casa-e-cozinha",
  conjuntos: "casa-e-cozinha",
  pulseiras: "casa-e-cozinha",
  bijuterias: "casa-e-cozinha",
  pingentes: "casa-e-cozinha",
  "arte e decoracao": "arte-e-decoracao",
};

/** Grupos antigos do site (URL ?group=) → nova categoria. */
export const LEGACY_GROUP_TO_SLUG: Record<string, CategorySlug> = {
  lebensmittel: "mercearia",
  suessigkeiten: "balas-e-doces",
  getraenke: "bebidas",
  koerperpflege: "cabelos",
  parfuemerie: "higiene-e-beleza",
  koerperBad: "higiene-e-beleza",
  schmuck: "casa-e-cozinha",
  arte: "arte-e-decoracao",
};

const warnedUnknownTypes = new Set<string>();

export function stripEmoji(value: string): string {
  return value
    .replace(/\p{Extended_Pictographic}|\uFE0F|[\u2600-\u27BF]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeProductTypeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function categoryPath(slug: CategorySlug): string {
  return `/categoria/${slug}`;
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  if (slug === OUTROS_SLUG) {
    return { slug: OUTROS_SLUG, canonicalName: "Outros" };
  }
  return PRODUCT_CATEGORIES.find((category) => category.slug === slug);
}

export function resolveProductCategorySlug(productType: string | null | undefined): CategorySlug {
  const raw = (productType || "").trim();
  if (!raw) {
    return OUTROS_SLUG;
  }

  const key = normalizeProductTypeKey(raw);

  const fromCanonical = CANONICAL_SLUG_BY_KEY.get(key);
  if (fromCanonical) {
    return fromCanonical;
  }

  const fromAlias = PRODUCT_TYPE_ALIAS_TO_SLUG[key];
  if (fromAlias) {
    return fromAlias;
  }

  if (import.meta.env.DEV && !warnedUnknownTypes.has(raw)) {
    warnedUnknownTypes.add(raw);
    console.warn(
      `[Destino Shop] productType desconhecido "${raw}" — produto listado em "Outros". Atualize o mapa em catalog.ts se for categoria nova.`
    );
  }

  return OUTROS_SLUG;
}

export function countProductsForCategory(products: ShopifyProduct[], slug: CategorySlug): number {
  return products.filter((product) => resolveProductCategorySlug(product.node.productType) === slug).length;
}

export interface ActiveCategory {
  slug: CategorySlug;
  canonicalName: string;
  count: number;
}

/** Categorias na ordem fixa, só com count > 0; "Outros" por último se houver. */
export function activeCategories(products: ShopifyProduct[]): ActiveCategory[] {
  const result: ActiveCategory[] = [];

  for (const category of PRODUCT_CATEGORIES) {
    const count = countProductsForCategory(products, category.slug);
    if (count > 0) {
      result.push({ slug: category.slug, canonicalName: category.canonicalName, count });
    }
  }

  const outrosCount = countProductsForCategory(products, OUTROS_SLUG);
  if (outrosCount > 0) {
    result.push({ slug: OUTROS_SLUG, canonicalName: "Outros", count: outrosCount });
  }

  return result;
}

export function filterProductsByCategory(products: ShopifyProduct[], slug: CategorySlug): ShopifyProduct[] {
  return products.filter((product) => resolveProductCategorySlug(product.node.productType) === slug);
}

function assertCategoryTotals(products: ShopifyProduct[]) {
  if (!import.meta.env.DEV || products.length === 0) return;

  const counted = new Set<string>();
  const bySlug: Record<string, number> = {};

  for (const product of products) {
    counted.add(product.node.id);
    const slug = resolveProductCategorySlug(product.node.productType);
    bySlug[slug] = (bySlug[slug] || 0) + 1;
  }

  const sum = Object.values(bySlug).reduce((a, b) => a + b, 0);
  if (sum !== products.length) {
    console.warn(
      `[Destino Shop] Soma das categorias (${sum}) ≠ total de produtos (${products.length}). IDs únicos: ${counted.size}`
    );
  }
}

export function useCatalogProducts() {
  return useQuery({
    queryKey: ["shopify-products-all"],
    queryFn: async () => {
      const products = await fetchAllProducts();
      assertCategoryTotals(products);
      return products;
    },
    staleTime: 5 * 60 * 1000,
  });
}

/** @deprecated Use slug-based categories. Mantido para redirects de tags antigas. */
export function legacyTagToSlug(tag: string): CategorySlug | null {
  const key = normalizeProductTypeKey(tag);
  return PRODUCT_TYPE_ALIAS_TO_SLUG[key] ?? CANONICAL_SLUG_BY_KEY.get(key) ?? null;
}