import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart, CartItem, Template } from '@/types';

interface CartStore {
  cart: Cart;
  addToCart: (template: Template) => void;
  removeFromCart: (templateId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: {
        items: [],
        total: 0,
      },
      addToCart: (template) => {
        const { cart } = get();
        const existingItem = cart.items.find(
          (item) => item.template.id === template.id
        );

        if (existingItem) {
          // Template already in cart
          return;
        }

        const newCart = {
          items: [...cart.items, { template, quantity: 1 }],
          total: cart.total + template.price,
        };

        set({ cart: newCart });
      },
      removeFromCart: (templateId) => {
        const { cart } = get();
        const itemToRemove = cart.items.find(
          (item) => item.template.id === templateId
        );

        if (!itemToRemove) return;

        const newCart = {
          items: cart.items.filter((item) => item.template.id !== templateId),
          total: cart.total - itemToRemove.template.price,
        };

        set({ cart: newCart });
      },
      clearCart: () => {
        set({ cart: { items: [], total: 0 } });
      },
      getCartTotal: () => {
        const { cart } = get();
        return cart.items.reduce((total, item) => total + item.template.price, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
