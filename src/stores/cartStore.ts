import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ShopifyProduct, storefrontApiRequest } from '@/lib/shopify';
import { SHOPIFY_COUNTRY } from '@/lib/shopifyConfig';
import { CheckoutGuardError, MAX_CART_LINES, clampQuantity, enrichCartItemsWithShopify, isAllowedCheckoutUrl, sanitizeCartItems, verifyCartWithShopify } from '@/lib/checkoutGuard';
import { cartWeightGrams, isShippingWeightAllowed } from '@/lib/postShipping';

export interface CartItem {
  product: ShopifyProduct;
  variantId: string;
  variantTitle: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  quantity: number;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
}

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  
  addItem: (item: CartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  setCartId: (cartId: string) => void;
  setCheckoutUrl: (url: string) => void;
  setLoading: (loading: boolean) => void;
  createCheckout: () => Promise<void>;
}

const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

async function createStorefrontCheckout(items: CartItem[], retries = 3): Promise<{ url: string; id: string }> {
  const lines = items.map(item => ({
    quantity: item.quantity,
    merchandiseId: item.variantId,
  }));

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const data = await storefrontApiRequest(CART_CREATE_MUTATION, {
        input: {
          lines,
          buyerIdentity: { countryCode: SHOPIFY_COUNTRY },
          attributes: [{ key: "origem", value: "destinoshop.ch" }],
        },
      });
      if (!data?.data) throw new Error('No checkout response');

      if (data.data?.cartCreate?.userErrors?.length > 0) {
        throw new Error(`Cart creation failed: ${data.data.cartCreate.userErrors.map((e: any) => e.message).join(', ')}`);
      }

      const cart = data.data?.cartCreate?.cart;
      if (!cart?.checkoutUrl) {
        throw new Error('No checkout URL returned from Shopify');
      }

      const url = new URL(cart.checkoutUrl);
      url.searchParams.set('channel', 'online_store');
      if (!isAllowedCheckoutUrl(url.toString()) || !cart.id) {
        throw new CheckoutGuardError("redirect");
      }
      return { url: url.toString(), id: cart.id };
    } catch (error) {
      if (error instanceof CheckoutGuardError) throw error;
      console.error(`Checkout attempt ${attempt + 1} failed:`, error);
      if (attempt < retries - 1) {
        await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
      } else {
        throw error;
      }
    }
  }
  throw new Error('Checkout failed after retries');
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,

      addItem: (item) => {
        const quantity = clampQuantity(item.quantity);
        const [safe] = sanitizeCartItems([{ ...item, quantity }]);
        if (!safe) return;

        const { items } = get();
        const existingItem = items.find(i => i.variantId === safe.variantId);

        if (existingItem) {
          set({
            items: items.map(i =>
              i.variantId === safe.variantId
                ? { ...i, quantity: clampQuantity(i.quantity + quantity) }
                : i
            )
          });
        } else if (items.length < MAX_CART_LINES) {
          set({ items: [...items, safe] });
        }
      },

      updateQuantity: (variantId, quantity) => {
        const nextQuantity = clampQuantity(quantity);
        if (nextQuantity <= 0) {
          get().removeItem(variantId);
          return;
        }

        set({
          items: get().items.map(item =>
            item.variantId === variantId ? { ...item, quantity: nextQuantity } : item
          )
        });
      },

      removeItem: (variantId) => {
        set({
          items: get().items.filter(item => item.variantId !== variantId)
        });
      },

      clearCart: () => {
        set({ items: [], cartId: null, checkoutUrl: null });
      },

      setCartId: (cartId) => set({ cartId }),
      setCheckoutUrl: (checkoutUrl) => set({ checkoutUrl }),
      setLoading: (isLoading) => set({ isLoading }),

      createCheckout: async () => {
        const { items, setLoading } = get();
        if (items.length === 0) return;
        if (!isShippingWeightAllowed(cartWeightGrams(items))) {
          throw new CheckoutGuardError("shipping_weight");
        }

        setLoading(true);
        try {
          const verified = await verifyCartWithShopify(items);
          if (verified.items.length === 0) {
            set({ items: [] });
            throw new CheckoutGuardError("unavailable");
          }
          if (verified.changed) {
            set({ items: verified.items });
            throw new CheckoutGuardError(verified.removed ? "unavailable" : "price");
          }
          const checkout = await createStorefrontCheckout(verified.items);
          set({ checkoutUrl: checkout.url, cartId: checkout.id });
        } catch (error) {
          console.error('Failed to create checkout:', error);
          throw error;
        } finally {
          setLoading(false);
        }
      }
    }),
    {
      name: 'destino-shop-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: sanitizeCartItems(state.items),
        cartId: state.cartId,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        state.items = sanitizeCartItems(state.items);
        state.checkoutUrl = null;
        void enrichCartItemsWithShopify(state.items)
          .then((items) => {
            if (items.length > 0) {
              useCartStore.setState({ items });
            }
          })
          .catch((error) => {
            console.error("Failed to refresh cart weights from Shopify:", error);
          });
      },
    }
  )
);
