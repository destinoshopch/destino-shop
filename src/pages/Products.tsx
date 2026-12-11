import { useEffect, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShopifyProduct, sortProductsWithOutOfStockLast } from "@/lib/shopify";
import {
  CATALOG_GROUPS,
  SUBCATEGORY_TRANSLATION_KEYS,
  activeCatalogGroups,
  countProductsForTag,
  stripEmoji,
  useCatalogProducts,
  type CatalogGroupId,
} from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";
import { Package, Search, X, ChevronDown, ChevronRight, SlidersHorizontal } from "lucide-react";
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
import { usePageTranslation } from "@/lib/usePageTranslation";

const useDynamicCategories = (products: ShopifyProduct[]) => {
  const ui = useUi();

  return useMemo(() => {
    if (products.length === 0) return [];

    return activeCatalogGroups(products).map((group) => ({
      id: group.id,
      label: ui.groups[group.id],
      subcategories: group.tags,
      counts: Object.fromEntries(group.tags.map((tag) => [tag, countProductsForTag(products, tag)])),
    }));
  }, [products, ui]);
};
const PAGE_SIZE = 24;
const NO_PRODUCTS: ShopifyProduct[] = [];
const normalizeSearch = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const Products = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data, isLoading: loading, isError, refetch } = useCatalogProducts();
  const products = data ?? NO_PRODUCTS;
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("featured");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { t } = useTranslation();
  const { tp } = usePageTranslation();
  const ui = useUi();
  const CATEGORIES = useDynamicCategories(products);

  useEffect(() => {
    const tagsParam = searchParams.get("tags");
    const group = searchParams.get("group");
    setSearchTerm(searchParams.get("q") || "");
    if (tagsParam) {
      setSelectedTags(tagsParam.split(",").map((tag) => tag.trim()).filter(Boolean));
    } else if (group) {
      const found = CATALOG_GROUPS.find((item) => item.id === group);
      setSelectedTags(found ? found.tags : []);
    } else {
      setSelectedTags([]);
    }
  }, [searchParams]);

  // Auto-expand categories that have selected tags
  useEffect(() => {
    if (CATEGORIES.length > 0 && selectedTags.length > 0) {
      const toExpand = CATEGORIES
        .filter((cat) => cat.subcategories.some((sub) => selectedTags.includes(sub)))
        .map((cat) => cat.id);
      setExpandedCategories((prev) => [...new Set([...prev, ...toExpand])]);
    }
  }, [CATEGORIES, selectedTags.length > 0 ? "has-tags" : "no-tags"]);

  useEffect(() => {
    let result = [...products];

    // Search filter
    if (searchTerm) {
      result = result.filter((product) =>
        normalizeSearch(product.node.title).includes(normalizeSearch(searchTerm)) ||
        normalizeSearch(product.node.description).includes(normalizeSearch(searchTerm))
      );
    }

    // Tag/subcategory filter
    if (selectedTags.length > 0) {
      result = result.filter((product) => {
        const productTags: string[] = product.node.tags || [];
        const type = product.node.productType || "";
        return selectedTags.some((tag) =>
          productTags.some((pt) => pt.toLowerCase() === tag.toLowerCase()) ||
          type.toLowerCase() === tag.toLowerCase()
        );
      });
    }

    // Price filter
    const min = minPrice ? Number.parseFloat(minPrice) : 0;
    const max = maxPrice ? Number.parseFloat(maxPrice) : Infinity;
    result = result.filter((product) => {
      const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
      return price >= min && price <= max;
    });

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => 
        parseFloat(a.node.priceRange.minVariantPrice.amount) - 
        parseFloat(b.node.priceRange.minVariantPrice.amount)
      );
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => 
        parseFloat(b.node.priceRange.minVariantPrice.amount) - 
        parseFloat(a.node.priceRange.minVariantPrice.amount)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) => a.node.title.localeCompare(b.node.title));
    }

    // Sempre coloca esgotados por último
    result = sortProductsWithOutOfStockLast(result);

    setFilteredProducts(result);
    setVisibleCount(PAGE_SIZE);
  }, [products, searchTerm, sortBy, minPrice, maxPrice, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleCategory = (catLabel: string, allSubs: string[]) => {
    const allSelected = allSubs.every((s) => selectedTags.includes(s));
    if (allSelected) {
      setSelectedTags((prev) => prev.filter((t) => !allSubs.includes(t)));
    } else {
      setSelectedTags((prev) => [...new Set([...prev, ...allSubs])]);
    }
  };

  const toggleExpanded = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((c) => c !== categoryId) : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedTags([]);
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
    navigate("/produtos");
  };

  const applyFilters = () => {
    setFiltersOpen(false);
  };

  const renderFilters = (scope: string, withActions: boolean) => (
    <div className="space-y-5">
      <div>
        <h3 className="mb-2 px-1 text-xs font-medium text-muted-foreground">{t("products.categories")}</h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const allSelected = cat.subcategories.every((s) => selectedTags.includes(s));
            const someSelected = cat.subcategories.some((s) => selectedTags.includes(s));
            const isExpanded = expandedCategories.includes(cat.id);
            const total = cat.subcategories.reduce((sum, sub) => sum + (cat.counts[sub] || 0), 0);

            return (
              <div key={cat.id}>
                <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-secondary">
                  <Checkbox
                    id={`${scope}-cat-${cat.id}`}
                    checked={allSelected}
                    onCheckedChange={() => toggleCategory(cat.id, cat.subcategories)}
                    className={someSelected && !allSelected ? "opacity-60" : ""}
                  />
                  <label htmlFor={`${scope}-cat-${cat.id}`} className="min-w-0 flex-1 cursor-pointer select-none text-sm font-medium">
                    {cat.label}
                  </label>
                  <span className="text-xs text-muted-foreground">{total}</span>
                  <button
                    type="button"
                    onClick={() => toggleExpanded(cat.id)}
                    aria-expanded={isExpanded}
                    aria-label={cat.label}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                </div>
                {isExpanded && (
                  <div className="ml-4 space-y-1 border-l py-1 pl-3">
                    {cat.subcategories.map((sub) => (
                      <div key={sub} className="flex items-center gap-2 py-0.5">
                        <Checkbox
                          id={`${scope}-sub-${sub}`}
                          checked={selectedTags.includes(sub)}
                          onCheckedChange={() => toggleTag(sub)}
                        />
                        <label htmlFor={`${scope}-sub-${sub}`} className="min-w-0 flex-1 cursor-pointer select-none text-sm">
                          {stripEmoji(tp("menu", SUBCATEGORY_TRANSLATION_KEYS[sub] || sub))}
                        </label>
                        <span className="text-xs text-muted-foreground">{cat.counts[sub] || 0}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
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

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10">
      <Header />
      
      <main id="conteudo" className="flex-1">
        <section className="py-6 border-b bg-gradient-to-r from-secondary/40 to-secondary/20">
          <div className="container-shop text-center">
            <h1 className="text-2xl md:text-3xl font-bold">{ui.allProducts}</h1>
          </div>
        </section>

        <section className="py-6">
          <div className="container-shop">
            {/* Search and Sort Bar */}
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
                  <Button variant="outline" className="h-11 shrink-0 px-4 md:hidden">
                    <SlidersHorizontal className="h-4 w-4" />
                    {t("products.filters")}
                    {selectedTags.length > 0 && (
                      <span className="bg-primary text-primary-foreground text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                        {selectedTags.length}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>{t("products.filterTitle")}</SheetTitle>
                    <SheetDescription>
                      {t("products.filterDescription")}
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6">
                    {renderFilters("sheet", true)}
                  </div>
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
              <aside className="hidden w-60 shrink-0 md:block">
                <div className="sticky top-20 flex max-h-[calc(100vh-6.5rem)] flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                    <h2 className="text-sm font-semibold">{t("products.filters")}</h2>
                    <button type="button" onClick={clearFilters} className="text-xs font-medium text-primary hover:underline">
                      {t("products.clearFilters")}
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
                    {renderFilters("desk", false)}
                  </div>
                </div>
              </aside>

              {/* Products Grid */}
              <div className="flex-1">
                {loading ? (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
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
                      <Button className="mt-4" onClick={() => refetch()}>{ui.retry}</Button>
                    )}
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="rounded-lg bg-secondary/30 py-16 text-center">
                    <Package className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                    <h2 className="mb-4 text-xl font-semibold">{ui.noResults}</h2>
                    <Button variant="outline" onClick={clearFilters}>{t("products.clearFilters")}</Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-3 text-sm text-muted-foreground">
                      {t("products.showing")} {filteredProducts.length} {filteredProducts.length !== 1 ? t("products.products") : t("products.product")}
                    </div>
                    <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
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
