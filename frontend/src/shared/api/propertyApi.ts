import { AddListingData, Property, ApiResponse } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class PropertyApi {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = localStorage.getItem('accessToken');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Отримання списку об'єктів
  async getProperties(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    typeId?: number;
    minPrice?: number;
    maxPrice?: number;
    district?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<ApiResponse<{ properties: Property[]; pagination: any }>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
    }

    return this.request<{ properties: Property[]; pagination: any }>(
      `/properties?${searchParams.toString()}`
    );
  }

  // Отримання об'єкта за ID
  async getPropertyById(id: string): Promise<ApiResponse<Property>> {
    return this.request<Property>(`/properties/${id}`);
  }

  // Створення нового об'єкта
  async createProperty(propertyData: Partial<AddListingData>): Promise<ApiResponse<Property>> {
    // Трансформуємо дані з форми в формат API
    const apiData = this.transformFormDataToApi(propertyData);
    
    return this.request<Property>('/properties', {
      method: 'POST',
      body: JSON.stringify(apiData),
    });
  }

  // Оновлення об'єкта
  async updateProperty(id: string, propertyData: Partial<AddListingData>): Promise<ApiResponse<Property>> {
    const apiData = this.transformFormDataToApi(propertyData);
    
    return this.request<Property>(`/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(apiData),
    });
  }

  // Видалення об'єкта
  async deleteProperty(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/properties/${id}`, {
      method: 'DELETE',
    });
  }

  // Створення оголошення
  async createAnnouncement(propertyId: number, data: AddListingData): Promise<ApiResponse<any>> {
    const announcementData = {
      propertyId: propertyId,
      title: `${this.getPropertyTypeName(data.type)} ${data.dealType === 'rent' ? 'в оренду' : 'на продаж'}`,
      description: data.description || '',
      dealType: data.dealType === 'rent' ? 'rent' : 'sale', // Тип угоди
      price: data.price,
      currencyId: this.getCurrencyId(data.currency),
      status: 'ACTIVE' as const,
      agentId: this.getCurrentUserId(),
    };

    return this.request<any>('/announcements', {
      method: 'POST',
      body: JSON.stringify(announcementData),
    });
  }

  // Завантаження фото
  async uploadPhotos(propertyId: string, files: File[]): Promise<ApiResponse<{ photos: any[] }>> {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append('photos', file);
    });

    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/photos`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to upload photos');
    }

    return response.json();
  }

  // Трансформація даних з форми в формат API
  private transformFormDataToApi(formData: Partial<AddListingData>) {
    return {
      categoryId: this.getCategoryId(formData.category),
      typeId: this.getTypeId(formData.type),
      address: formData.address,
      district: formData.district,
      latitude: formData.coordinates?.lat,
      longitude: formData.coordinates?.lng,
      price: formData.price,
      currencyId: this.getCurrencyId(formData.currency),
      areaTotal: formData.totalArea,
      areaLiving: formData.livingArea,
      areaKitchen: formData.kitchenArea,
      floor: formData.floor,
      totalFloors: formData.totalFloors,
      rooms: formData.rooms,
    };
  }

  // Отримання ID категорії за назвою
  private getCategoryId(category?: string): number {
    const categoryMap: Record<string, number> = {
      'житлова': 1,
      'комерційна': 2,
      'земельні ділянки': 3,
    };
    return categoryMap[category || 'житлова'] || 1;
  }

  // Отримання ID типу за назвою
  private getTypeId(type?: string): number {
    const typeMap: Record<string, number> = {
      'квартира': 1,
      'будинок': 2,
      'кімната': 3,
      'офіс': 4,
      'магазин': 5,
      'склад': 6,
      'житлова ділянка': 7,
      'комерційна ділянка': 8,
    };
    return typeMap[type || 'квартира'] || 1;
  }

  // Отримання назви типу нерухомості
  private getPropertyTypeName(type?: string): string {
    const typeNames: Record<string, string> = {
      'квартира': 'Квартира',
      'будинок': 'Будинок',
      'кімната': 'Кімната',
      'офіс': 'Офіс',
      'магазин': 'Магазин',
      'склад': 'Склад',
      'житлова ділянка': 'Житлова ділянка',
      'комерційна ділянка': 'Комерційна ділянка',
    };
    return typeNames[type || 'квартира'] || 'Нерухомість';
  }

  // Отримання ID валюти за кодом
  private getCurrencyId(currency?: string): number {
    const currencyMap: Record<string, number> = {
      'UAH': 1, // Припускаємо, що UAH має ID 1
      'USD': 2, // USD має ID 2
      'EUR': 3, // EUR має ID 3
    };
    return currencyMap[currency || 'UAH'] || 1;
  }

  // Отримання ID поточного користувача
  private getCurrentUserId(): number {
    // Тут потрібно отримати ID користувача з токена або контексту
    // Поки що повертаємо 1 як заглушку
    return 1;
  }

  // Отримання валют
  async getCurrencies(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/currencies');
  }

  // Отримання категорій нерухомості
  async getPropertyCategories(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/properties/categories');
  }

  // Отримання типів нерухомості
  async getPropertyTypes(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/properties/types');
  }

  // Отримання міст
  async getCities(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/cities');
  }

  // Отримання районів
  async getDistricts(cityId: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/cities/${cityId}/districts`);
  }
}

export const propertyApi = new PropertyApi(); 