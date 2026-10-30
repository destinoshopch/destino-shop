import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { getProducts, ShopifyProduct } from "@/lib/shopify";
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

interface RelatedProductsProps {
  currentProductHandle: string;
  productType?: string;
}

export const RelatedProducts = ({ currentProductHandle, productType }: RelatedProductsProps) => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const [typed, catalog] = await Promise.all([
          productType ? getProducts(24, `product_type:${productType}`) : Promise.resolve([]),
          getProducts(40),
        ]);
        const seen = new Set<string>([currentProductHandle]);
        const merged: ShopifyProduct[] = [];
        for (const product of [...typed, ...catalog]) {
          const handle = product.node.handle;
          if (seen.has(handle)) continue;
          seen.add(handle);
          merged.push(product);
          if (merged.length >= 20) break;
        }
        setProducts(merged);
      } catch (error) {
        console.error("Error loading related products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [currentProductHandle, productType]);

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
      <section className="py-12 border-t">
        <div className="container-shop">
          <h2 className="text-2xl font-bold mb-8">{t("productDetail.relatedProducts")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
    <section className="py-12 border-t bg-secondary/20">
      <div className="container-shop">
        <h2 className="text-2xl font-bold mb-8 text-center">
          {t("productDetail.relatedProducts")}
        </h2>
        
        <Carousel
          opts={{
            align: "start",
            dragFree: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3">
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
                <CarouselItem
                  key={node.id}
                  className="basis-[46%] pl-3 sm:basis-[32%] md:basis-[24%] lg:basis-[19%]"
                >
                  <Card className="group h-full overflow-hidden rounded-2xl border bg-card shadow-sm">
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

                    <CardContent className="p-3 space-y-1">
                      <Link to={`/produto/${node.handle}`}>
                        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors min-h-[2.5rem]">
                          {node.title}
                        </h3>
                      </Link>
                      <p className="flex flex-nowrap items-baseline gap-2 whitespace-nowrap text-lg font-bold text-foreground">
                        {showCompare && (
                          <span className="text-xs font-normal text-muted-foreground line-through">
                            {formatMoney(compareAmount, compare?.currencyCode || price.currencyCode)}
                          </span>
                        )}
                        <span>{formatMoney(price.amount, price.currencyCode)}</span>
                      </p>
                    </CardContent>

                    <CardFooter className="p-3 pt-0">
                      <Button
                        onClick={(e) => handleAddToCart(product, e)}
                        variant="outline"
                        size="sm"
                        className="h-9 w-full border-foreground/15 px-3 text-xs font-medium shadow-none hover:border-primary hover:bg-primary hover:text-primary-foreground"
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
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>
      </div>
    </section>
  );
};
