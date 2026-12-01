import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/axios';
import toast from 'react-hot-toast';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      fetchCart: async () => {
        try {
          const res = await api.get('/cart');
          set({ items: res.data.cart.items || [] });
        } catch {
          set({ items: [] });
        }
      },

      addToCart: async (productId, size, quantity = 1) => {
        set({ isLoading: true });
        try {
          const res = await api.post('/cart', { productId, size, quantity });
          set({ items: res.data.cart.items, isLoading: false });
          toast.success('Added to cart!');
          return true;
        } catch (err) {
          set({ isLoading: false });
          toast.error(err.response?.data?.message || 'Failed to add to cart');
          return false;
        }
      },

      updateItem: async (itemId, quantity) => {
        try {
          const res = await api.put(`/cart/${itemId}`, { quantity });
          set({ items: res.data.cart.items });
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to update cart');
        }
      },

      removeItem: async (itemId) => {
        try {
          await api.delete(`/cart/${itemId}`);
          set((state) => ({
            items: state.items.filter((item) => item._id !== itemId),
          }));
          toast.success('Item removed');
        } catch (err) {
          toast.error('Failed to remove item');
        }
      },

      clearCart: async () => {
        try {
          await api.delete('/cart');
          set({ items: [] });
        } catch {}
      },

      getTotalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0),

      getTotalAmount: () =>
        get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'rajeshahi-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export default useCartStore;
