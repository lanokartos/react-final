import { create } from 'zustand';
import type { CartItem, Product } from '../types/shop';
import { persist } from 'zustand/middleware';

interface CartStore {
  items: CartItem[];
  addToCart: (product: Product) => void;
  changeQty: (productId: number, delta: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }

          return {
            items: [...state.items, { product, quantity: 1 }],
          };
        }),
      changeQty: (productId, delta) =>
        set((state) => {
          const existingItems = state.items
            .map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity + delta }
                : item,
            )
            .filter((item) => item.quantity > 0);
          return {
            items: existingItems,
          };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'shop-cart-storage' },
  ),
);
