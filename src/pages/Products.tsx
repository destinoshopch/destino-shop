import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShopifyProduct, shuffleProductsWithOutOfStockLast, sortProductsWithOutOfStockLast } from "@/lib/shopify";
import productsHeaderBg from "@/assets/products-header-bg.png";
import {
  activeCategories,
  categoryPath,
  filterProductsByCategory,
  getCategoryBySlug,
  resolveProductCategorySlug,
  useCatalogProducts,
  type CategorySlug,
} from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";
import { Package, Search, X, SlidersHorizontal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTranslation } from "@/lib/translations";
import { Link, Navigate } from "react-router-dom";
import { productGridWithSidebarClass } from "@/lib/responsiveLayout";

const PAGE_SIZE = 24;
const NO_PRODUCTS: ShopifyProduct[] = [];

const Products = () => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data, isLoading: loading, isError, refetch } = useCatalogProducts();
  const products = data ?? NO_PRODUCTS;
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("featured");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedSlugs, setSelectedSlugs] = useState<CategorySlug[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { t } = useTranslation();
  const ui = useUi();

  const pageCategory = routeSlug ? getCategoryBySlug(routeSlug) : undefined;
  const invalidCategoryRoute = Boolean(routeSlug && !pageCategory);
  const lockedSlug: CategorySlug | null = pageCategory ? (pageCategory.slug as CategorySlug) : null;

  const CATEGORY_LIST = useMemo(() => activeCategories(products), [products]);

  const shuffledCatalog = useMemo(() => shuffleProductsWithOutOfStockLast(products), [products]);

  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
    if (lockedSlug) {
      setSelectedSlugs([lockedSlug]);
    } else {
      setSelectedSlugs([]);
    }
  }, [searchParams, lockedSlug, routeSlug]);

  useEffect(() => {
    let result = [...(sortBy === "featured" ? shuffledCatalog : products)];

    if (lockedSlug) {
      result = filterProductsByCategory(result, lockedSlug);
    } else if (selectedSlugs.length > 0) {
      result = result.filter((product) =>
        selectedSlugs.includes(resolveProductCategorySlug(product.node.productType))
      );
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (product) =>
          product.node.title.toLowerCase().includes(term) ||
          product.node.description.toLowerCase().includes(term)
      );
    }

    const min = minPrice ? Number.parseFloat(minPrice) : 0;
    const max = maxPrice ? Number.parseFloat(maxPrice) : Infinity;
    result = result.filter((product) => {
      const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
      return price >= min && price <= max;
    });

    if (sortBy === "price-asc") {
      result.sort(
        (a, b) =>
          parseFloat(a.node.priceRange.minVariantPrice.amount) -
          parseFloat(b.node.priceRange.minVariantPrice.amount)
      );
    } else if (sortBy === "price-desc") {
      result.sort(
        (a, b) =>
          parseFloat(b.node.priceRange.minVariantPrice.amount) -
          parseFloat(a.node.priceRange.minVariantPrice.amount)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) => a.node.title.localeCompare(b.node.title));
    }

    result = sortProductsWithOutOfStockLast(result);
    setFilteredProducts(result);
    setVisibleCount(PAGE_SIZE);
  }, [products, shuffledCatalog, searchTerm, sortBy, minPrice, maxPrice, selectedSlugs, lockedSlug]);

  const toggleSlug = (slug: CategorySlug) => {
    if (lockedSlug) return;
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const selectAllProducts = () => {
    setSelectedSlugs([]);
    if (lockedSlug) {
      navigate("/produtos");
    }
  };

  const showingAllProducts = !lockedSlug && selectedSlugs.length === 0;

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedSlugs([]);
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
    navigate(lockedSlug ? categoryPath(lockedSlug) : "/produtos");
  };

  const applyFilters = () => setFiltersOpen(false);

  const pageTitle = lockedSlug
    ? ui.categoryNames[lockedSlug]
  : ui.allProducts;

  const renderFilters = (scope: string, withActions: boolean) => (
    <div className="space-y-5">
      <div>
        <h3 className="mb-2 px-1 text-xs font-medium text-muted-foreground">{ui.categories}</h3>
        <div className="space-y-1">
          <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-secondary">
            <Checkbox
              id={`${scope}-cat-all`}
              checked={showingAllProducts}
              onCheckedChange={(checked) => {
                if (checked) selectAllProducts();
              }}
            />
            <label
              htmlFor={`${scope}-cat-all`}
              className="min-w-0 flex-1 cursor-pointer select-none text-sm font-medium"
            >
              {ui.allProducts}
            </label>
            <span className="text-xs text-muted-foreground">{products.length}</span>
          </div>
          {CATEGORY_LIST.map((cat) => (
            <div key={cat.slug} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-secondary">
              <Checkbox
                id={`${scope}-cat-${cat.slug}`}
                checked={lockedSlug ? lockedSlug === cat.slug : selectedSlugs.includes(cat.slug)}
                disabled={Boolean(lockedSlug)}
                onCheckedChange={() => toggleSlug(cat.slug)}
              />
              <label
                htmlFor={`${scope}-cat-${cat.slug}`}
                className="min-w-0 flex-1 cursor-pointer select-none text-sm font-medium"
              >
                {ui.categoryNames[cat.slug]}
              </label>
              <span className="text-xs text-muted-foreground">{cat.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 px-1 text-xs font-medium text-muted-foreground">{t("products.priceRange")}</h3>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder={ui.minPrice}
            aria-label={ui.minPrice}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="h-10 rounded-full"
          />
          <Input
            type="number"
            placeholder={ui.maxPrice}
            aria-label={ui.maxPrice}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="h-10 rounded-full"
          />
        </div>
      </div>

      {withActions && (
        <div className="space-y-2">
          <Button onClick={applyFilters} className="w-full">
            <Search />
            {t("products.search")}
          </Button>
          <Button onClick={clearFilters} variant="outline" className="w-full">
            <X />
            {t("products.clearFilters")}
          </Button>
        </div>
      )}
    </div>
  );

  if (invalidCategoryRoute) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10">
      <Header />

      <main id="conteudo" className="flex-1">
        <section className="relative overflow-hidden border-b py-6 md:py-10">
          <img
            src={productsHeaderBg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-right object-top md:object-center md:object-top"
          />
          <div className="container-shop relative">
            <h1 className="text-center text-2xl font-bold text-foreground md:text-3xl">{pageTitle}</h1>
          </div>
        </section>

        <section className="py-6">
          <div className="container-shop">
            <div className="mb-6 flex flex-col gap-3 md:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={t("products.search")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-11 w-full rounded-full pl-10"
                  />
                </div>
                <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="h-11 shrink-0 px-4 lg:hidden">
                      <SlidersHorizontal className="h-4 w-4" />
                      {t("products.filters")}
                      {selectedSlugs.length > 0 && !lockedSlug && (
                        <span className="bg-primary text-primary-foreground text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                          {selectedSlugs.length}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>{t("products.filterTitle")}</SheetTitle>
                      <SheetDescription>{t("products.filterDescription")}</SheetDescription>
                    </SheetHeader>
                    <div className="mt-6">{renderFilters("sheet", true)}</div>
                  </SheetContent>
                </Sheet>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-11 w-full rounded-full md:w-[220px]">
                  <SelectValue placeholder={t("products.sortBy")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">{ui.sortCatalog}</SelectItem>
                  <SelectItem value="name">{t("products.name")}</SelectItem>
                  <SelectItem value="price-asc">{t("products.lowestPrice")}</SelectItem>
                  <SelectItem value="price-desc">{t("products.highestPrice")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-6 lg:gap-8">
              <aside className="hidden w-56 shrink-0 lg:block xl:w-60">
                <div className="sticky top-20 flex max-h-[calc(100vh-6.5rem)] flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                    <h2 className="text-sm font-semibold">{t("products.filters")}</h2>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      {t("products.clearFilters")}
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
                    {renderFilters("desk", false)}
                  </div>
                </div>
              </aside>

              <div className="flex-1">
                {loading ? (
                  <div className={productGridWithSidebarClass}>
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="space-y-3">
                        <Skeleton className="aspect-square w-full rounded-lg" />
                        <Skeleton className="h-3 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    ))}
                  </div>
                ) : isError || products.length === 0 ? (
                  <div className="rounded-lg bg-secondary/30 py-16 text-center">
                    <Package className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                    <h2 className="mb-2 text-2xl font-semibold">{isError ? ui.loadError : t("products.noProducts")}</h2>
                    {isError && (
                      <Button className="mt-4" onClick={() => refetch()}>
                        {ui.retry}
                      </Button>
                    )}
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="rounded-lg bg-secondary/30 py-16 text-center">
                    <Package className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                    <h2 className="mb-4 text-xl font-semibold">{ui.noResults}</h2>
                    <Button variant="outline" onClick={clearFilters}>
                      {t("products.clearFilters")}
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-3 text-sm text-muted-foreground">
                      {t("products.showing")} {filteredProducts.length}{" "}
                      {filteredProducts.length !== 1 ? t("products.products") : t("products.product")}
                    </div>
                    <div className={productGridWithSidebarClass}>
                      {filteredProducts.slice(0, visibleCount).map((product) => (
                        <ProductCard key={product.node.id} product={product} />
                      ))}
                    </div>
                    {visibleCount < filteredProducts.length && (
                      <div className="mt-8 text-center">
                        <Button variant="outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                          {ui.showMore}
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;