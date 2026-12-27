import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

function shopifyDevProxy(env: Record<string, string>): Plugin {
  const domain =
    env.SHOPIFY_STORE_DOMAIN?.trim() ||
    env.VITE_SHOPIFY_STORE_DOMAIN?.trim() ||
    "shop-destinohub-ch-12soc.myshopify.com";
  const version = env.SHOPIFY_API_VERSION?.trim() || env.VITE_SHOPIFY_API_VERSION?.trim() || "2025-07";
  const token = (env.SHOPIFY_STOREFRONT_TOKEN || env.VITE_SHOPIFY_STOREFRONT_TOKEN || "").trim();

  return {
    name: "shopify-dev-proxy",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/shopify")) {
          next();
          return;
        }

        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Allow", "POST");
          res.end(JSON.stringify({ errors: [{ message: "Method not allowed" }] }));
          return;
        }

        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", async () => {
          try {
            const raw = Buffer.concat(chunks).toString("utf8");
            const body = JSON.parse(raw) as { query?: string; variables?: Record<string, unknown> };
            if (typeof body.query !== "string" || body.query.length === 0) {
              res.statusCode = 400;
              res.end(JSON.stringify({ errors: [{ message: "Invalid storefront request" }] }));
              return;
            }

            if (!token) {
              res.statusCode = 503;
              res.end(
                JSON.stringify({
                  errors: [
                    {
                      message:
                        "Catálogo incompleto sem token: defina SHOPIFY_STOREFRONT_TOKEN ou VITE_SHOPIFY_STOREFRONT_TOKEN no .env.local (ou use Connect na Vercel).",
                    },
                  ],
                }),
              );
              return;
            }

            const headers: Record<string, string> = {
              "Content-Type": "application/json",
              "X-Shopify-Storefront-Access-Token": token,
            };

            const upstream = await fetch(`https://${domain}/api/${version}/graphql.json`, {
              method: "POST",
              headers,
              body: JSON.stringify({
                query: body.query,
                variables: body.variables ?? {},
              }),
            });

            res.statusCode = upstream.status;
            res.setHeader("Content-Type", "application/json");
            res.end(await upstream.text());
          } catch {
            res.statusCode = 502;
            res.end(JSON.stringify({ errors: [{ message: "Shopify proxy error" }] }));
          }
        });
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    server: {
      host: "::",
      port: 8080,
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      },
    },
    plugins: [
      react(),
      mode === "development" && shopifyDevProxy(env),
      mode === "development" && componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
