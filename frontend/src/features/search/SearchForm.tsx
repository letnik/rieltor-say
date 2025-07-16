'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../contexts/AppContext';
import { NavigationSection, SearchFilters } from '../../shared/types';

interface SearchFormProps {
  onFiltersChange?: (filters: SearchFilters) => void;
  defaultFilters?: Partial<SearchFilters>;
}

const SearchForm: React.FC<SearchFormProps> = ({ 
  onFiltersChange, 
  defaultFilters 
}) => {
  const router = useRouter();
  const {
    state: { activeSection, searchQuery, isLoading },
    setActiveSection,
    setSearchQuery,
    setLoading,
    addNotification,
    addError,
  } = useAppContext();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [selectedRentTypes, setSelectedRentTypes] = useState<string[]>(['long_term', 'short_term']);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>(
    defaultFilters?.type?.[0] || ''
  );
  const [priceFrom, setPriceFrom] = useState<number | undefined>(defaultFilters?.priceFrom);
  const [priceTo, setPriceTo] = useState<number | undefined>(defaultFilters?.priceTo);
  const [selectedRooms, setSelectedRooms] = useState<number[]>(defaultFilters?.rooms || []);
  
  // Initialize activeSection from defaultFilters
  useEffect(() => {
    if (defaultFilters?.category && defaultFilters.category !== activeSection) {
      setActiveSection(defaultFilters.category);
    }
  }, [defaultFilters?.category, activeSection, setActiveSection]);

  // Update all filter values when defaultFilters change
  useEffect(() => {
    if (defaultFilters) {
      if (defaultFilters.type?.[0]) {
        setSelectedPropertyType(defaultFilters.type[0]);
      }
      if (defaultFilters.priceFrom !== undefined) {
        setPriceFrom(defaultFilters.priceFrom);
      }
      if (defaultFilters.priceTo !== undefined) {
        setPriceTo(defaultFilters.priceTo);
      }
      if (defaultFilters.rooms) {
        setSelectedRooms(defaultFilters.rooms);
      }
    }
  }, [defaultFilters]);

  // Search function
  const performSearch = useCallback(async () => {
    // Перенаправляємо на сторінку пошуку з параметрами
    const params = new URLSearchParams();
    
    // Map our UI to API parameters
    if (selectedPropertyType) {
      params.append('propertyType', selectedPropertyType.toUpperCase());
    }
    
    if (activeSection === 'rent') {
      params.append('category', 'rent');
    } else if (activeSection === 'sale') {
      params.append('category', 'sale');
    } else if (activeSection === 'commercial') {
      params.append('category', 'commercial');
    }
    
    if (priceFrom) params.append('priceFrom', priceFrom.toString());
    if (priceTo) params.append('priceTo', priceTo.toString());
    
    // Переходимо на сторінку пошуку з параметрами
    router.push(`/search?${params.toString()}`);
  }, [router, selectedPropertyType, activeSection, priceFrom, priceTo]);

  // Викликаємо onFiltersChange при зміні фільтрів
  useEffect(() => {
    if (onFiltersChange) {
      const filters: SearchFilters = {
        category: activeSection as 'rent' | 'sale' | 'commercial',
        type: selectedPropertyType ? [selectedPropertyType as any] : [],
        currency: 'UAH',
        priceFrom,
        priceTo,
        rooms: selectedRooms.length > 0 ? selectedRooms : undefined,
      };
      onFiltersChange(filters);
    }
  }, [activeSection, selectedPropertyType, priceFrom, priceTo, selectedRooms, onFiltersChange]);

  // Format price function
  const formatPrice = (priceInfo: any) => {
    if (typeof priceInfo === 'string') {
      try {
        priceInfo = JSON.parse(priceInfo);
      } catch {
        return 'Ціна не вказана';
      }
    }
    
    const price = new Intl.NumberFormat('uk-UA').format(priceInfo.price);
    return `${price} ${priceInfo.currency}`;
  };

  // Get property type text
  const getPropertyTypeText = (type: string) => {
    const types: Record<string, string> = {
      'APARTMENT': 'Квартира',
      'HOUSE': 'Будинок',
      'ROOM': 'Кімната',
      'COMMERCIAL': 'Комерція',
    };
    return types[type] || type;
  };

  // Get deal type text
  const getDealTypeText = (type: string) => {
    const types: Record<string, string> = {
      'RENT_LONG': 'Довготривала оренда',
      'RENT_SHORT': 'Короткотривала оренда',
      'RENT_DAILY': 'Подобова оренда',
      'SALE': 'Продаж',
    };
    return types[type] || type;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
        {/* Navigation Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            onClick={() => setActiveSection('rent')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeSection === 'rent'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Оренда
          </button>
          <button
            onClick={() => setActiveSection('sale')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeSection === 'sale'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Продаж
          </button>
          <button
            onClick={() => setActiveSection('commercial')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeSection === 'commercial'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Комерція
          </button>
        </div>

        {/* Search Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Property Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Тип нерухомості
            </label>
            <select
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="">Всі типи</option>
              <option value="apartment">Квартира</option>
              <option value="house">Будинок</option>
              <option value="room">Кімната</option>
              <option value="commercial">Комерція</option>
            </select>
          </div>

          {/* Price From */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ціна від
            </label>
            <input
              type="number"
              value={priceFrom || ''}
              onChange={(e) => setPriceFrom(e.target.value ? Number(e.target.value) : undefined)}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          {/* Price To */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ціна до
            </label>
            <input
              type="number"
              value={priceTo || ''}
              onChange={(e) => setPriceTo(e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Без ліміту"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              onClick={performSearch}
              disabled={isLoading}
              className="w-full py-2 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Пошук...' : 'Знайти'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
