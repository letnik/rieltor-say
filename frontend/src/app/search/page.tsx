'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchForm from '../../features/search/SearchForm';
import PropertyList from '../../entities/PropertyList';
import { Property, SearchFilters, Realtor } from '../../entities';
import { api } from '../../shared/api';
import dynamic from 'next/dynamic';

const LeafletMap = dynamic(() => import('../../shared/components/MapboxMap'), { ssr: false });

type SortOption = 'distance_asc' | 'rating_desc' | 'price_asc' | 'price_desc' | 'date_desc';

// Функція для розрахунку відстані між двома точками (формула Haversine)
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Радіус Землі в км
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Відстань в км
}

export default function SearchResultsPage() {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<SearchFilters>({
    category: 'rent', // Показуємо всі категорії за замовчуванням
    type: [],
    currency: 'UAH',
  });

  const [apiProperties, setApiProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Завантаження об'єктів тільки з API
  useEffect(() => {
    const loadProperties = async () => {
      setIsLoading(true);
      try {
        const response = await api.properties.getAll({});
        console.log('API Response:', response);
        if (response.success && response.data && (response.data as any).listings) {
          const listings = (response.data as any).listings;
          console.log('Listings from API:', listings);
          // Transform API data to Property format
          const transformedProperties: Property[] = listings.map((listing: any) => {
            // Категорія
            let category: 'rent' | 'sale' | 'commercial' = 'rent';
            if (listing.dealType && listing.dealType.toLowerCase().includes('sale'))
              category = 'sale';
            if (listing.dealType && listing.dealType.toLowerCase().includes('commercial'))
              category = 'commercial';

            // Тип
            const type = listing.propertyType?.toLowerCase() || 'apartment';

            // Фото
            const mainImage =
              listing.mainImage &&
              typeof listing.mainImage === 'string' &&
              listing.mainImage.length > 0
                ? listing.mainImage
                : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop';

            // Realtor
            const realtorProfile = listing.realtor?.profile || {};
            const realtor: Realtor = {
              id: listing.realtor?.id || 'unknown',
              username:
                realtorProfile.firstName && realtorProfile.lastName
                  ? `${realtorProfile.firstName}_${realtorProfile.lastName}`.toLowerCase()
                  : 'unknown_user',
              email: listing.realtor?.email || 'unknown@test.com',
              phone: '+380123456789',
              avatar: '',
              role: 'realtor',
              isVerified: realtorProfile.verificationStatus === 'VERIFIED',
              rating: realtorProfile.rating || 4.0,
              reviewsCount: realtorProfile.reviewsCount || 0,
              createdAt: listing.createdAt || '2024-01-01',
              updatedAt: listing.updatedAt || '2024-01-01',
              agencyName: realtorProfile.agencyName || 'Агенство нерухомості',
              workExperience: realtorProfile.experienceYears || 1,
              specializations: ['apartment', 'house'],
            };

            return {
              id: listing.id,
              title: `${listing.propertyType === 'HOUSE' ? 'Будинок' : listing.propertyType} - ${listing.dealType === 'SALE' ? 'Продаж' : 'Оренда'}`,
              description: listing.description || '',
              category,
              type,
              location: {
                address: 'Адреса уточнюється',
                city: 'Львів',
                district: 'Центр',
                region: 'Львівська область',
                coordinates: { lat: 49.8397, lng: 24.0297 },
                nearbyTransport: [],
                nearbyInfrastructure: [],
              },
              features: {
                rooms:
                  typeof listing.basicInfo === 'string'
                    ? JSON.parse(listing.basicInfo).rooms
                    : listing.basicInfo?.rooms || 1,
                totalArea:
                  typeof listing.basicInfo === 'string'
                    ? JSON.parse(listing.basicInfo).totalArea
                    : listing.basicInfo?.totalArea || 40,
                floor:
                  typeof listing.basicInfo === 'string'
                    ? JSON.parse(listing.basicInfo).floor
                    : listing.basicInfo?.floor || 1,
                totalFloors:
                  typeof listing.basicInfo === 'string'
                    ? JSON.parse(listing.basicInfo).totalFloors
                    : listing.basicInfo?.totalFloors || 10,
                buildingType: 'secondary',
                condition: 'good_condition',
                heating: 'gas',
                utilities: ['water', 'electricity'],
                hasBalcony: false,
                hasLoggia: false,
                hasElevator: false,
                hasGarage: false,
                parkingType: 'none',
                hasSecurity: false,
                hasIntercom: false,
                hasAlarm: false,
                appliances: [],
                furniture: [],
                petFriendly: false,
                smokingAllowed: false,
                childrenFriendly: false,
              },
              pricing: {
                price:
                  typeof listing.priceInfo === 'string'
                    ? JSON.parse(listing.priceInfo).price
                    : listing.priceInfo?.price || 0,
                currency:
                  typeof listing.priceInfo === 'string'
                    ? JSON.parse(listing.priceInfo).currency
                    : listing.priceInfo?.currency || 'UAH',
                priceNegotiable: false,
              },
              media: {
                images: [
                  {
                    id: 'main',
                    url: mainImage,
                    thumbnail: mainImage,
                    alt: 'Фото нерухомості',
                    order: 1,
                  },
                ],
                videos: [],
              },
              realtor,
              status: 'active',
              isPromoted: false,
              isFeatured: false,
              views: listing.viewsCount || 0,
              contacts: listing.contactsCount || 0,
              favorites: listing.favoritesCount || 0,
              createdAt: listing.createdAt || '2024-01-01',
              updatedAt: listing.updatedAt || '2024-01-01',
            };
          });
          console.log('Transformed properties:', transformedProperties);
          setApiProperties(transformedProperties);
        } else {
          console.log('No listings found in response');
          setApiProperties([]);
        }
      } catch (error) {
        console.error('Error loading properties:', error);
        setApiProperties([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadProperties();
  }, []);

  // Ініціалізуємо фільтри з URL параметрів
  useEffect(() => {
    const category = searchParams.get('category') as 'rent' | 'sale' | 'commercial';
    const propertyType = searchParams.get('propertyType');
    const priceFrom = searchParams.get('priceFrom');
    const priceTo = searchParams.get('priceTo');
    const q = searchParams.get('q'); // текстовий пошук з Header

    // Валідні типи нерухомості
    const validPropertyTypes = ['apartment', 'house', 'room', 'commercial', 'land'];
    const isValidPropertyType =
      propertyType && validPropertyTypes.includes(propertyType.toLowerCase());

    setFilters((prev) => ({
      ...prev,
      ...(category && { category }),
      ...(isValidPropertyType && {
        type: [
          propertyType.toLowerCase() as 'apartment' | 'house' | 'room' | 'commercial' | 'land',
        ],
      }),
      ...(priceFrom && { priceFrom: parseInt(priceFrom) }),
      ...(priceTo && { priceTo: parseInt(priceTo) }),
    }));
  }, [searchParams]);

  // Фільтрація та сортування (тільки по API даних)
  const [sortBy, setSortBy] = useState<SortOption>('distance_asc');
  const [searchCenter, setSearchCenter] = useState<{ lat: number; lng: number }>({
    lat: 49.8397,
    lng: 24.0297,
  });

  const filteredAndSortedProperties = useMemo(() => {
    console.log('Filtering properties:', { filters, apiPropertiesCount: apiProperties.length });

    let filtered = apiProperties.filter((property) => {
      // Фільтр за категорією
      if (filters.category && property.category !== filters.category) {
        console.log('Filtered out by category:', property.id, property.category, filters.category);
        return false;
      }
      // Фільтр за типом нерухомості
      if (filters.type && filters.type.length > 0 && !filters.type.includes(property.type)) {
        console.log('Filtered out by type:', property.id, property.type, filters.type);
        return false;
      }
      // Фільтр за ціною
      if (filters.priceFrom && property.pricing.price < filters.priceFrom) {
        console.log(
          'Filtered out by priceFrom:',
          property.id,
          property.pricing.price,
          filters.priceFrom,
        );
        return false;
      }
      if (filters.priceTo && property.pricing.price > filters.priceTo) {
        console.log(
          'Filtered out by priceTo:',
          property.id,
          property.pricing.price,
          filters.priceTo,
        );
        return false;
      }
      return true;
    });

    console.log('Filtered properties count:', filtered.length);
    // Сортування (можна додати логіку)
    return filtered;
  }, [filters, apiProperties]);

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
  };

  return (
    <div className="w-full h-full flex flex-row">
      <div className="w-1/2 max-w-none pr-4 flex flex-col overflow-y-auto h-full">
        <div className="bg-white pb-4">
          <SearchForm onFiltersChange={handleFiltersChange} defaultFilters={filters} />
          {/* Сортування та лічильник результатів */}
          <div className="flex items-center justify-between mt-4 px-4">
            <div className="text-sm text-gray-600">
              Знайдено:{' '}
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                {filteredAndSortedProperties.length}
              </span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="distance_asc">За відстанню</option>
              <option value="rating_desc">За рейтингом</option>
              <option value="price_asc">Спочатку дешевші</option>
              <option value="price_desc">Спочатку дорожчі</option>
              <option value="date_desc">Спочатку нові</option>
            </select>
          </div>
        </div>
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <PropertyList properties={filteredAndSortedProperties} />
        )}
      </div>
      <div className="w-1/2 bg-gray-100 flex items-center justify-center h-full overflow-hidden">
        <LeafletMap properties={filteredAndSortedProperties} />
      </div>
    </div>
  );
}
