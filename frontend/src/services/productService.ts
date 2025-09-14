import { apiClient } from '@/lib/apiClient';
import { Product, ProductFilters, ApiResponse, PaginatedResponse } from '@/types';

export const productService = {
  async getProducts(filters?: ProductFilters & { page?: number; limit?: number }): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    const queryString = params.toString();
    const url = queryString ? `/products?${queryString}` : '/products';
    
    return apiClient.get(url);
  },

  async getProduct(id: string): Promise<ApiResponse<Product>> {
    return apiClient.get(`/products/${id}`);
  },

  async getProductBySlug(slug: string): Promise<ApiResponse<Product>> {
    return apiClient.get(`/products/slug/${slug}`);
  },

  async searchProducts(query: string, filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const params = new URLSearchParams({ q: query });
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    return apiClient.get(`/products/search?${params.toString()}`);
  },

  async getFeaturedProducts(): Promise<ApiResponse<Product[]>> {
    return apiClient.get('/products/featured');
  },

  async getRelatedProducts(productId: string): Promise<ApiResponse<Product[]>> {
    return apiClient.get(`/products/${productId}/related`);
  },
};
