import { ApiResponse, ApiError } from '../types';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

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
    return `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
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

    console.log('Making request to:', url);
    console.log('Request config:', requestConfig);

    try {
      const response = await createRequestWithTimeout(url, requestConfig);
      console.log('Response status:', response.status);
      return await this.handleResponse<T>(response);
    } catch (error) {
      console.error('Request error:', error);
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
    const url = new URL(this.buildUrl(endpoint));

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach((v) => url.searchParams.append(key, String(v)));
          } else {
            url.searchParams.set(key, String(value));
          }
        }
      });
    }

    return this.request<T>(url.pathname + url.search, {
      method: 'GET',
    });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const config: RequestConfig = {
      method: 'POST',
    };

    if (data instanceof FormData) {
      config.body = data;
      // Remove Content-Type header for FormData (browser will set it automatically)
      const { 'Content-Type': _, ...headers } = this.defaultHeaders as any;
      config.headers = headers;
    } else if (data) {
      config.body = JSON.stringify(data);
    }

    return this.request<T>(endpoint, config);
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const config: RequestConfig = {
      method: 'PUT',
    };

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
    const config: RequestConfig = {
      method: 'PATCH',
    };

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
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  // ===== FAVORITES API =====

  // Get user's favorite listings
  async getFavorites(): Promise<ApiResponse<any>> {
    return this.get('/users/favorites');
  }

  // Add listing to favorites
  async addToFavorites(listingId: string): Promise<ApiResponse<any>> {
    return this.post('/users/favorites', { listingId });
  }

  // Remove listing from favorites
  async removeFromFavorites(listingId: string): Promise<ApiResponse<any>> {
    return this.delete(`/users/favorites/${listingId}`);
  }

  // Check if listing is in favorites
  async checkFavoriteStatus(listingId: string): Promise<ApiResponse<any>> {
    return this.get(`/users/favorites/${listingId}/check`);
  }

  // Toggle favorite status
  async toggleFavorite(listingId: string): Promise<ApiResponse<any>> {
    try {
      const statusResponse = await this.checkFavoriteStatus(listingId);

      if (statusResponse.success && statusResponse.data.isFavorite) {
        return this.removeFromFavorites(listingId);
      } else {
        return this.addToFavorites(listingId);
      }
    } catch (error) {
      throw error;
    }
  }
}

// Create default API client instance
export const apiClient = new ApiClient();

// Utility functions for common operations
export const api = {
  // Authentication
  auth: {
    login: (email: string, password: string) => apiClient.post('/auth/login', { email, password }),
    register: (userData: any) => apiClient.post('/auth/register', userData),
    logout: () => apiClient.post('/auth/logout'),
    refresh: () => apiClient.post('/auth/refresh'),
    forgotPassword: (email: string) => apiClient.post('/auth/forgot-password', { email }),
    resetPassword: (token: string, password: string) =>
      apiClient.post('/auth/reset-password', { token, password }),
  },

  // Properties
  properties: {
    getAll: (params?: any) => apiClient.get('/listings', params),
    getById: (id: string) => apiClient.get(`/listings/${id}`),
    create: (data: any) => apiClient.post('/listings', data),
    update: (id: string, data: any) => apiClient.put(`/listings/${id}`, data),
    delete: (id: string) => apiClient.delete(`/listings/${id}`),
    search: (filters: any) => apiClient.post('/listings/search', filters),
    uploadImages: (id: string, files: FormData) => apiClient.post(`/listings/${id}/images`, files),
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
      apiClient.get(`/api/reviews/realtor/${realtorId}`, params),
    create: (data: any) => apiClient.post('/api/reviews', data),
    update: (id: string, data: any) => apiClient.put(`/api/reviews/${id}`, data),
    delete: (id: string) => apiClient.delete(`/api/reviews/${id}`),
  },

  // Messages
  messages: {
    getChats: () => apiClient.get('/api/messages/chats'),
    getChatMessages: (chatId: string, params?: any) =>
      apiClient.get(`/api/messages/chats/${chatId}`, params),
    sendMessage: (chatId: string, data: any) =>
      apiClient.post(`/api/messages/chats/${chatId}`, data),
    markAsRead: (chatId: string) => apiClient.patch(`/api/messages/chats/${chatId}/read`),
  },

  // Analytics
  analytics: {
    getPropertyStats: (propertyId: string) =>
      apiClient.get(`/api/analytics/properties/${propertyId}`),
    getRealtorStats: () => apiClient.get('/api/analytics/realtor'),
  },

  // Moderation
  moderation: {
    getPendingProperties: (params?: any) => apiClient.get('/api/moderation/properties', params),
    approveProperty: (id: string, data?: any) =>
      apiClient.post(`/api/moderation/properties/${id}/approve`, data),
    rejectProperty: (id: string, data: any) =>
      apiClient.post(`/api/moderation/properties/${id}/reject`, data),
    getReports: (params?: any) => apiClient.get('/api/moderation/reports', params),
  },

  // Misc
  misc: {
    getRegions: () => apiClient.get('/api/misc/regions'),
    getCities: (regionId?: string) =>
      apiClient.get('/api/misc/cities', regionId ? { regionId } : undefined),
    getDistricts: (cityId: string) => apiClient.get('/api/misc/districts', { cityId }),
  },
};

// Export types and client
export { ApiClient, ApiException };
export type { RequestConfig };
