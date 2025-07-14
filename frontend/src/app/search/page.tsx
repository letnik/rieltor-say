'use client';

import { useState, useMemo } from 'react';
import SearchForm from '../../features/search/SearchForm';
import PropertyList from '../../entities/PropertyList';
import { mockProperties } from '../../entities/mockProperties';
import { Property, SearchFilters } from '../../entities';
import dynamic from 'next/dynamic';

const LeafletMap = dynamic(() => import('../../shared/components/MapboxMap'), { ssr: false });

type SortOption = 'distance_asc' | 'rating_desc' | 'price_asc' | 'price_desc' | 'date_desc';

// Функція для розрахунку відстані між двома точками (формула Haversine)
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Радіус Землі в км
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Відстань в км
}

export default function SearchResultsPage() {
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'rent',
    type: [],
    currency: 'UAH',
  });
  
  const [sortBy, setSortBy] = useState<SortOption>('distance_asc');
  const [searchCenter, setSearchCenter] = useState<{ lat: number; lng: number }>({
    lat: 49.8397, // Центр Львова за замовчуванням
    lng: 24.0297
  });

  const filteredAndSortedProperties = useMemo(() => {
    let filtered = mockProperties.filter((property) => {
      // Фільтр за категорією
      if (filters.category && property.category !== filters.category) {
        return false;
      }

      // Фільтр за типом нерухомості
      if (filters.type && filters.type.length > 0 && !filters.type.includes(property.type)) {
        return false;
      }

      // Фільтр за ціною
      if (filters.priceFrom && property.pricing.price < filters.priceFrom) {
        return false;
      }
      if (filters.priceTo && property.pricing.price > filters.priceTo) {
        return false;
      }

      // Фільтр за кімнатами
      if (filters.rooms && filters.rooms.length > 0 && !filters.rooms.includes(property.features.rooms)) {
        return false;
      }

      // Фільтр за площею
      if (filters.areaFrom && property.features.totalArea < filters.areaFrom) {
        return false;
      }
      if (filters.areaTo && property.features.totalArea > filters.areaTo) {
        return false;
      }

      return true;
    });

    // Додаємо розрахунок відстані до кожного оголошення
    const propertiesWithDistance = filtered.map((property) => ({
      ...property,
      distance: calculateDistance(
        searchCenter.lat,
        searchCenter.lng,
        property.location.coordinates.lat,
        property.location.coordinates.lng
      )
    }));

    // Сортування
    propertiesWithDistance.sort((a, b) => {
      switch (sortBy) {
        case 'distance_asc':
          return a.distance - b.distance;
        case 'rating_desc':
          // Сортуємо за рейтингом ріелтора (якщо є) або за верифікацією
          const ratingA = a.realtor.rating || (a.realtor.isVerified ? 4.5 : 3.0);
          const ratingB = b.realtor.rating || (b.realtor.isVerified ? 4.5 : 3.0);
          return ratingB - ratingA;
        case 'price_asc':
          return a.pricing.price - b.pricing.price;
        case 'price_desc':
          return b.pricing.price - a.pricing.price;
        case 'date_desc':
          return new Date(b.createdAt || '2024-01-01').getTime() - new Date(a.createdAt || '2024-01-01').getTime();
        default:
          return a.distance - b.distance;
      }
    });

    return propertiesWithDistance;
  }, [filters, sortBy, searchCenter]);

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    
    // Якщо є адреса в фільтрах, оновлюємо центр пошуку (в реальному проекті тут буде геокодинг)
    // Поки що залишаємо центр Львова
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
  };

  return (
    <div className="flex-1 w-full h-screen flex flex-row">
      <div className="w-1/2 max-w-none pr-4 flex flex-col overflow-y-auto h-screen">
        <div className="bg-white pb-4">
          <SearchForm onFiltersChange={handleFiltersChange} />

          {/* Сортування та лічильник результатів */}
          <div className="flex items-center justify-between mt-4 px-4">
            <div className="text-sm text-gray-600">
              Знайдено: <span className="bg-brand-500 text-white px-2 py-1 rounded-full text-xs font-semibold">{filteredAndSortedProperties.length}</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="distance_asc">За відстанню</option>
              <option value="rating_desc">За рейтингом</option>
              <option value="price_asc">Спочатку дешевші</option>
              <option value="price_desc">Спочатку дорожчі</option>
              <option value="date_desc">Спочатку нові</option>
            </select>
          </div>
        </div>
        
        <PropertyList properties={filteredAndSortedProperties} />
      </div>
      <div className="w-1/2 bg-gray-100 flex items-center justify-center h-screen overflow-hidden">
        <LeafletMap properties={filteredAndSortedProperties} />
      </div>
    </div>
  );
} 