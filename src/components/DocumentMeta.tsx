import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguageStore } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";
import { getCategoryBySlug } from "@/lib/catalog";
import { categoryMetaDescription } from "@/lib/categoryLabels";

const SITE = "https://destinoshop.ch";

export const DocumentMeta = () => {
  const { pathname } = useLocation();
  const language = useLanguageStore((state) => state.language);
  const ui = useUi();

  useEffect(() => {
    document.documentElement.lang = language;

    const titleByPath: Record<string, string> = {
      "/": ui.metaHome,
      "/produtos": ui.metaShop,
      "/sobre": ui.metaAbout,
      "/contato": ui.metaContact,
      "/envio": ui.metaShipping,
      "/devolucao": ui.metaReturns,
      "/privacidade": ui.metaPrivacy,
      "/termos": ui.metaTerms,
      "/faq": ui.metaFaq,
      "/foods": ui.metaFoods,
      "/links": ui.metaLinks,
    };

    let title = titleByPath[pathname] || "Destino Shop";
    let description: string | null = null;

    if (pathname.startsWith("/produto/")) {
      title = ui.metaProduct;
    } else if (pathname.startsWith("/categoria/")) {
      const slug = pathname.replace("/categoria/", "").split("/")[0];
      const category = getCategoryBySlug(slug);
      if (category) {
        const label = ui.categoryNames[category.slug as keyof typeof ui.categoryNames];
        title = `${label} | Destino Shop`;
        description = categoryMetaDescription(language, label);
      }
    }

    document.title = title;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `${SITE}${pathname}`;
    }

    let metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    if (description) {
      metaDescription.setAttribute("content", description);
    }
  }, [language, pathname, ui]);

  return null;
};

export const SkipLink = () => {
  const ui = useUi();

  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-md"
      onClick={(event) => {
        const main = document.querySelector("main");
        if (!main) return;
        event.preventDefault();
        main.setAttribute("tabindex", "-1");
        main.focus();
      }}
    >
      {ui.skipToContent}
    </a>
  );
};
