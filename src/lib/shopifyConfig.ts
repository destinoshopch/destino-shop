const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN?.trim();
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN?.trim();
const version = import.meta.env.VITE_SHOPIFY_API_VERSION?.trim();
const useProxyFlag = import.meta.env.VITE_SHOPIFY_USE_PROXY?.trim();

export const SHOPIFY_STORE_DOMAIN = domain || "shop-destinohub-ch-12soc.myshopify.com";
export const SHOPIFY_API_VERSION = version || "2025-07";
export const SHOPIFY_COUNTRY = "CH";

/** Em produção sem token no cliente, o catálogo passa por /api/shopify (Connect). */
export const SHOPIFY_USE_STOREFRONT_PROXY =
  useProxyFlag === "true" ||
  (import.meta.env.PROD && !token);

export const SHOPIFY_STOREFRONT_TOKEN = SHOPIFY_USE_STOREFRONT_PROXY ? "" : token || "";