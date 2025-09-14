import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, LoginCredentials, SignupData } from '@/types';
import { apiClient } from '@/lib/apiClient';
import { toast } from 'react-hot-toast';
import { TOAST_MESSAGES } from '@/constants';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<boolean>;
  clearAuth: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true });
        try {
          const response = await apiClient.post('/auth/login', credentials);
          
          if (response.success && response.data) {
            const { user, accessToken, refreshToken } = response.data;
            
            // Store tokens in httpOnly cookies via API client
            apiClient.setAuthTokens(accessToken, refreshToken);
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.LOGIN);
            return true;
          }
          
          throw new Error(response.error || 'Login failed');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.LOGIN);
          return false;
        }
      },

      signup: async (data: SignupData) => {
        set({ isLoading: true });
        try {
          const response = await apiClient.post('/auth/signup', data);
          
          if (response.success && response.data) {
            const { user, accessToken, refreshToken } = response.data;
            
            // Store tokens in httpOnly cookies via API client
            apiClient.setAuthTokens(accessToken, refreshToken);
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.SIGNUP);
            return true;
          }
          
          throw new Error(response.error || 'Signup failed');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.SIGNUP);
          return false;
        }
      },

      logout: () => {
        apiClient.clearAuth();
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false 
        });
        toast.success(TOAST_MESSAGES.SUCCESS.LOGOUT);
      },

      fetchUser: async () => {
        if (!apiClient.isAuthenticated()) {
          return;
        }

        set({ isLoading: true });
        try {
          const response = await apiClient.get('/users/me');
          
          if (response.success && response.data) {
            set({ 
              user: response.data, 
              isAuthenticated: true, 
              isLoading: false 
            });
          } else {
            throw new Error('Failed to fetch user');
          }
        } catch (error) {
          // If user fetch fails, clear auth state
          get().clearAuth();
        }
      },

      updateUser: async (data: Partial<User>) => {
        set({ isLoading: true });
        try {
          const response = await apiClient.put('/users/me', data);
          
          if (response.success && response.data) {
            set({ 
              user: response.data, 
              isLoading: false 
            });
            
            toast.success(TOAST_MESSAGES.SUCCESS.PROFILE_UPDATE);
            return true;
          }
          
          throw new Error(response.error || 'Update failed');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.error || TOAST_MESSAGES.ERROR.PROFILE_UPDATE);
          return false;
        }
      },

      clearAuth: () => {
        apiClient.clearAuth();
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false 
        });
      },

      hydrate: () => {
        // Check if user is authenticated on app start
        const isAuth = apiClient.isAuthenticated();
        if (isAuth) {
          set({ isAuthenticated: true });
          // Fetch user data
          get().fetchUser();
        }
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // Only persist user data, not loading states
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        // Hydrate auth state on app start
        if (state) {
          state.hydrate();
        }
      },
    }
  )
);
