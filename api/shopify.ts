import { getToken } from "@vercel/connect";
import type { VercelRequest, VercelResponse } from "@vercel/node";

const CONNECTOR_UID = process.env.SHOPIFY_CONNECT_UID?.trim() || "shopify/destino-shop";
const STORE_DOMAIN =
  process.env.SHOPIFY_STORE_DOMAIN?.trim() ||
  process.env.VITE_SHOPIFY_STORE_DOMAIN?.trim() ||
  "shop-destinohub-ch-12soc.myshopify.com";
const API_VERSION = process.env.SHOPIFY_API_VERSION?.trim() || "2025-07";
const STOREFRONT_FALLBACK = process.env.SHOPIFY_STOREFRONT_TOKEN?.trim();

const MAX_QUERY_CHARS = 48_000;

async function resolveStorefrontToken(): Promise<string> {
  try {
    const token = await getToken(CONNECTOR_UID, {
      subject: { type: "app" },
    });
    if (token?.trim()) {
      return token.trim();
    }
  } catch {
    // Connect não configurado ou sem autorização — usa env de servidor.
  }

  if (STOREFRONT_FALLBACK) {
    return STOREFRONT_FALLBACK;
  }

  throw new Error("shopify_token_unavailable");
}

function parseBody(req: VercelRequest): { query: string; variables: Record<string, unknown> } | null {
  const body = req.body;
  if (!body || typeof body !== "object") {
    return null;
  }

  const { query, variables } = body as { query?: unknown; variables?: unknown };
  if (typeof query !== "string" || query.length === 0 || query.length > MAX_QUERY_CHARS) {
    return null;
  }

  const vars =
    variables !== undefined && variables !== null && typeof variables === "object" && !Array.isArray(variables)
      ? (variables as Record<string, unknown>)
      : {};

  return { query, variables: vars };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ errors: [{ message: "Method not allowed" }] });
    return;
  }

  const payload = parseBody(req);
  if (!payload) {
    res.status(400).json({ errors: [{ message: "Invalid storefront request" }] });
    return;
  }

  let accessToken: string;
  try {
    accessToken = await resolveStorefrontToken();
  } catch {
    res.status(503).json({
      errors: [{ message: "Shopify credentials not configured on server" }],
    });
    return;
  }

  const storefrontUrl = `https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`;

  try {
    const upstream = await fetch(storefrontUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": accessToken,
      },
      body: JSON.stringify(payload),
    });

    const data = await upstream.json().catch(() => ({
      errors: [{ message: `Shopify returned invalid JSON (HTTP ${upstream.status})` }],
    }));

    res.status(upstream.status).json(data);
  } catch {
    res.status(502).json({ errors: [{ message: "Failed to reach Shopify" }] });
  }
}