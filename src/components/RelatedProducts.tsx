import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { ShopifyProduct } from "@/lib/shopify";
import { resolveProductCategorySlug, useCatalogProducts } from "@/lib/catalog";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { useTranslation } from "@/lib/translations";
import { useFormatMoney } from "@/lib/money";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { productCarouselBasisClass, productGridFullClass } from "@/lib/responsiveLayout";

interface RelatedProductsProps {
  currentProductHandle: string;
  productType?: string;
}

export const RelatedProducts = ({ currentProductHandle, productType }: RelatedProductsProps) => {
  const { data: catalog = [], isLoading: loading } = useCatalogProducts();
  const addItem = useCartStore((state) => state.addItem);
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();

  const products = useMemo(() => {
    const slug = productType ? resolveProductCategorySlug(productType) : null;
    const sameCategory = slug
      ? catalog.filter((p) => resolveProductCategorySlug(p.node.productType) === slug)
      : [];
    const seen = new Set<string>([currentProductHandle]);
    const merged: ShopifyProduct[] = [];
    for (const product of [...sameCategory, ...catalog]) {
      const handle = product.node.handle;
      if (seen.has(handle)) continue;
      seen.add(handle);
      merged.push(product);
      if (merged.length >= 20) break;
    }
    return merged;
  }, [catalog, currentProductHandle, productType]);

  const handleAddToCart = (product: ShopifyProduct, e: React.MouseEvent) => {
    e.preventDefault();
    
    const defaultVariant = product.node.variants.edges[0]?.node;
    
    if (!defaultVariant || !defaultVariant.availableForSale) {
      toast.error(t("productDetail.unavailable"));
      return;
    }

    const cartItem = {
      product,
      variantId: defaultVariant.id,
      variantTitle: defaultVariant.title,
      price: defaultVariant.price,
      quantity: 1,
      selectedOptions: defaultVariant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success(t("cart.addToCart"), {
      description: product.node.title,
    });
  };

  if (loading) {
    return (
      <section className="border-t section-pad-y">
        <div className="container-shop">
          <h2 className="heading-section mb-6 md:mb-8">{t("productDetail.relatedProducts")}</h2>
          <div className={productGridFullClass}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="border-t bg-secondary/20 section-pad-y">
      <div className="container-shop">
        <h2 className="heading-section mb-6 text-center md:mb-8">
          {t("productDetail.relatedProducts")}
        </h2>
        
        <Carousel
          opts={{
            align: "start",
            dragFree: true,
          }}
          className="w-full shop-bleed-x"
        >
          <CarouselContent className="-ml-4 md:-ml-4">
            {products.map((product) => {
              const { node } = product;
              const price = node.priceRange.minVariantPrice;
              const compare = node.compareAtPriceRange?.minVariantPrice;
              const priceAmount = Number.parseFloat(price.amount);
              const compareAmount = compare ? Number.parseFloat(compare.amount) : 0;
              const showCompare = compareAmount > priceAmount && compareAmount > 0;
              const image = node.images.edges[0]?.node;
              const defaultVariant = node.variants.edges[0]?.node;

              return (
                <CarouselItem key={node.id} className={productCarouselBasisClass}>
                  <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <Link to={`/produto/${node.handle}`}>
                      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-secondary/30 to-secondary/10">
                        {image ? (
                          <img
                            src={image.url}
                            alt={image.altText || node.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <ShoppingCart className="h-8 w-8 opacity-20" />
                          </div>
                        )}
                        {!defaultVariant?.availableForSale && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full font-medium text-xs">
                              {t("productDetail.outOfStock")}
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <CardContent className="flex flex-1 flex-col gap-1.5 p-3 sm:p-3.5 md:p-4">
                      <Link to={`/produto/${node.handle}`}>
                        <h3 className="heading-card line-clamp-2 min-h-[2.7em] transition-colors group-hover:text-primary">
                          {node.title}
                        </h3>
                      </Link>
                      <p className="mt-auto flex flex-nowrap items-baseline gap-2 whitespace-nowrap text-price text-foreground">
                        {showCompare && (
                          <span className="text-xs font-normal tracking-normal text-muted-foreground line-through">
                            {formatMoney(compareAmount, compare?.currencyCode || price.currencyCode)}
                          </span>
                        )}
                        <span>{formatMoney(price.amount, price.currencyCode)}</span>
                      </p>
                    </CardContent>

                    <CardFooter className="p-3 pt-0 sm:p-3.5 sm:pt-0 md:p-4 md:pt-0">
                      <Button
                        onClick={(e) => handleAddToCart(product, e)}
                        variant="outline"
                        size="sm"
                        className="h-10 w-full border-foreground/15 px-3 text-sm font-medium shadow-none hover:border-primary hover:bg-primary hover:text-primary-foreground"
                        disabled={!defaultVariant?.availableForSale}
                      >
                        <ShoppingCart />
                        {defaultVariant?.availableForSale ? t("cart.addToCart") : t("productDetail.outOfStock")}
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-1 hidden md:flex" />
          <CarouselNext className="right-1 hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};
