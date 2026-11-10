const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN?.trim();
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN?.trim();
const version = import.meta.env.VITE_SHOPIFY_API_VERSION?.trim();

export const SHOPIFY_STORE_DOMAIN = domain || "shop-destinohub-ch-12soc.myshopify.com";
export const SHOPIFY_STOREFRONT_TOKEN = token || "030367e84c8f1fb3365028be1664e622";
export const SHOPIFY_API_VERSION = version || "2025-07";
export const SHOPIFY_COUNTRY = "CH";
