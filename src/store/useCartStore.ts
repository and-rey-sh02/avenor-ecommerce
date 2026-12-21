import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem, Order, CustomerInfo } from '../types';

interface CartStore {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: Product[];
  orders: Order[];
  
  // Cart Actions
  addToCart: (product: Product, selectedSize: string, selectedColor?: string, quantity?: number) => void;
  removeFromCart: (productId: string, selectedSize: string) => void;
  updateQuantity: (productId: string, selectedSize: string, delta: number) => void;
  clearCart: () => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Recently Viewed
  addRecentlyViewed: (product: Product) => void;

  // Order Placement
  placeOrder: (customer: CustomerInfo) => Order;

  // Derived Helpers
  getTotalCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      recentlyViewed: [],
      orders: [],

      addToCart: (product, selectedSize, selectedColor = product.colors[0] || 'Default', quantity = 1) => {
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (item) => item.product.id === product.id && item.selectedSize === selectedSize
          );

          if (existingIndex > -1) {
            const updatedCart = [...state.cart];
            updatedCart[existingIndex].quantity += quantity;
            return { cart: updatedCart };
          } else {
            return {
              cart: [
                ...state.cart,
                {
                  product,
                  selectedSize,
                  selectedColor,
                  quantity,
                },
              ],
            };
          }
        });
      },

      removeFromCart: (productId, selectedSize) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.product.id === productId && item.selectedSize === selectedSize)
          ),
        }));
      },

      updateQuantity: (productId, selectedSize, delta) => {
        set((state) => {
          const updatedCart = state.cart
            .map((item) => {
              if (item.product.id === productId && item.selectedSize === selectedSize) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
              }
              return item;
            })
            .filter(Boolean) as CartItem[];

          return { cart: updatedCart };
        });
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) => {
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        });
      },

      isInWishlist: (productId) => {
        return get().wishlist.includes(productId);
      },

      addRecentlyViewed: (product) => {
        set((state) => {
          const filtered = state.recentlyViewed.filter((p) => p.id !== product.id);
          return {
            recentlyViewed: [product, ...filtered].slice(0, 6),
          };
        });
      },

      placeOrder: (customer) => {
        const state = get();
        const subtotal = state.getSubtotal();
        const shippingFee = subtotal > 500 ? 0 : 25;
        const total = subtotal + shippingFee;

        const newOrder: Order = {
          id: 'ord-' + Date.now(),
          orderNumber: 'AVN-' + Math.floor(100000 + Math.random() * 900000),
          createdAt: new Date().toISOString(),
          customer,
          items: state.cart.map((item) => ({
            productId: item.product.id,
            title: item.product.title,
            price: item.product.price,
            size: item.selectedSize,
            color: item.selectedColor,
            quantity: item.quantity,
            image: item.product.images[0]?.url || '',
          })),
          subtotal,
          shippingFee,
          total,
          status: 'completed',
        };

        set((s) => ({
          orders: [newOrder, ...s.orders],
          cart: [],
        }));

        return newOrder;
      },

      getTotalCount: () => {
        return get().cart.reduce((sum, item) => sum + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },
    }),
    {
      name: 'avenor-cart-storage',
    }
  )
);
