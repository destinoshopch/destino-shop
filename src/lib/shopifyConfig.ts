const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN?.trim();
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN?.trim();
const version = import.meta.env.VITE_SHOPIFY_API_VERSION?.trim();
const useProxyFlag = import.meta.env.VITE_SHOPIFY_USE_PROXY?.trim();

export const SHOPIFY_STORE_DOMAIN = domain || "shop-destinohub-ch-12soc.myshopify.com";
export const SHOPIFY_API_VERSION = version || "2025-07";
export const SHOPIFY_COUNTRY = "CH";

/** Sem token no bundle, o catálogo usa /api/shopify (Vercel Connect ou token de servidor). */
export const SHOPIFY_USE_STOREFRONT_PROXY = useProxyFlag === "true" || !token;

export const SHOPIFY_STOREFRONT_TOKEN = SHOPIFY_USE_STOREFRONT_PROXY ? "" : token || "";