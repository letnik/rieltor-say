'use client';

import React, { useState, useCallback } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { NavigationSection, SearchFilters } from '../../shared/types';
import { PROPERTY_TYPES, RENT_TYPES } from '../../shared/constants';
import {
  Dropdown,
  PriceRangeInput,
  RoomsSelector,
  AddressAutocomplete,
} from '../../shared/components';

const SearchForm = () => {
  const {
    state: { activeSection, searchQuery, isLoading },
    setActiveSection,
    setSearchQuery,
    setLoading,
    addNotification,
    addError,
  } = useAppContext();

  // Стан фільтрів (не використовується поки що)
  // const [filters, setFilters] = useState<SearchFilters>({
  //   category: activeSection as 'rent' | 'sale' | 'commercial',
  //   type: [],
  //   currency: 'UAH',
  // });

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [selectedRentTypes, setSelectedRentTypes] = useState<string[]>(['long_term', 'short_term']);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('');
  const [priceFrom, setPriceFrom] = useState<number | undefined>();
  const [priceTo, setPriceTo] = useState<number | undefined>();
  const [selectedRooms, setSelectedRooms] = useState<number[]>([]);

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
      <div className="bg-[#F5F5F5] rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 flex flex-col gap-8">
        {/* Tabs з точним дизайном */}
        <div className="flex gap-12 border-b border-[#E5E5E5] relative">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`pb-4 px-0 font-semibold text-[20px] leading-[24px] transition-all duration-200 focus:outline-none relative ${
                activeSection === tab.id ? 'text-[#FF6B57]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
              }`}
              onClick={() => handleTabChange(tab.id)}
              role="tab"
              aria-selected={activeSection === tab.id}
            >
              {tab.label}
              {/* Активна лінія під табом */}
              {activeSection === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF6B57] rounded-t-[1px]" />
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
                          ? 'bg-[#FF6B57] border-[#FF6B57]'
                          : 'bg-white border-[#D1D5DB] group-hover:border-[#FF6B57]'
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
                    className={`font-semibold text-[16px] leading-[20px] transition-colors duration-200 ${
                      selectedRentTypes.includes(type) ? 'text-[#FF6B57]' : 'text-[#6B7280]'
                    }`}
                  >
                    {label}
                  </span>
                </label>
              ))}
            </div>

            {/* Результати пошуку */}
            <div className="flex items-center gap-3">
              <span className="text-[16px] font-semibold text-[#374151]">Знайдено:</span>
              <div className="bg-[#FF6B57] text-white rounded-full px-4 py-1 text-[16px] font-bold leading-[20px] min-w-[48px] text-center">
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
            className="bg-[#1F2937] hover:bg-[#111827] disabled:bg-[#9CA3AF] disabled:cursor-not-allowed text-white rounded-full px-8 py-3 font-semibold text-[16px] leading-[20px] flex items-center justify-center gap-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1F2937] focus:ring-offset-2 min-w-[160px] h-[48px]"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <span>Шукати</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </>
            )}
          </button>
        </div>

        {/* Фільтри */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
          <Dropdown
            options={propertyTypeOptions}
            value={selectedPropertyType}
            onSelect={setSelectedPropertyType}
            placeholder="Тип об'єкту"
          />

          <Dropdown
            options={buildingTypeOptions}
            value=""
            onSelect={() => {}}
            placeholder="Тип будівлі"
          />

          <PriceRangeInput
            priceFrom={priceFrom}
            priceTo={priceTo}
            onPriceChange={handlePriceChange}
            placeholder="Ціна за місяць"
          />

          <RoomsSelector
            selectedRooms={selectedRooms}
            onRoomsChange={setSelectedRooms}
            placeholder="К-сть кімнат"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
