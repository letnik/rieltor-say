'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { NavigationSection, SearchFilters } from '../../shared/types';
import { PROPERTY_TYPES, RENT_TYPES } from '../../shared/constants';
import {
  Dropdown,
  PriceRangeInput,
  RoomsSelector,
  AddressAutocomplete,
} from '../../shared/components';

interface SearchFormProps {
  onFiltersChange?: (filters: SearchFilters) => void;
  defaultFilters?: Partial<SearchFilters>;
}

const SearchForm = ({ onFiltersChange, defaultFilters }: SearchFormProps) => {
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
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('');
  const [priceFrom, setPriceFrom] = useState<number | undefined>();
  const [priceTo, setPriceTo] = useState<number | undefined>();
  const [selectedRooms, setSelectedRooms] = useState<number[]>([]);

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

  // Опції для типів об'єктів
  const propertyTypeOptions = [
    { value: PROPERTY_TYPES.APARTMENT, label: 'Квартира' },
    { value: PROPERTY_TYPES.HOUSE, label: 'Будинок' },
    { value: PROPERTY_TYPES.ROOM, label: 'Кімната' },
    { value: PROPERTY_TYPES.COMMERCIAL, label: 'Комерційна нерухомість' },
    { value: PROPERTY_TYPES.LAND, label: 'Земельна ділянка' },
  ];

  // Опції для типів будівель
  const buildingTypeOptions = [
    { value: 'new_building', label: 'Новобудова' },
    { value: 'secondary', label: 'Вторинне житло' },
    { value: 'private_house', label: 'Приватний будинок' },
  ];

  const handleTabChange = useCallback(
    (tab: NavigationSection) => {
      setActiveSection(tab);
      addNotification(
        `Переключено на ${tab === 'rent' ? 'оренду' : tab === 'sale' ? 'продаж' : 'комерцію'}`,
        'info',
      );
    },
    [setActiveSection, addNotification],
  );

  const handleSearch = useCallback(async () => {
    if (!localQuery.trim()) {
      addError('Введіть адресу для пошуку');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSearchQuery(localQuery);
      addNotification('Пошук виконано успішно', 'success');
    } catch {
      addError('Помилка при виконанні пошуку');
    } finally {
      setLoading(false);
    }
  }, [localQuery, setLoading, setSearchQuery, addNotification, addError]);

  const handleRentTypeToggle = (type: string) => {
    setSelectedRentTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const handlePriceChange = (from?: number, to?: number) => {
    setPriceFrom(from);
    setPriceTo(to);
  };

  const handleReset = useCallback(() => {
    setSelectedRentTypes(['long_term', 'short_term']);
    setSelectedPropertyType('');
    setPriceFrom(undefined);
    setPriceTo(undefined);
    setSelectedRooms([]);
    addNotification('Фільтри скинуто', 'info');
  }, [setSelectedRentTypes, setSelectedPropertyType, setPriceFrom, setPriceTo, setSelectedRooms, addNotification]);

  const tabs = [
    { id: 'rent' as NavigationSection, label: 'Оренда' },
    { id: 'sale' as NavigationSection, label: 'Продаж' },
    { id: 'commercial' as NavigationSection, label: 'Комерція' },
  ];

  const rentTypeLabels = {
    [RENT_TYPES.LONG_TERM]: 'Довготривала',
    [RENT_TYPES.SHORT_TERM]: 'Короткотривала',
    [RENT_TYPES.DAILY]: 'Подобова',
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Основний контейнер з правильним фоном та падінгами */}
      <div className="bg-gray-100 rounded-2xl shadow-xl p-8 flex flex-col gap-8">
        {/* Tabs з точним дизайном */}
        <div className="flex gap-12 border-b border-gray-300 relative">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`pb-4 px-0 font-semibold text-xl transition-all duration-200 focus:outline-none relative ${
                activeSection === tab.id ? 'text-brand-500' : 'text-gray-400 hover:text-gray-600'
              }`}
              onClick={() => handleTabChange(tab.id)}
              role="tab"
              aria-selected={activeSection === tab.id}
            >
              {tab.label}
              {/* Активна лінія під табом */}
              {activeSection === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-t-sm" />
              )}
            </button>
          ))}
        </div>

        {/* Чекбокси для типів оренди та результати */}
        {activeSection === 'rent' && (
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
            <div className="flex flex-wrap gap-8">
              {Object.entries(rentTypeLabels).map(([type, label]) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={selectedRentTypes.includes(type)}
                      onChange={() => handleRentTypeToggle(type)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                        selectedRentTypes.includes(type)
                          ? 'bg-brand-500 border-brand-500'
                          : 'bg-white border-gray-300 group-hover:border-brand-500'
                      }`}
                    >
                      {selectedRentTypes.includes(type) && (
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-semibold transition-colors duration-200 ${
                      selectedRentTypes.includes(type) ? 'text-brand-500' : 'text-gray-600'
                    }`}
                  >
                    {label}
                  </span>
                </label>
              ))}
            </div>

            {/* Результати пошуку */}
            <div className="flex items-center gap-3">
              <span className="text-base font-semibold text-gray-700">Знайдено:</span>
              <div className="bg-brand-500 text-white rounded-full px-4 py-1 text-base font-bold min-w-12 text-center">
                125
              </div>
            </div>
          </div>
        )}

        {/* Пошук адреси */}
        <div className="flex flex-col lg:flex-row gap-4 w-full">
          <div className="flex-1">
            <AddressAutocomplete
              value={localQuery}
              onChange={setLocalQuery}
              className="w-full"
              disabled={isLoading}
              placeholder="вулиця Пулюя, Львів, Львівська область"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="bg-gray-800 hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-full px-8 py-3 font-semibold text-base flex items-center justify-center gap-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2 min-w-40 h-12"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Шукати
              </>
            )}
          </button>
        </div>

        {/* Фільтри */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Тип нерухомості */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Тип нерухомості
            </label>
            <Dropdown
              options={propertyTypeOptions}
              value={selectedPropertyType}
              onSelect={setSelectedPropertyType}
              placeholder="Виберіть тип"
              className="w-full"
            />
          </div>

          {/* Ціна */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ціна, грн
            </label>
            <PriceRangeInput
              priceFrom={priceFrom}
              priceTo={priceTo}
              onPriceChange={(from: number | undefined, to: number | undefined) => handlePriceChange(from, to)}
              className="w-full"
            />
          </div>

          {/* Кількість кімнат */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Кількість кімнат
            </label>
            <RoomsSelector
              selectedRooms={selectedRooms}
              onRoomsChange={setSelectedRooms}
              className="w-full"
            />
          </div>

          {/* Додаткові опції */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Додаткові опції
            </label>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                Тільки з фото
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                Верифіковані ріелтори
              </label>
            </div>
          </div>
        </div>

        {/* Кнопка скинути фільтри */}
        <div className="flex justify-center">
          <button
            onClick={handleReset}
            disabled={isLoading}
            className="text-gray-600 hover:text-gray-800 disabled:text-gray-400 text-sm font-medium transition-colors duration-200"
          >
            Скинути всі фільтри
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
