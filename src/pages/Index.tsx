import { useRef, useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ShopifyProduct, isProductAvailable } from "@/lib/shopify";
import {
  activeCategories,
  categoryPath,
  filterProductsByCategory,
  stripEmoji,
  useCatalogProducts,
  type CategorySlug,
} from "@/lib/catalog";
import { CATEGORY_IMAGES } from "@/lib/categoryAssets";
import { Loader2, Package, ChevronLeft, ChevronRight, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import heroBannerDesktop from "@/assets/hero-banner-desktop.jpg";
import midBanner from "@/assets/mid-banner.jpg";
import heroBannerMobile from "@/assets/hero-banner-mobile.jpg";
import categoryGrocery from "@/assets/category-grocery.jpg";
import categorySweets from "@/assets/category-sweets.jpg";
import flagBrazil from "@/assets/flag-brazil.png";
import { Link } from "react-router-dom";
import { useTranslation } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";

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
    <div className="relative group">
      {/* Botão Esquerda */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1/2"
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
            className="flex-shrink-0 w-[calc(50%-8px)] md:w-[calc(25%-12px)] snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      
      {/* Botão Direita */}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-1/2"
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

  const featured = categories.reduce((best, category) => (category.count > best.count ? category : best), categories[0]);
  const rest = categories.filter((category) => category.slug !== featured.slug);

  const tile = (category: { slug: CategorySlug; count: number }, featuredTile: boolean) => (
    <Link
      key={category.slug}
      to={categoryPath(category.slug)}
      className={
        featuredTile
          ? "group relative col-span-2 block aspect-[8/3] overflow-hidden rounded-xl bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:col-span-1 md:aspect-auto md:h-32 md:rounded-2xl lg:h-36"
          : "group relative block aspect-[2/1] overflow-hidden rounded-xl bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:aspect-auto md:h-32 md:rounded-2xl lg:h-36"
      }
    >
      <img
        src={imageFor(category.slug)}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      <div className={`absolute inset-x-0 bottom-0 text-white ${featuredTile ? "p-3 md:p-2.5 lg:p-3" : "px-2 py-2 md:px-2.5"}`}>
        <h3 className="whitespace-nowrap font-semibold leading-none text-[11px] md:text-xs lg:text-sm">
          {labelFor(category.slug)}
        </h3>
        <p className="mt-0.5 text-[11px] text-white/80 md:text-xs">{countLabel(category.count)}</p>
      </div>
    </Link>
  );

  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-5 md:gap-3">
      {tile(featured, true)}
      {rest.map((category) => tile(category, false))}
    </div>
  );
};

const fallbackCategoryImage = categoryGrocery;

const Index = () => {
  const { data: products = [], isLoading: loading, isError } = useCatalogProducts();
  const { t } = useTranslation();
  const ui = useUi();
  const categories = activeCategories(products);
  const availableProducts = products.filter(isProductAvailable);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main id="conteudo" className="flex-1">
        <section className="relative h-[82vh] min-h-[520px] max-h-[720px] overflow-hidden">
          <picture>
            <source media="(min-width: 768px)" srcSet={heroBannerDesktop} />
            <img
              src={heroBannerMobile}
              alt={t("home.heroBanner1Title")}
              fetchPriority="high"
              className="h-full w-full object-cover object-[center_20%]"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 md:bg-[linear-gradient(to_left,rgb(0_0_0/0.78)_0%,rgb(0_0_0/0.45)_28%,rgb(0_0_0/0.12)_52%,transparent_70%)]" />
          <div className="absolute inset-0 flex items-end md:items-center">
            <div className="container-shop flex w-full justify-center pb-8 md:justify-end md:pb-0">
              <div className="max-w-xl text-center text-white md:mr-20 md:text-right lg:mr-40">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Destino Shop</p>
                <h1 className="text-balance text-4xl font-semibold leading-[1.08] sm:text-5xl md:text-6xl">
                  {t("home.heroBanner1Title")}
                </h1>
                <p className="mx-auto mt-4 max-w-md text-balance text-base leading-relaxed text-white/90 sm:text-lg md:ml-auto md:mr-0 md:text-xl">
                  {t("home.heroBanner1Subtitle")}
                </p>
                <div className="mt-6 flex justify-center md:justify-end">
                  <Button
                    size="lg"
                    className="h-14 min-w-64 rounded-full px-8 text-base shadow-lg shadow-black/25"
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

        <section className="bg-white py-8 md:py-12">
          <div className="container-shop">
            <div className="mb-4 flex items-end justify-between gap-4">
              <h2 className="text-xl font-semibold md:text-2xl">{t("home.categoriesTitle")}</h2>
              <Link to="/produtos" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary">
                {ui.allProducts}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5 md:gap-3">
                <div className="col-span-2 aspect-[8/3] animate-pulse rounded-xl bg-secondary md:col-span-1 md:aspect-auto md:h-32 lg:h-36" />
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="aspect-[2/1] animate-pulse rounded-xl bg-secondary md:aspect-auto md:h-32 lg:h-36" />
                ))}
              </div>
            ) : (
              <CategoryMosaic
                categories={categories.map((category) => ({
                  slug: category.slug,
                  count: category.count,
                }))}
                imageFor={(slug) => CATEGORY_IMAGES[slug] ?? fallbackCategoryImage}
                labelFor={(slug) => ui.categoryNames[slug]}
                countLabel={(count) => `${count} ${count === 1 ? t("products.product") : t("products.products")}`}
              />
            )}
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

        <section className="border-y bg-secondary/70">
          <div className="container-shop">
            <ul className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                { icon: ShieldCheck, title: stripEmoji(t("home.securePayment")), text: t("home.securePaymentText") },
                { icon: Truck, title: stripEmoji(t("home.fastDelivery")), text: t("home.fastDeliveryText") },
                { icon: BadgeCheck, title: stripEmoji(t("home.originalProducts")), text: t("home.originalProductsText") },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex flex-col items-center gap-2 px-6 py-4 text-center md:gap-3 md:py-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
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
            {/* All Products Section */}
            <section className="bg-secondary/20 py-10">
              <div className="container-shop">
                <h2 className="mb-5 text-center text-2xl font-semibold">{ui.availableNow}</h2>
                <ProductCarousel products={availableProducts} title={ui.availableNow} />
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

            {categories.map((category) => {
              const categoryProducts = filterProductsByCategory(products, category.slug).filter(isProductAvailable);
              if (categoryProducts.length === 0) return null;
              return (
                <section key={category.slug} className="border-t py-10">
                  <div className="container-shop">
                    <div className="mb-5 flex items-end justify-between gap-4">
                      <h2 className="text-2xl font-semibold">{ui.categoryNames[category.slug]}</h2>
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
              );
            })}
          </>
        )}

        <section className="py-10 md:py-14">
          <div className="container-shop">
            <div className="grid items-center gap-5 rounded-[2rem] border bg-background p-3 shadow-sm sm:p-4 md:grid-cols-2 md:gap-8 md:p-6 lg:gap-12 lg:p-8">
              <div className="relative">
                <img
                  src={categoryGrocery}
                  alt=""
                  className="h-52 w-full rounded-2xl object-cover sm:h-60 md:h-72 lg:h-80"
                />
                <img
                  src={categorySweets}
                  alt=""
                  className="absolute right-3 top-3 h-20 w-28 rounded-xl border-4 border-background object-cover shadow-lg sm:h-24 sm:w-32"
                />
                <Button size="lg" className="absolute bottom-3 left-3 shadow-lg" asChild>
                  <Link to="/sobre">
                    {t("home.aboutButton")}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-col items-center px-3 pb-4 pt-2 text-center md:items-start md:px-2 md:py-2 md:text-left">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <img src={flagBrazil} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
                  Destino Shop
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">{t("home.aboutTitle")}</h2>
                <div className="mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  <p>{t("home.aboutText1")}</p>
                  <p>{t("home.aboutText2")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-y">
          <img
            src={midBanner}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />
          <div className="container-shop relative py-10 md:py-14">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center text-white md:max-w-none md:flex-row md:justify-between md:pr-24 md:text-left">
              <div>
                <h2 className="text-2xl font-semibold md:text-3xl">{ui.contactTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
                  {ui.contactText.split(". ").map((part, index, parts) => (
                    <span key={part} className="block">
                      {index < parts.length - 1 ? `${part}.` : part}
                    </span>
                  ))}
                </p>
              </div>
              <Button className="h-12 min-w-44 rounded-full px-8" asChild>
                <Link to="/contato">{ui.contactButton}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
