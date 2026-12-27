import { useLanguageStore, type Language } from "@/lib/translations";
import type { CategorySlug } from "@/lib/catalog";
import { CATEGORY_LABELS } from "@/lib/categoryLabels";

type CategoryCopy = Record<CategorySlug, string>;

export interface UiCopy {
  categoryNames: CategoryCopy;
  allProducts: string;
  searchPlaceholder: string;
  searchLabel: string;
  openMenu: string;
  categories: string;
  foods: string;
  language: string;
  cart: string;
  whatsapp: string;
  whatsappMessage: string;
  availableNow: string;
  contactTitle: string;
  contactText: string;
  contactButton: string;
  sortCatalog: string;
  minPrice: string;
  maxPrice: string;
  noResults: string;
  showMore: string;
  loadError: string;
  retry: string;
  removeItem: string;
  decreaseQty: string;
  increaseQty: string;
  skipToContent: string;
  metaHome: string;
  metaShop: string;
  metaProduct: string;
  metaAbout: string;
  metaContact: string;
  metaShipping: string;
  metaReturns: string;
  metaPrivacy: string;
  metaTerms: string;
  metaFaq: string;
  metaFoods: string;
  metaLinks: string;
}

const copy: Record<Language, UiCopy> = {
  de: {
    categoryNames: CATEGORY_LABELS.de,
    allProducts: "Alle Produkte",
    searchPlaceholder: "Produkte suchen",
    searchLabel: "Suche",
    openMenu: "Menü öffnen",
    categories: "Kategorien",
    foods: "Destino Foods",
    language: "Sprache",
    cart: "Warenkorb",
    whatsapp: "WhatsApp",
    whatsappMessage: "Guten Tag! Ich interessiere mich für die Produkte der Destino Shop.",
    availableNow: "Verfügbare Produkte",
    contactTitle: "Wir helfen Ihnen\nbei der Auswahl",
    contactText:
      "Versand in die ganze Schweiz, Produktfragen oder Sonderwünsche. Wir antworten per E-Mail oder WhatsApp.",
    contactButton: "Kontakt aufnehmen",
    sortCatalog: "Zufällige Reihenfolge",
    minPrice: "Min. CHF",
    maxPrice: "Max. CHF",
    noResults: "Keine Produkte für diese Auswahl.",
    showMore: "Mehr anzeigen",
    loadError: "Die Produkte konnten nicht geladen werden.",
    retry: "Erneut versuchen",
    removeItem: "Entfernen",
    decreaseQty: "Menge verringern",
    increaseQty: "Menge erhöhen",
    skipToContent: "Zum Inhalt springen",
    metaHome: "Destino Shop | Brasilianische Produkte in der Schweiz",
    metaShop: "Alle Produkte | Destino Shop",
    metaProduct: "Produkt | Destino Shop",
    metaAbout: "Über uns | Destino Shop",
    metaContact: "Kontakt | Destino Shop",
    metaShipping: "Versand | Destino Shop",
    metaReturns: "Rückgabe | Destino Shop",
    metaPrivacy: "Datenschutz | Destino Shop",
    metaTerms: "Nutzungsbedingungen | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zürich",
    metaLinks: "Links | Destino Shop",
  },
  fr: {
    categoryNames: CATEGORY_LABELS.fr,
    allProducts: "Tous les produits",
    searchPlaceholder: "Rechercher un produit",
    searchLabel: "Recherche",
    openMenu: "Ouvrir le menu",
    categories: "Catégories",
    foods: "Destino Foods",
    language: "Langue",
    cart: "Panier",
    whatsapp: "WhatsApp",
    whatsappMessage: "Bonjour ! Je souhaite des informations sur les produits Destino Shop.",
    availableNow: "Produits disponibles",
    contactTitle: "Besoin d'aide\npour choisir ?",
    contactText:
      "Livraison en Suisse, questions produits ou demande spéciale. Réponse par e-mail ou WhatsApp.",
    contactButton: "Nous contacter",
    sortCatalog: "Ordre aléatoire",
    minPrice: "Min. CHF",
    maxPrice: "Max. CHF",
    noResults: "Aucun produit pour cette sélection.",
    showMore: "Voir plus",
    loadError: "Impossible de charger les produits.",
    retry: "Réessayer",
    removeItem: "Retirer",
    decreaseQty: "Diminuer la quantité",
    increaseQty: "Augmenter la quantité",
    skipToContent: "Aller au contenu",
    metaHome: "Destino Shop | Produits brésiliens en Suisse",
    metaShop: "Tous les produits | Destino Shop",
    metaProduct: "Produit | Destino Shop",
    metaAbout: "À propos | Destino Shop",
    metaContact: "Contact | Destino Shop",
    metaShipping: "Livraison | Destino Shop",
    metaReturns: "Retours | Destino Shop",
    metaPrivacy: "Confidentialité | Destino Shop",
    metaTerms: "Conditions | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zurich",
    metaLinks: "Liens | Destino Shop",
  },
  it: {
    categoryNames: CATEGORY_LABELS.it,
    allProducts: "Tutti i prodotti",
    searchPlaceholder: "Cerca un prodotto",
    searchLabel: "Ricerca",
    openMenu: "Apri menu",
    categories: "Categorie",
    foods: "Destino Foods",
    language: "Lingua",
    cart: "Carrello",
    whatsapp: "WhatsApp",
    whatsappMessage: "Buongiorno! Vorrei informazioni sui prodotti Destino Shop.",
    availableNow: "Prodotti disponibili",
    contactTitle: "Ti aiutiamo\na scegliere",
    contactText:
      "Spedizione in tutta la Svizzera, domande sui prodotti o richieste speciali. Risposta via e-mail o WhatsApp.",
    contactButton: "Scrivici",
    sortCatalog: "Ordine casuale",
    minPrice: "Min. CHF",
    maxPrice: "Max. CHF",
    noResults: "Nessun prodotto per questa selezione.",
    showMore: "Mostra altri",
    loadError: "Impossibile caricare i prodotti.",
    retry: "Riprova",
    removeItem: "Rimuovi",
    decreaseQty: "Diminuisci quantità",
    increaseQty: "Aumenta quantità",
    skipToContent: "Vai al contenuto",
    metaHome: "Destino Shop | Prodotti brasiliani in Svizzera",
    metaShop: "Tutti i prodotti | Destino Shop",
    metaProduct: "Prodotto | Destino Shop",
    metaAbout: "Chi siamo | Destino Shop",
    metaContact: "Contatto | Destino Shop",
    metaShipping: "Spedizione | Destino Shop",
    metaReturns: "Resi | Destino Shop",
    metaPrivacy: "Privacy | Destino Shop",
    metaTerms: "Condizioni | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zurigo",
    metaLinks: "Link | Destino Shop",
  },
  en: {
    categoryNames: CATEGORY_LABELS.en,
    allProducts: "All products",
    searchPlaceholder: "Search products",
    searchLabel: "Search",
    openMenu: "Open menu",
    categories: "Categories",
    foods: "Destino Foods",
    language: "Language",
    cart: "Cart",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hello! I would like to know more about Destino Shop products.",
    availableNow: "Available products",
    contactTitle: "Need help\nchoosing?",
    contactText:
      "Shipping across Switzerland, product questions or special requests. We reply by email or WhatsApp.",
    contactButton: "Get in touch",
    sortCatalog: "Random order",
    minPrice: "Min. CHF",
    maxPrice: "Max. CHF",
    noResults: "No products match this selection.",
    showMore: "Show more",
    loadError: "Products could not be loaded.",
    retry: "Try again",
    removeItem: "Remove",
    decreaseQty: "Decrease quantity",
    increaseQty: "Increase quantity",
    skipToContent: "Skip to content",
    metaHome: "Destino Shop | Brazilian products in Switzerland",
    metaShop: "All products | Destino Shop",
    metaProduct: "Product | Destino Shop",
    metaAbout: "About | Destino Shop",
    metaContact: "Contact | Destino Shop",
    metaShipping: "Shipping | Destino Shop",
    metaReturns: "Returns | Destino Shop",
    metaPrivacy: "Privacy | Destino Shop",
    metaTerms: "Terms | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zurich",
    metaLinks: "Links | Destino Shop",
  },
  pt: {
    categoryNames: CATEGORY_LABELS.pt,
    allProducts: "Todos os produtos",
    searchPlaceholder: "Buscar produtos",
    searchLabel: "Busca",
    openMenu: "Abrir menu",
    categories: "Categorias",
    foods: "Destino Foods",
    language: "Idioma",
    cart: "Carrinho",
    whatsapp: "WhatsApp",
    whatsappMessage: "Olá! Gostaria de saber mais sobre os produtos da Destino Shop.",
    availableNow: "Produtos disponíveis",
    contactTitle: "Precisa de ajuda\npara escolher?",
    contactText:
      "Envio para toda a Suíça, dúvidas sobre produtos ou pedido especial. Respondemos por e-mail ou WhatsApp.",
    contactButton: "Fale conosco",
    sortCatalog: "Ordem aleatória",
    minPrice: "Mín. CHF",
    maxPrice: "Máx. CHF",
    noResults: "Nenhum produto para esta seleção.",
    showMore: "Mostrar mais",
    loadError: "Não foi possível carregar os produtos.",
    retry: "Tentar de novo",
    removeItem: "Remover",
    decreaseQty: "Diminuir quantidade",
    increaseQty: "Aumentar quantidade",
    skipToContent: "Ir para o conteúdo",
    metaHome: "Destino Shop | Produtos brasileiros na Suíça",
    metaShop: "Todos os produtos | Destino Shop",
    metaProduct: "Produto | Destino Shop",
    metaAbout: "Sobre | Destino Shop",
    metaContact: "Contato | Destino Shop",
    metaShipping: "Envio | Destino Shop",
    metaReturns: "Devolução | Destino Shop",
    metaPrivacy: "Privacidade | Destino Shop",
    metaTerms: "Termos | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zurique",
    metaLinks: "Links | Destino Shop",
  },
  es: {
    categoryNames: CATEGORY_LABELS.es,
    allProducts: "Todos los productos",
    searchPlaceholder: "Buscar productos",
    searchLabel: "Búsqueda",
    openMenu: "Abrir menú",
    categories: "Categorías",
    foods: "Destino Foods",
    language: "Idioma",
    cart: "Carrito",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hola, me gustaría saber más sobre los productos de Destino Shop.",
    availableNow: "Productos disponibles",
    contactTitle: "¿Te ayudamos\na elegir?",
    contactText:
      "Envío a toda Suiza, dudas sobre productos o pedido especial. Respondemos por e-mail o WhatsApp.",
    contactButton: "Escríbenos",
    sortCatalog: "Orden aleatorio",
    minPrice: "Mín. CHF",
    maxPrice: "Máx. CHF",
    noResults: "Ningún producto para esta selección.",
    showMore: "Ver más",
    loadError: "No se pudieron cargar los productos.",
    retry: "Reintentar",
    removeItem: "Quitar",
    decreaseQty: "Reducir cantidad",
    increaseQty: "Aumentar cantidad",
    skipToContent: "Ir al contenido",
    metaHome: "Destino Shop | Productos brasileños en Suiza",
    metaShop: "Todos los productos | Destino Shop",
    metaProduct: "Producto | Destino Shop",
    metaAbout: "Nosotros | Destino Shop",
    metaContact: "Contacto | Destino Shop",
    metaShipping: "Envío | Destino Shop",
    metaReturns: "Devoluciones | Destino Shop",
    metaPrivacy: "Privacidad | Destino Shop",
    metaTerms: "Términos | Destino Shop",
    metaFaq: "FAQ | Destino Shop",
    metaFoods: "Destino Foods | Zúrich",
    metaLinks: "Enlaces | Destino Shop",
  },
};

export function useUi(): UiCopy {
  const language = useLanguageStore((state) => state.language);
  return copy[language] ?? copy.de;
}
