import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Cart, CartItem, Product } from '@/types';
import { apiClient } from '@/lib/apiClient';
import { toast } from 'react-hot-toast';
import { TOAST_MESSAGES } from '@/constants';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  
  // Actions
  fetchCart: () => Promise<void>;
  addToCart: (product: Product, quantity?: number) => Promise<boolean>;
  updateCartItem: (productId: string, quantity: number) => Promise<boolean>;
  removeFromCart: (productId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  getCartItemCount: () => number;
  getCartTotal: () => number;
  hydrate: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: null,
      isLoading: false,

      fetchCart: async () => {
        if (!apiClient.isAuthenticated()) {
          return;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.get('/cart');
          
          if (response.success && response.data) {
            set({ 
              cart: response.data, 
              isLoading: false 
            });
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          set({ isLoading: false });
          console.error('Failed to fetch cart:', error);
        }
      },

      addToCart: async (product: Product, quantity = 1) => {
        if (!apiClient.isAuthenticated()) {
          toast.error('Please login to add items to cart');
          return false;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.post('/cart', {
            productId: product.id,
            quantity,
          });
          
          if (response.success && response.data) {
            set({ 
              cart: response.data, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.CART_ADD);
            return true;
          }
          
          throw new Error(response.error || 'Failed to add to cart');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.CART_ADD);
          return false;
        }
      },

      updateCartItem: async (productId: string, quantity: number) => {
        if (!apiClient.isAuthenticated()) {
          return false;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.put('/cart', {
            productId,
            quantity,
          });
          
          if (response.success && response.data) {
            set({ 
              cart: response.data, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.CART_UPDATE);
            return true;
          }
          
          throw new Error(response.error || 'Failed to update cart');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.CART_UPDATE);
          return false;
        }
      },

      removeFromCart: async (productId: string) => {
        if (!apiClient.isAuthenticated()) {
          return false;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.delete(`/cart/${productId}`);
          
          if (response.success && response.data) {
            set({ 
              cart: response.data, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.CART_REMOVE);
            return true;
          }
          
          throw new Error(response.error || 'Failed to remove from cart');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.CART_UPDATE);
          return false;
        }
      },

      clearCart: async () => {
        if (!apiClient.isAuthenticated()) {
          return false;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.delete('/cart/clear');
          
          if (response.success) {
            set({ 
              cart: null, 
              isLoading: false 
            });
            
            toast.success('Cart cleared');
            return true;
          }
          
          throw new Error(response.error || 'Failed to clear cart');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || 'Failed to clear cart');
          return false;
        }
      },

      getCartItemCount: () => {
        const { cart } = get();
        return cart?.totalItems || 0;
      },

      getCartTotal: () => {
        const { cart } = get();
        return cart?.totalPrice || 0;
      },

      hydrate: () => {
        // Fetch cart data on app start if authenticated
        if (apiClient.isAuthenticated()) {
          get().fetchCart();
        }
      },
    }),
    {
      name: 'cart-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // Only persist cart data, not loading states
        cart: state.cart,
      }),
      onRehydrateStorage: () => (state) => {
        // Hydrate cart state on app start
        if (state) {
          state.hydrate();
        }
      },
    }
  )
);
