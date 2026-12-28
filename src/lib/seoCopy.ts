import type { Language } from "@/lib/translations";

export const SITE_URL = "https://destinoshop.ch";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

type SeoDescriptions = {
  home: string;
  shop: string;
  product: string;
  about: string;
  contact: string;
  shipping: string;
  returns: string;
  privacy: string;
  terms: string;
  faq: string;
  foods: string;
  links: string;
  notFound: string;
};

const descriptions: Record<Language, SeoDescriptions> = {
  de: {
    home: "Destino Shop bringt original brasilianische Lebensmittel, Getränke, Pflegeprodukte und mehr in die Schweiz. Lieferung in der ganzen Schweiz, mit Sitz in Zürich.",
    shop: "Entdecken Sie das Sortiment von Destino Shop: original brasilianische Produkte mit Lieferung in der ganzen Schweiz.",
    product: "Original brasilianisches Produkt bei Destino Shop, mit Lieferung in der Schweiz.",
    about: "Lernen Sie Destino Shop kennen: brasilianische Produkte mit Qualität und Authentizität für Kundinnen und Kunden in der Schweiz.",
    contact: "Kontaktieren Sie Destino Shop in Zürich per E-Mail oder WhatsApp. Wir helfen bei Produkten, Versand und Bestellungen.",
    shipping: "Versandkosten und Lieferzeiten von Destino Shop für Bestellungen in der ganzen Schweiz.",
    returns: "Rückgabe und Widerruf bei Destino Shop: Fristen, Bedingungen und Ablauf für Bestellungen in der Schweiz.",
    privacy: "Datenschutzerklärung von Destino Shop: welche Daten wir bearbeiten und wie wir sie schützen.",
    terms: "Nutzungsbedingungen von Destino Shop für Einkäufe und die Nutzung des Online-Shops in der Schweiz.",
    faq: "Häufige Fragen zu Bestellung, Versand, Zahlung und Produkten bei Destino Shop.",
    foods: "Destino Foods in Zürich: authentische brasilianische Küche, Take-away und Kontakt vor Ort.",
    links: "Offizielle Links von Destino Shop: Shop, Foods, WhatsApp, Instagram und Standort in Zürich.",
    notFound: "Diese Seite gibt es bei Destino Shop nicht. Kehren Sie zur Startseite zurück.",
  },
  fr: {
    home: "Destino Shop propose des produits brésiliens originaux en Suisse: alimentation, boissons, soins et plus, avec livraison dans tout le pays.",
    shop: "Découvrez le catalogue Destino Shop: produits brésiliens originaux avec livraison en Suisse.",
    product: "Produit brésilien original chez Destino Shop, avec livraison en Suisse.",
    about: "Découvrez Destino Shop: des produits brésiliens authentiques pour la clientèle en Suisse.",
    contact: "Contactez Destino Shop à Zurich par e-mail ou WhatsApp pour les produits, la livraison et les commandes.",
    shipping: "Frais et délais de livraison Destino Shop pour les commandes en Suisse.",
    returns: "Retours chez Destino Shop: délais, conditions et procédure pour les commandes en Suisse.",
    privacy: "Politique de confidentialité de Destino Shop: données traitées et mesures de protection.",
    terms: "Conditions d'utilisation de Destino Shop pour les achats et l'usage de la boutique en ligne.",
    faq: "Questions fréquentes sur les commandes, la livraison, le paiement et les produits Destino Shop.",
    foods: "Destino Foods à Zurich: cuisine brésilienne authentique, à l'emporter et contact sur place.",
    links: "Liens officiels Destino Shop: boutique, Foods, WhatsApp, Instagram et adresse à Zurich.",
    notFound: "Cette page n'existe pas sur Destino Shop. Revenez à l'accueil.",
  },
  it: {
    home: "Destino Shop porta in Svizzera prodotti brasiliani originali: alimentari, bevande, cura della persona e altro, con consegna in tutto il paese.",
    shop: "Scopri il catalogo Destino Shop: prodotti brasiliani originali con consegna in Svizzera.",
    product: "Prodotto brasiliano originale su Destino Shop, con consegna in Svizzera.",
    about: "Scopri Destino Shop: prodotti brasiliani autentici per chi vive in Svizzera.",
    contact: "Contatta Destino Shop a Zurigo via e-mail o WhatsApp per prodotti, spedizioni e ordini.",
    shipping: "Costi e tempi di spedizione Destino Shop per gli ordini in tutta la Svizzera.",
    returns: "Resi Destino Shop: tempi, condizioni e procedura per gli ordini in Svizzera.",
    privacy: "Informativa privacy di Destino Shop: dati trattati e misure di protezione.",
    terms: "Condizioni d'uso di Destino Shop per gli acquisti e l'utilizzo del negozio online.",
    faq: "Domande frequenti su ordini, spedizioni, pagamenti e prodotti Destino Shop.",
    foods: "Destino Foods a Zurigo: cucina brasiliana autentica, asporto e contatto in sede.",
    links: "Link ufficiali Destino Shop: negozio, Foods, WhatsApp, Instagram e sede a Zurigo.",
    notFound: "Questa pagina non esiste su Destino Shop. Torna alla home.",
  },
  en: {
    home: "Destino Shop brings original Brazilian groceries, drinks, care products and more to Switzerland, with delivery nationwide.",
    shop: "Browse the Destino Shop catalogue: original Brazilian products with delivery across Switzerland.",
    product: "Original Brazilian product at Destino Shop, with delivery in Switzerland.",
    about: "Learn about Destino Shop: authentic Brazilian products for customers in Switzerland.",
    contact: "Contact Destino Shop in Zurich by email or WhatsApp for products, shipping and orders.",
    shipping: "Destino Shop shipping costs and delivery times for orders across Switzerland.",
    returns: "Destino Shop returns: deadlines, conditions and the process for orders in Switzerland.",
    privacy: "Destino Shop privacy policy: which data we process and how we protect it.",
    terms: "Destino Shop terms of use for purchases and use of the online store in Switzerland.",
    faq: "Frequently asked questions about orders, shipping, payment and Destino Shop products.",
    foods: "Destino Foods in Zurich: authentic Brazilian food, takeaway and local contact.",
    links: "Official Destino Shop links: store, Foods, WhatsApp, Instagram and the Zurich location.",
    notFound: "This page does not exist on Destino Shop. Return to the homepage.",
  },
  pt: {
    home: "A Destino Shop leva produtos brasileiros originais à Suíça: mercearia, bebidas, cuidados e muito mais, com entrega em todo o país.",
    shop: "Veja o catálogo da Destino Shop: produtos brasileiros originais com entrega na Suíça.",
    product: "Produto brasileiro original na Destino Shop, com entrega na Suíça.",
    about: "Conheça a Destino Shop: produtos brasileiros autênticos para quem vive na Suíça.",
    contact: "Fale com a Destino Shop em Zurique por e-mail ou WhatsApp sobre produtos, envio e pedidos.",
    shipping: "Custos e prazos de envio da Destino Shop para pedidos em toda a Suíça.",
    returns: "Devoluções na Destino Shop: prazos, condições e procedimento para pedidos na Suíça.",
    privacy: "Política de privacidade da Destino Shop: dados tratados e medidas de proteção.",
    terms: "Termos de utilização da Destino Shop para compras e uso da loja online.",
    faq: "Perguntas frequentes sobre pedidos, envio, pagamento e produtos da Destino Shop.",
    foods: "Destino Foods em Zurique: cozinha brasileira autêntica, take-away e contacto no local.",
    links: "Links oficiais da Destino Shop: loja, Foods, WhatsApp, Instagram e morada em Zurique.",
    notFound: "Esta página não existe na Destino Shop. Volte à página inicial.",
  },
  es: {
    home: "Destino Shop lleva productos brasileños originales a Suiza: alimentación, bebidas, cuidado personal y más, con envío a todo el país.",
    shop: "Descubre el catálogo de Destino Shop: productos brasileños originales con envío en Suiza.",
    product: "Producto brasileño original en Destino Shop, con envío en Suiza.",
    about: "Conoce Destino Shop: productos brasileños auténticos para quienes viven en Suiza.",
    contact: "Contacta con Destino Shop en Zúrich por e-mail o WhatsApp sobre productos, envíos y pedidos.",
    shipping: "Costes y plazos de envío de Destino Shop para pedidos en toda Suiza.",
    returns: "Devoluciones en Destino Shop: plazos, condiciones y proceso para pedidos en Suiza.",
    privacy: "Política de privacidad de Destino Shop: datos tratados y medidas de protección.",
    terms: "Términos de uso de Destino Shop para compras y uso de la tienda online.",
    faq: "Preguntas frecuentes sobre pedidos, envío, pago y productos de Destino Shop.",
    foods: "Destino Foods en Zúrich: cocina brasileña auténtica, para llevar y contacto en el local.",
    links: "Enlaces oficiales de Destino Shop: tienda, Foods, WhatsApp, Instagram y dirección en Zúrich.",
    notFound: "Esta página no existe en Destino Shop. Vuelve al inicio.",
  },
};

export function seoDescriptions(language: Language): SeoDescriptions {
  return descriptions[language] ?? descriptions.de;
}

export function ogLocale(language: Language): string {
  const locales: Record<Language, string> = {
    de: "de_CH",
    fr: "fr_CH",
    it: "it_CH",
    en: "en_GB",
    pt: "pt_BR",
    es: "es_ES",
  };
  return locales[language] ?? "de_CH";
}
