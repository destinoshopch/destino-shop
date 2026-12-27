import type { CategorySlug } from "@/lib/catalog";
import categoryMercearia from "@/assets/cat-mercearia.jpg";
import categoryGraos from "@/assets/cat-graos.jpg";
import categoryTemperos from "@/assets/cat-temperos.jpg";
import categoryBiscoitos from "@/assets/cat-biscoitos.jpg";
import categoryDoces from "@/assets/cat-doces.jpg";
import categoryBebidas from "@/assets/cat-bebidas.jpg";
import categoryChimarrao from "@/assets/cat-chimarrao.jpg";
import categoryCabelos from "@/assets/cat-cabelos.jpg";
import categoryHigiene from "@/assets/cat-higiene.jpg";
import categoryCasa from "@/assets/cat-casa.jpg";
import categoryArte from "@/assets/cat-arte.jpg";
import categoryOutros from "@/assets/cat-outros.jpg";

export const DEFAULT_CATEGORY_IMAGE = categoryOutros;

export const CATEGORY_IMAGES: Partial<Record<CategorySlug, string>> = {
  mercearia: categoryMercearia,
  "graos-e-farinhas": categoryGraos,
  "temperos-molhos-e-conservas": categoryTemperos,
  "biscoitos-e-snacks": categoryBiscoitos,
  "balas-e-doces": categoryDoces,
  bebidas: categoryBebidas,
  "chimarrao-e-chas": categoryChimarrao,
  cabelos: categoryCabelos,
  "higiene-e-beleza": categoryHigiene,
  "casa-e-cozinha": categoryCasa,
  "arte-e-decoracao": categoryArte,
  outros: categoryOutros,
};

export const CATEGORY_IMAGE_OBJECT_POSITION: Partial<Record<CategorySlug, string>> = {
  mercearia: "center 42%",
  "graos-e-farinhas": "center 45%",
  "temperos-molhos-e-conservas": "center 48%",
  "biscoitos-e-snacks": "center 50%",
  "balas-e-doces": "center 48%",
  bebidas: "center 45%",
  "chimarrao-e-chas": "center 42%",
  cabelos: "center 40%",
  "higiene-e-beleza": "center 48%",
  "casa-e-cozinha": "center 50%",
  "arte-e-decoracao": "center 45%",
  outros: "center 45%",
};

export const PRODUCT_PLACEHOLDER_SRC = "/product-placeholder.svg";
