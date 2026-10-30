import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguageStore } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";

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

    document.title = pathname.startsWith("/produto/")
      ? ui.metaProduct
      : titleByPath[pathname] || "Destino Shop";

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `${SITE}${pathname}`;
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
