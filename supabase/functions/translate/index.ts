import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const translationCache = new Map<string, string>();
const MAX_RETRIES = 4;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function callTranslatorWithRetry(payload: unknown, apiKey: string) {
  let lastStatus = 500;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    lastStatus = response.status;

    if (response.status !== 429) {
      return response;
    }

    if (attempt < MAX_RETRIES) {
      const backoff = 250 * 2 ** attempt + Math.floor(Math.random() * 150);
      await sleep(backoff);
    }
  }

  return new Response(JSON.stringify({ error: "rate_limited" }), { status: lastStatus });
}

serve(async (req) => {
  let fallbackTexts: string[] = [];
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { texts, targetLanguage, sourceLanguage = "pt" } = await req.json();
    fallbackTexts = Array.isArray(texts) ? texts.filter((t) => typeof t === "string") : [];

    if (!Array.isArray(texts) || texts.length === 0 || texts.some((t) => typeof t !== "string")) {
      return new Response(JSON.stringify({ error: "texts array of strings is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (typeof targetLanguage !== "string" || typeof sourceLanguage !== "string") {
      return new Response(JSON.stringify({ error: "targetLanguage and sourceLanguage must be strings" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (targetLanguage === sourceLanguage) {
      return new Response(JSON.stringify({ translations: texts }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const langNames: Record<string, string> = {
      pt: "Portuguese",
      en: "English",
      fr: "French",
      de: "German",
      it: "Italian",
      es: "Spanish",
    };

    const results: (string | null)[] = texts.map((text: string) => {
      const cacheKey = `${targetLanguage}:${text}`;
      return translationCache.get(cacheKey) || null;
    });

    const uncachedIndices = results
      .map((r, i) => (r === null ? i : -1))
      .filter((i) => i !== -1);

    if (uncachedIndices.length === 0) {
      return new Response(JSON.stringify({ translations: results }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const uncachedTexts = uncachedIndices.map((i) => texts[i]);
    const numberedTexts = uncachedTexts.map((t: string, i: number) => `[${i}] ${t}`).join("\n");

    const payload = {
      model: "google/gemini-2.5-flash-lite",
      messages: [
        {
          role: "system",
          content: `You are a professional translator for an e-commerce store selling Brazilian products in Switzerland. Translate product titles and descriptions from ${langNames[sourceLanguage] || sourceLanguage} to ${langNames[targetLanguage] || targetLanguage}. Keep brand names (Natura, Avon, etc.) unchanged. Keep measurement units. Be concise and natural. Output ONLY the translations in the same numbered format [0], [1], etc. No explanations.`,
        },
        {
          role: "user",
          content: `Translate the following texts:\n${numberedTexts}`,
        },
      ],
    };

    const response = await callTranslatorWithRetry(payload, LOVABLE_API_KEY);

    if (response.status === 429) {
      console.warn("Translation gateway still rate-limited after retries. Returning source texts.");
      return new Response(JSON.stringify({ translations: texts, rateLimited: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (response.status === 402) {
      return new Response(JSON.stringify({ translations: texts, paymentRequired: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!response.ok) {
      const errText = await response.text();
      console.error("AI gateway error:", response.status, errText);
      return new Response(JSON.stringify({ translations: texts }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    const translatedTexts: string[] = [];
    const lines = content.split("\n").filter((l: string) => l.trim());

    for (let i = 0; i < uncachedTexts.length; i++) {
      const regex = new RegExp(`\\[${i}\\]\\s*(.+)`);
      const match = lines.find((l: string) => regex.test(l));
      if (match) {
        const translated = match.replace(regex, "$1").trim();
        translatedTexts.push(translated);
      } else if (lines[i]) {
        const cleaned = lines[i].replace(/^\[\d+\]\s*/, "").trim();
        translatedTexts.push(cleaned || uncachedTexts[i]);
      } else {
        translatedTexts.push(uncachedTexts[i]);
      }
    }

    uncachedIndices.forEach((originalIndex, i) => {
      const translated = translatedTexts[i] || texts[originalIndex];
      const cacheKey = `${targetLanguage}:${texts[originalIndex]}`;
      translationCache.set(cacheKey, translated);
      results[originalIndex] = translated;
    });

    return new Response(JSON.stringify({ translations: results }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Translation error:", e);
    return new Response(JSON.stringify({
      translations: fallbackTexts,
      error: e instanceof Error ? e.message : "Unknown error",
    }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});