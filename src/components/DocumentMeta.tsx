import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguageStore } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";
import { getCategoryBySlug } from "@/lib/catalog";
import { categoryMetaDescription } from "@/lib/categoryLabels";
import { applyDocumentMeta } from "@/lib/documentMeta";
import { ogLocale, seoDescriptions } from "@/lib/seoCopy";

const KNOWN_PATHS = new Set([
  "/",
  "/produtos",
  "/sobre",
  "/contato",
  "/envio",
  "/devolucao",
  "/privacidade",
  "/termos",
  "/faq",
  "/foods",
  "/links",
]);

export const DocumentMeta = () => {
  const { pathname } = useLocation();
  const language = useLanguageStore((state) => state.language);
  const ui = useUi();

  useEffect(() => {
    document.documentElement.lang = language;
    const seo = seoDescriptions(language);
    const locale = ogLocale(language);

    if (pathname.startsWith("/produto/")) {
      return;
    }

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

    const descriptionByPath: Record<string, string> = {
      "/": seo.home,
      "/produtos": seo.shop,
      "/sobre": seo.about,
      "/contato": seo.contact,
      "/envio": seo.shipping,
      "/devolucao": seo.returns,
      "/privacidade": seo.privacy,
      "/termos": seo.terms,
      "/faq": seo.faq,
      "/foods": seo.foods,
      "/links": seo.links,
    };

    let title = titleByPath[pathname] || "Destino Shop";
    let description = descriptionByPath[pathname] || seo.home;
    let robots = "index, follow";

    if (pathname.startsWith("/categoria/")) {
      const slug = pathname.replace("/categoria/", "").split("/")[0];
      const category = getCategoryBySlug(slug);
      if (category) {
        const label = ui.categoryNames[category.slug as keyof typeof ui.categoryNames];
        title = `${label} | Destino Shop`;
        description = categoryMetaDescription(language, label);
      } else {
        title = "Destino Shop";
        description = seo.notFound;
        robots = "noindex, follow";
      }
    } else if (pathname === "/links") {
      robots = "noindex, follow";
    } else if (!KNOWN_PATHS.has(pathname)) {
      title = `404 | Destino Shop`;
      description = seo.notFound;
      robots = "noindex, follow";
    }

    applyDocumentMeta({
      title,
      description,
      path: pathname,
      locale,
      robots,
    });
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
