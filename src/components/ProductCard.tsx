import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShopifyProduct } from "@/lib/shopify";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { useTranslation } from "@/lib/translations";
import { useProductTranslation } from "@/hooks/useProductTranslation";
import { useFormatMoney } from "@/lib/money";
import { PRODUCT_PLACEHOLDER_SRC } from "@/lib/categoryAssets";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore(state => state.addItem);
  const { node } = product;
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();
  const { translatedTitle } = useProductTranslation(node.title, "");
  
  const price = node.priceRange.minVariantPrice;
  const compare = node.compareAtPriceRange?.minVariantPrice;
  const priceAmount = Number.parseFloat(price.amount);
  const compareAmount = compare ? Number.parseFloat(compare.amount) : 0;
  const showCompare = compareAmount > priceAmount && compareAmount > 0;
  const image = node.images.edges[0]?.node;
  const defaultVariant = node.variants.edges[0]?.node;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    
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
      selectedOptions: defaultVariant.selectedOptions || []
    };
    
    addItem(cartItem);
    toast.success(t("cart.addToCart"), {
      description: translatedTitle,
    });
  };

  return (
    <Card className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
      <Link to={`/produto/${node.handle}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-secondary/40">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || translatedTitle}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={PRODUCT_PLACEHOLDER_SRC}
              alt=""
              className="h-full w-full object-cover opacity-90"
              loading="lazy"
            />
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
          <h3 className="heading-card line-clamp-2 min-h-[2.7em] group-hover:text-primary">
            {translatedTitle}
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
        {defaultVariant?.availableForSale ? (
          <Button
            onClick={handleAddToCart}
            variant="outline"
            size="sm"
            className="h-10 w-full border-foreground/15 px-3 text-sm font-medium shadow-none hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingCart />
            {t("cart.addToCart")}
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="h-10 w-full cursor-not-allowed border-destructive/40 px-3 text-sm font-medium text-destructive opacity-60 shadow-none"
            disabled
          >
            {t("productDetail.outOfStock")}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
