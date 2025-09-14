import { apiClient } from '@/lib/apiClient';
import { User, LoginCredentials, SignupData, ApiResponse } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>> {
    return apiClient.post('/auth/login', credentials);
  },

  async signup(data: SignupData): Promise<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>> {
    return apiClient.post('/auth/signup', data);
  },

  async logout(): Promise<ApiResponse<void>> {
    return apiClient.post('/auth/logout');
  },

  async refreshToken(refreshToken: string): Promise<ApiResponse<{ accessToken: string; refreshToken: string }>> {
    return apiClient.post('/auth/refresh', { refreshToken });
  },

  async getMe(): Promise<ApiResponse<User>> {
    return apiClient.get('/users/me');
  },

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return apiClient.put('/users/me', data);
  },
};
