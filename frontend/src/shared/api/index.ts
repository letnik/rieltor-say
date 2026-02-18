import { ApiResponse, ApiError } from '../types';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

// Request configuration
interface RequestConfig extends RequestInit {
  timeout?: number;
}

// Custom error class for API errors
class ApiException extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public field?: string,
    public details?: Record<string, any>,
  ) {
    super(message);
    this.name = 'ApiException';
  }
}

// Create request with timeout
const createRequestWithTimeout = (url: string, config: RequestConfig): Promise<Response> => {
  const { timeout = 10000, ...requestConfig } = config;

  return Promise.race([
    fetch(url, requestConfig),
    new Promise<Response>((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout),
    ),
  ]);
};

// Base API client
class ApiClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  // Set authorization token
  setAuthToken(token: string) {
    this.defaultHeaders = {
      ...this.defaultHeaders,
      Authorization: `Bearer ${token}`,
    };
  }

  // Remove authorization token
  removeAuthToken() {
    const { Authorization, ...headers } = this.defaultHeaders as any;
    this.defaultHeaders = headers;
  }

  // Build full URL
  private buildUrl(endpoint: string): string {
    if (endpoint.startsWith('/')) {
      return `${this.baseUrl}${endpoint}`;
    }
    return `${this.baseUrl}/${endpoint}`;
  }

  // Handle API response
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    let data: any;
    try {
      data = isJson ? await response.json() : await response.text();
    } catch (error) {
      throw new ApiException('Failed to parse response', response.status, 'PARSE_ERROR');
    }

    if (!response.ok) {
      const error: ApiError = data.error || data;
      throw new ApiException(
        error.message || 'Request failed',
        response.status,
        error.code,
        error.field,
        error.details,
      );
    }

    // Check if response is already in ApiResponse format
    if (data && typeof data === 'object' && 'success' in data && 'data' in data) {
      return data;
    }

    // Wrap raw backend response in ApiResponse format
    return {
      success: true,
      data: data,
      message: 'Success',
    };
  }

  // Generic request method
  private async request<T>(endpoint: string, config: RequestConfig = {}): Promise<ApiResponse<T>> {
    const url = this.buildUrl(endpoint);

    const requestConfig: RequestConfig = {
      ...config,
      headers: {
        ...this.defaultHeaders,
        ...config.headers,
      },
    };

    try {
      const response = await createRequestWithTimeout(url, requestConfig);
      return await this.handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiException) {
        throw error;
      }

      throw new ApiException(
        error instanceof Error ? error.message : 'Unknown error',
        0,
        'NETWORK_ERROR',
      );
    }
  }

  // GET request
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    let url = this.buildUrl(endpoint);

    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach((v) => searchParams.append(key, String(v)));
          } else {
            searchParams.set(key, String(value));
          }
        }
      });

      const queryString = searchParams.toString();
      if (queryString) {
        url += `?${queryString}`;
      }
    }

    return this.request<T>(endpoint, { method: 'GET' });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const config: RequestConfig = { method: 'POST' };

    if (data instanceof FormData) {
      config.body = data;
      const { 'Content-Type': _, ...headers } = this.defaultHeaders as any;
      config.headers = headers;
    } else if (data) {
      config.body = JSON.stringify(data);
    }

    return this.request<T>(endpoint, config);
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const config: RequestConfig = { method: 'PUT' };

    if (data instanceof FormData) {
      config.body = data;
      const { 'Content-Type': _, ...headers } = this.defaultHeaders as any;
      config.headers = headers;
    } else if (data) {
      config.body = JSON.stringify(data);
    }

    return this.request<T>(endpoint, config);
  }

  // PATCH request
  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const config: RequestConfig = { method: 'PATCH' };

    if (data instanceof FormData) {
      config.body = data;
      const { 'Content-Type': _, ...headers } = this.defaultHeaders as any;
      config.headers = headers;
    } else if (data) {
      config.body = JSON.stringify(data);
    }

    return this.request<T>(endpoint, config);
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // ===== FAVORITES API =====

  async getFavorites(): Promise<ApiResponse<any>> {
    return this.get('/users/favorites');
  }

  async addToFavorites(listingId: string): Promise<ApiResponse<any>> {
    return this.post('/users/favorites', { listingId });
  }

  async removeFromFavorites(listingId: string): Promise<ApiResponse<any>> {
    return this.delete(`/users/favorites/${listingId}`);
  }

  async checkFavoriteStatus(listingId: string): Promise<ApiResponse<any>> {
    return this.get(`/users/favorites/${listingId}/check`);
  }

  async toggleFavorite(listingId: string): Promise<ApiResponse<any>> {
    const statusResponse = await this.checkFavoriteStatus(listingId);
    if (statusResponse.success && statusResponse.data.isFavorite) {
      return this.removeFromFavorites(listingId);
    }
    return this.addToFavorites(listingId);
  }
}

// Create default API client instance
const getApiBaseUrl = () => process.env.NEXT_PUBLIC_API_URL || '/api';

export const apiClient = new ApiClient(getApiBaseUrl());

// Utility functions for common operations
export const api = {
  // Authentication
  auth: {
    login: (email: string, password: string) =>
      apiClient.post('/auth/login', { email, password }),
    register: (userData: any) => apiClient.post('/auth/register', userData),
    logout: () => apiClient.post('/auth/logout'),
    refresh: () => apiClient.post('/auth/refresh'),
    forgotPassword: (email: string) => apiClient.post('/auth/forgot-password', { email }),
    resetPassword: (token: string, password: string) =>
      apiClient.post('/auth/reset-password', { token, password }),
  },

  // Properties
  properties: {
    getAll: (params?: any) => apiClient.get('/properties', params),
    getById: (id: string) => apiClient.get(`/properties/${id}`),
    create: (data: any) => apiClient.post('/properties', data),
    update: (id: string, data: any) => apiClient.put(`/properties/${id}`, data),
    delete: (id: string) => apiClient.delete(`/properties/${id}`),
    search: (filters: any) => apiClient.post('/properties/search', filters),
    uploadImages: (id: string, files: FormData) => apiClient.post(`/properties/${id}/images`, files),
  },

  // Users
  users: {
    getProfile: () => apiClient.get('/users/profile'),
    updateProfile: (data: any) => apiClient.put('/users/profile', data),
    uploadAvatar: (file: FormData) => apiClient.post('/users/avatar', file),
    getRealtors: (params?: any) => apiClient.get('/users/realtors', params),
    getRealtorById: (id: string) => apiClient.get(`/users/realtors/${id}`),
  },

  // Favorites
  favorites: {
    getAll: () => apiClient.getFavorites(),
    add: (listingId: string) => apiClient.addToFavorites(listingId),
    remove: (listingId: string) => apiClient.removeFromFavorites(listingId),
    check: (listingId: string) => apiClient.checkFavoriteStatus(listingId),
    toggle: (listingId: string) => apiClient.toggleFavorite(listingId),
  },

  // Reviews
  reviews: {
    getByRealtor: (realtorId: string, params?: any) =>
      apiClient.get(`/reviews/realtor/${realtorId}`, params),
    create: (data: any) => apiClient.post('/reviews', data),
    update: (id: string, data: any) => apiClient.put(`/reviews/${id}`, data),
    delete: (id: string) => apiClient.delete(`/reviews/${id}`),
  },

  // Messages
  messages: {
    getChats: () => apiClient.get('/messages/chats'),
    getChatMessages: (chatId: string, params?: any) =>
      apiClient.get(`/messages/chats/${chatId}`, params),
    sendMessage: (chatId: string, data: any) =>
      apiClient.post(`/messages/chats/${chatId}`, data),
    markAsRead: (chatId: string) => apiClient.patch(`/messages/chats/${chatId}/read`),
  },

  // Analytics
  analytics: {
    getPropertyStats: (propertyId: string) =>
      apiClient.get(`/analytics/properties/${propertyId}`),
    getRealtorStats: () => apiClient.get('/analytics/realtor'),
  },

  // Moderation
  moderation: {
    getPendingProperties: (params?: any) => apiClient.get('/moderation/properties', params),
    approveProperty: (id: string, data?: any) =>
      apiClient.post(`/moderation/properties/${id}/approve`, data),
    rejectProperty: (id: string, data: any) =>
      apiClient.post(`/moderation/properties/${id}/reject`, data),
    getReports: (params?: any) => apiClient.get('/moderation/reports', params),
  },

  // Misc
  misc: {
    getRegions: () => apiClient.get('/misc/regions'),
    getCities: (regionId?: string) =>
      apiClient.get('/misc/cities', regionId ? { regionId } : undefined),
    getDistricts: (cityId: string) => apiClient.get('/misc/districts', { cityId }),
  },
};

// Export types and client
export { ApiClient, ApiException };
export type { RequestConfig };
