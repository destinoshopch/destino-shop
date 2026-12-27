import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";

import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { useTranslation } from "@/lib/translations";
import { useFormatMoney } from "@/lib/money";
import { useUi } from "@/lib/uiCopy";
import {
  cartWeightGrams,
  formatCartWeight,
  isShippingWeightAllowed,
  postPacEconomyChf,
  postParcelCount,
  postTierKey,
} from "@/lib/postShipping";
import { CheckoutGuardError, isAllowedCheckoutUrl } from "@/lib/checkoutGuard";

interface CartDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
}

export const CartDrawer = ({ open, onOpenChange, showTrigger = true }: CartDrawerProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  
  const isOpen = open !== undefined ? open : internalOpen;
  const setIsOpen = onOpenChange || setInternalOpen;
  
  const { 
    items, 
    isLoading, 
    updateQuantity, 
    removeItem, 
    createCheckout 
  } = useCartStore();
  const { t, language } = useTranslation();
  const ui = useUi();
  const formatMoney = useFormatMoney();
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);
  const currency = items[0]?.price.currencyCode || "CHF";
  const weightGrams = cartWeightGrams(items);
  const shippingAllowed = isShippingWeightAllowed(weightGrams);
  const shipping = postPacEconomyChf(weightGrams);
  const parcels = postParcelCount(weightGrams);
  const total = subtotal + (shipping ?? 0);
  const whatsappUrl = `https://wa.me/41766277177?text=${encodeURIComponent(ui.whatsappMessage)}`;

  const handleCheckout = async () => {
    // Open window immediately on user gesture to avoid popup blockers on mobile Safari
    const checkoutWindow = window.open('about:blank', '_blank');
    
    try {
      await createCheckout();
      const checkoutUrl = useCartStore.getState().checkoutUrl;
      if (!checkoutUrl || !isAllowedCheckoutUrl(checkoutUrl)) {
        checkoutWindow?.close();
        toast.error(t("cart.checkoutError"));
        return;
      }
      if (checkoutWindow) {
        checkoutWindow.location.href = checkoutUrl;
        setIsOpen(false);
      } else {
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error('Checkout failed:', error);
      checkoutWindow?.close();
      const reason = error instanceof CheckoutGuardError ? error.reason : "";
      const message =
        reason === "price"
          ? t("cart.priceUpdated")
          : reason === "unavailable"
            ? t("cart.unavailable")
            : reason === "shipping_weight"
              ? t("cart.shippingOverLimit")
              : t("cart.checkoutError");
      toast.error(message);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      {showTrigger && (
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="relative lg:h-11 lg:w-11" aria-label={ui.cart}>
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-accent">
                {totalItems}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
      )}
      
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0 flex-row items-center gap-3 space-y-0 pr-8 text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <SheetTitle className="text-base">{t("cart.title")}</SheetTitle>
            <SheetDescription>
              {totalItems === 0 ? t("cart.empty") : `${totalItems} ${totalItems === 1 ? t("cart.item") : t("cart.items")} ${t("cart.inCart")}`}
            </SheetDescription>
          </div>
        </SheetHeader>
        
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t("cart.empty")}</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-3 rounded-2xl border p-3">
                      <div className="w-16 h-16 bg-secondary/20 rounded-md overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img
                            src={item.product.node.images.edges[0].node.url}
                            alt={item.product.node.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate text-sm font-medium">{item.product.node.title}</h4>
                        {item.selectedOptions.some((option) => option.value && option.value !== "Default Title") && (
                          <p className="text-xs text-muted-foreground">
                            {item.selectedOptions
                              .map((option) => option.value)
                              .filter((value) => value && value !== "Default Title")
                              .join(" · ")}
                          </p>
                        )}
                        <p className="text-sm font-semibold">
                          {formatMoney(item.price.amount, item.price.currencyCode)}
                        </p>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9"
                          aria-label={ui.removeItem}
                          onClick={() => removeItem(item.variantId)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        
                        <div className="flex h-9 items-center rounded-full border border-foreground/15">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9"
                            aria-label={ui.decreaseQty}
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-5 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9"
                            aria-label={ui.increaseQty}
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-4 flex-shrink-0 space-y-3 border-t bg-background pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("cart.subtotal")}</span>
                  <span>{formatMoney(subtotal, currency)}</span>
                </div>
                {shippingAllowed && shipping !== null && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{t("cart.shipping")}</span>
                    <span>{formatMoney(shipping, currency)}</span>
                  </div>
                )}
                <p className="text-xs leading-snug text-muted-foreground">
                  {shippingAllowed
                    ? `${t("cart.shippingNote")} · ${t("cart.weightRule")} · ${formatCartWeight(weightGrams, language)} · ${parcels > 1 ? `${parcels} ${t("cart.parcels")}` : t(`cart.${postTierKey(weightGrams)}`)}`
                    : `${t("cart.weightRule")} · ${formatCartWeight(weightGrams, language)}`}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{t("cart.total")}</span>
                  <span className="text-lg font-semibold">
                    {formatMoney(shippingAllowed ? total : subtotal, currency)}
                  </span>
                </div>
                {!shippingAllowed && (
                  <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs leading-relaxed text-foreground">
                    {t("cart.shippingOverLimit")}{" "}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-2"
                    >
                      WhatsApp
                    </a>
                  </p>
                )}
                <p className="text-xs leading-snug text-muted-foreground">{t("cart.shopifyCheckout")}</p>

                <Button
                  onClick={handleCheckout}
                  className="h-11 w-full shadow-none"
                  disabled={items.length === 0 || isLoading || !shippingAllowed}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t("cart.creatingCheckout")}
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {t("cart.checkout")}
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
