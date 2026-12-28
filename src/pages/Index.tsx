import { Fragment, useRef, useState, useEffect, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ShopifyProduct, isProductAvailable, shuffleProductsWithOutOfStockLast } from "@/lib/shopify";
import {
  activeCategories,
  categoryPath,
  filterProductsByCategory,
  stripEmoji,
  useCatalogProducts,
  type CategorySlug,
} from "@/lib/catalog";
import {
  CATEGORY_IMAGES,
  CATEGORY_IMAGE_OBJECT_POSITION,
  DEFAULT_CATEGORY_IMAGE,
} from "@/lib/categoryAssets";
import { Loader2, Package, ChevronLeft, ChevronRight, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import heroBannerDesktop from "@/assets/hero-banner-desktop.jpg";
import contactBannerBg from "@/assets/contact-banner-bg.jpg";
import heroBannerMobile from "@/assets/hero-banner-mobile.jpg";
import aboutHomeProducts from "@/assets/about-home-products.jpg";
import flagBrazil from "@/assets/flag-brazil.png";
import { Link } from "react-router-dom";
import { useTranslation } from "@/lib/translations";
import { usePaymentMethodsList } from "@/lib/storePaymentMethods";
import { useUi } from "@/lib/uiCopy";
import { productCarouselItemClass } from "@/lib/responsiveLayout";

// Componente de Carrossel de Produtos
const ProductCarousel = ({ products, title }: { products: ShopifyProduct[], title: string }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, [products]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (products.length === 0) return null;

  return (
    <div className="relative group shop-bleed-x">
      {/* Botão Esquerda */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-background/90 p-2 shadow-lg transition-opacity hover:bg-background md:flex md:opacity-0 md:group-hover:opacity-100"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      
      {/* Carrossel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
        style={{ scrollBehavior: 'smooth' }}
      >
        {products.map((product) => (
          <div 
            key={product.node.id} 
            className={productCarouselItemClass}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      
      {/* Botão Direita */}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-background/90 p-2 shadow-lg transition-opacity hover:bg-background md:flex md:opacity-0 md:group-hover:opacity-100"
          aria-label="Próximo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

const CategoryMosaic = ({
  categories,
  imageFor,
  labelFor,
  countLabel,
}: {
  categories: { slug: CategorySlug; count: number }[];
  imageFor: (slug: CategorySlug) => string;
  labelFor: (slug: CategorySlug) => string;
  countLabel: (count: number) => string;
}) => {
  if (categories.length === 0) return null;

  return (
    <div className="shop-bleed-x flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[var(--shop-pad-x,1rem)] scroll-pr-[var(--shop-pad-x-end,1rem)] pb-2 scrollbar-hide md:gap-5 md:pb-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          to={categoryPath(category.slug)}
          className="group flex w-[7.75rem] shrink-0 snap-start flex-col items-center gap-2 text-center focus-visible:outline-none sm:w-32 md:w-36 lg:w-40"
        >
          <span className="relative block aspect-square w-full overflow-hidden rounded-full bg-secondary ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-ring">
            <img
              src={imageFor(category.slug)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              style={{
                objectPosition:
                  CATEGORY_IMAGE_OBJECT_POSITION[category.slug] ?? "center",
              }}
            />
          </span>
          <span className="min-w-0 px-0.5">
            <h3 className="heading-card leading-tight text-foreground group-hover:text-primary">{labelFor(category.slug)}</h3>
            <p className="mt-1 text-[11px] leading-none text-muted-foreground md:text-xs">{countLabel(category.count)}</p>
          </span>
        </Link>
      ))}
    </div>
  );
};

const CONTACT_BANNER_BEFORE: CategorySlug = "bebidas";
const BENEFITS_STRIP_BEFORE: CategorySlug = "graos-e-farinhas";
const ABOUT_SECTION_BEFORE: CategorySlug = "biscoitos-e-snacks";

/** Sem carrossel de produtos na home (continuam em /produtos e /categoria/...). */
const HOME_HIDDEN_CATEGORY_CAROUSELS: ReadonlySet<CategorySlug> = new Set([
  "chimarrao-e-chas",
  "cabelos",
  "higiene-e-beleza",
]);

const HomeAboutSection = () => {
  const { t } = useTranslation();
  return (
    <section className="border-t section-pad-y">
      <div className="container-shop">
        <div className="grid items-center gap-5 rounded-[2rem] border bg-background p-3 shadow-sm sm:p-4 md:grid-cols-2 md:gap-8 md:p-6 lg:gap-10 lg:p-8">
          <div>
            <img
              src={aboutHomeProducts}
              alt=""
              className="aspect-square w-full rounded-2xl object-cover object-center"
            />
          </div>
          <div className="flex flex-col items-center px-3 pb-4 pt-2 text-center md:items-start md:px-2 md:py-2 md:text-left">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <img src={flagBrazil} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
              Destino Shop
            </p>
            <h2 className="heading-section mt-3 sm:text-[1.75rem]">{t("home.aboutTitle")}</h2>
            <div className="text-lead mt-4 max-w-xl text-muted-foreground">
              <p>{t("home.aboutText1")}</p>
            </div>
            <div className="mt-6 flex w-full justify-center md:justify-start">
              <Button size="lg" className="shadow-lg" asChild>
                <Link to="/sobre">
                  {t("home.aboutButton")}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomeBenefitsStrip = () => {
  const { t } = useTranslation();
  const paymentMethodsList = usePaymentMethodsList();
  return (
    <section className="border-y bg-secondary/70">
      <div className="container-shop py-4 md:py-6">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {[
            { icon: ShieldCheck, title: stripEmoji(t("home.securePayment")), text: paymentMethodsList },
            { icon: Truck, title: stripEmoji(t("home.fastDelivery")), text: t("home.fastDeliveryText") },
            { icon: BadgeCheck, title: stripEmoji(t("home.originalProducts")), text: t("home.originalProductsText") },
          ].map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-3.5 shadow-sm md:items-center md:gap-3.5 md:px-5 md:py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold leading-snug md:text-[0.9375rem]">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const HomeContactBanner = () => {
  const ui = useUi();
  return (
    <section className="relative overflow-hidden border-y">
      <img
        src={contactBannerBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/10" />
      <div className="container-shop relative py-10 md:py-12 lg:py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center md:max-w-none md:flex-row md:justify-between md:gap-8 md:pr-16 md:text-left lg:pr-24">
          <div>
            <h2 className="whitespace-pre-line text-[clamp(1.5rem,1.2rem+1.1vw,2.35rem)] font-semibold leading-tight tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] md:whitespace-normal">
              {ui.contactTitle}
            </h2>
            <p className="mt-3 max-w-xl text-base font-semibold leading-snug text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] md:text-lg">
              {ui.contactText}
            </p>
          </div>
          <Button className="h-12 min-w-44 rounded-full px-8 font-semibold shadow-lg" asChild>
            <Link to="/contato">{ui.contactButton}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  const { data: products = [], isLoading: loading, isError } = useCatalogProducts();
  const { t } = useTranslation();
  const ui = useUi();
  const categories = activeCategories(products);
  const catalogKey = products.map((product) => product.node.id).join("|");

  const shuffledAvailable = useMemo(
    () => shuffleProductsWithOutOfStockLast(products.filter(isProductAvailable)),
    [catalogKey, products],
  );

  const shuffledByCategory = useMemo(() => {
    const map = new Map<CategorySlug, ShopifyProduct[]>();
    for (const category of activeCategories(products)) {
      const list = filterProductsByCategory(products, category.slug).filter(isProductAvailable);
      if (list.length > 0) {
        map.set(category.slug, shuffleProductsWithOutOfStockLast(list));
      }
    }
    return map;
  }, [catalogKey, products]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main id="conteudo" className="flex-1">
        <section className="relative h-[min(82vh,720px)] min-h-[28rem] max-h-[720px] overflow-hidden sm:min-h-[32.5rem] md:aspect-[1536/772] md:h-auto md:min-h-0 md:max-h-none">
          <picture className="block h-full w-full">
            <source media="(min-width: 768px)" srcSet={heroBannerDesktop} />
            <img
              src={heroBannerMobile}
              alt={t("home.heroBanner1Title")}
              fetchPriority="high"
              className="h-full w-full object-cover object-[center_20%] md:object-left"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 md:bg-[linear-gradient(to_left,rgb(0_0_0/0.78)_0%,rgb(0_0_0/0.45)_28%,rgb(0_0_0/0.12)_52%,transparent_70%)]" />
          <div className="absolute inset-0 flex items-end md:items-center">
            <div className="container-shop flex w-full justify-center pb-8 md:justify-end md:pb-0">
              <div className="max-w-xl text-center text-white md:mr-16 md:max-w-lg md:text-right lg:mr-28 xl:mr-36">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Destino Shop</p>
                <h1 className="heading-display text-white">
                  {t("home.heroBanner1Title")}
                </h1>
                <p className="text-lead mx-auto mt-4 max-w-md whitespace-pre-line text-balance text-white/90 md:ml-auto md:mr-0">
                  {t("home.heroBanner1Subtitle")}
                </p>
                <div className="mt-6 flex justify-center md:mt-7 md:justify-end">
                  <Button
                    size="lg"
                    className="h-12 min-w-0 rounded-full px-6 text-base shadow-lg shadow-black/25 sm:h-[3.25rem] sm:min-w-60 sm:px-8"
                    asChild
                  >
                    <Link to="/produtos">
                      {t("home.heroBanner1CTA")}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>

        {loading ? (
          <>
            <div className="flex justify-center border-t py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
            <section className="border-t bg-white section-pad-y">
              <div className="container-shop">
                <div className="mb-4 h-8 w-48 animate-pulse rounded-lg bg-secondary" />
                <div className="shop-bleed-x flex gap-4 overflow-hidden scroll-pl-[var(--shop-pad-x,1rem)] scroll-pr-[var(--shop-pad-x-end,1rem)] md:gap-5">
                  {[0, 1, 2, 3, 4].map((item) => (
                    <div key={item} className="flex w-[7.75rem] shrink-0 flex-col items-center gap-2 sm:w-32 md:w-36 lg:w-40">
                      <div className="aspect-square w-full animate-pulse rounded-full bg-secondary" />
                      <div className="h-4 w-20 animate-pulse rounded bg-secondary" />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : isError || products.length === 0 ? (
          <section className="py-16">
            <div className="container-shop">
              <div className="text-center py-12 bg-secondary/30 rounded-2xl">
                <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-xl text-muted-foreground mb-4">
                  {isError ? ui.loadError : t("home.noProducts")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("home.noProductsSubtext")}
                </p>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="border-t bg-white section-pad-y">
              <div className="container-shop">
                <h2 className="heading-section mb-5 text-center md:mb-6">{t("home.categoriesTitle")}</h2>
                <CategoryMosaic
                  categories={categories.map((category) => ({
                    slug: category.slug,
                    count: category.count,
                  }))}
                  imageFor={(slug) => CATEGORY_IMAGES[slug] ?? DEFAULT_CATEGORY_IMAGE}
                  labelFor={(slug) => ui.categoryNames[slug]}
                  countLabel={(count) => `${count} ${count === 1 ? t("products.product") : t("products.products")}`}
                />
              </div>
            </section>

            <section className="border-t bg-secondary/20 section-pad-y">
              <div className="container-shop">
                <h2 className="heading-section mb-5 text-center md:mb-6">{ui.availableNow}</h2>
                <ProductCarousel products={shuffledAvailable} title={ui.availableNow} />
                <div className="mt-6 text-center">
                  <Button size="lg" className="min-w-56" asChild>
                    <Link to="/produtos">
                      {t("home.viewMore")}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            {categories
              .filter((category) => !HOME_HIDDEN_CATEGORY_CAROUSELS.has(category.slug))
              .map((category) => {
              const categoryProducts = shuffledByCategory.get(category.slug);
              const contactAbove = category.slug === CONTACT_BANNER_BEFORE;
              const aboutAbove = category.slug === ABOUT_SECTION_BEFORE;
              const benefitsAbove = category.slug === BENEFITS_STRIP_BEFORE;

              if (!categoryProducts?.length) {
                if (aboutAbove || benefitsAbove || contactAbove) {
                  return (
                    <Fragment key={`home-insert-${category.slug}`}>
                      {aboutAbove ? <HomeAboutSection /> : null}
                      {benefitsAbove ? <HomeBenefitsStrip /> : null}
                      {contactAbove ? <HomeContactBanner /> : null}
                    </Fragment>
                  );
                }
                return null;
              }

              return (
                <Fragment key={category.slug}>
                  {aboutAbove ? <HomeAboutSection /> : null}
                  {benefitsAbove ? <HomeBenefitsStrip /> : null}
                  {contactAbove ? <HomeContactBanner /> : null}
                  <section className="border-t section-pad-y">
                    <div className="container-shop">
                      <div className="mb-5 flex items-center justify-between gap-3 md:mb-6">
                        <h2 className="heading-section min-w-0">
                          {ui.categoryNames[category.slug]}
                        </h2>
                        <Link
                          to={categoryPath(category.slug)}
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary"
                        >
                          {t("home.viewMore")}
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                      <ProductCarousel products={categoryProducts} title={ui.categoryNames[category.slug]} />
                    </div>
                  </section>
                </Fragment>
              );
            })}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;
