import type { CategorySlug } from "@/lib/catalog";
import categoryBeverages from "@/assets/category-beverages.jpg";
import categoryGrocery from "@/assets/category-grocery.jpg";
import categorySweets from "@/assets/category-sweets.jpg";
import categoryBodycare from "@/assets/category-bodycare.jpg";
import categoryHaircare from "@/assets/category-haircare.jpg";
import categoryAccessories from "@/assets/category-accessories.jpg";
import categoryArtDecor from "@/assets/category-artdecor.jpg";

export const CATEGORY_IMAGES: Partial<Record<CategorySlug, string>> = {
  mercearia: categoryGrocery,
  "graos-e-farinhas": categoryGrocery,
  "temperos-molhos-e-conservas": categoryGrocery,
  "biscoitos-e-snacks": categorySweets,
  "balas-e-doces": categorySweets,
  bebidas: categoryBeverages,
  "chimarrao-e-chas": categoryBeverages,
  cabelos: categoryHaircare,
  "higiene-e-beleza": categoryBodycare,
  "casa-e-cozinha": categoryAccessories,
  "arte-e-decoracao": categoryArtDecor,
};

export const PRODUCT_PLACEHOLDER_SRC = "/product-placeholder.svg";