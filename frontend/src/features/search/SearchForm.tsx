'use client';

import React, { useState, useCallback } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { NavigationSection } from '../../shared/types';

const SearchForm = () => {
  const {
    state: { activeSection, searchQuery, isLoading },
    setActiveSection,
    setSearchQuery,
    setLoading,
    addNotification,
    addError,
  } = useAppContext();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [activeTab, setActiveTab] = useState(activeSection);

  const handleTabChange = useCallback(
    (tab: NavigationSection) => {
      setActiveTab(tab);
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

  const handleKeyDown = useCallback((e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  }, []);

  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    },
    [handleSearch],
  );

  const tabs = [
    { id: 'rent' as NavigationSection, label: 'Оренда' },
    { id: 'sale' as NavigationSection, label: 'Продаж' },
    { id: 'commercial' as NavigationSection, label: 'Комерція' },
  ];

  const rentalTypes = [
    { id: 'long', label: 'Довготривала', checked: true },
    { id: 'short', label: 'Короткотривала', checked: true },
    { id: 'daily', label: 'Подобова', checked: false },
  ];

  const filters = [
    { id: 'type', label: "Тип об'єкту" },
    { id: 'building', label: 'Тип будівлі' },
    { id: 'price', label: 'Ціна за місяць' },
    { id: 'rooms', label: 'К-сть кімнат' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#F5F5F5] rounded-2xl shadow-lg p-4 md:p-6 flex flex-col gap-4">
      {/* Tabs */}
      <div className="flex gap-4 md:gap-8 border-b border-gray-200 mb-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`pb-2 px-2 whitespace-nowrap font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-t ${
              activeTab === tab.id
                ? 'border-b-2 border-[#FF6B57] text-[#FF6B57]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => handleTabChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, () => handleTabChange(tab.id))}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-label={`Переключити на ${tab.label}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Type Switches & Results */}
      {activeTab === 'rent' && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap gap-4">
            {rentalTypes.map((type) => (
              <label key={type.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={type.checked}
                  onChange={() => {
                    /* Handle checkbox change */
                  }}
                  className="accent-[#FF6B57] w-5 h-5 focus:ring-2 focus:ring-blue-500"
                  aria-label={`Вибрати ${type.label}`}
                />
                <span
                  className={`font-semibold ${type.checked ? 'text-[#FF6B57]' : 'text-gray-500'}`}
                >
                  {type.label}
                </span>
              </label>
            ))}
          </div>
          <div className="flex items-center gap-2 text-base md:text-lg font-semibold text-gray-700">
            Знайдено:
            <span className="bg-[#FF6B57] text-white rounded-full px-3 py-1 text-sm md:text-base font-bold">
              125
            </span>
          </div>
        </div>
      )}

      {/* Address search */}
      <div className="flex flex-col sm:flex-row gap-2 w-full">
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          className="flex-1 rounded-full px-4 md:px-6 py-3 bg-white text-gray-700 placeholder-gray-400 outline-none border-none shadow-sm focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
          placeholder="вулиця Пулюя, Львів, Львівська область"
          disabled={isLoading}
          aria-label="Введіть адресу для пошуку"
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="bg-gray-800 hover:bg-gray-900 disabled:bg-gray-400 text-white rounded-full px-6 md:px-8 py-3 font-semibold flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base min-w-[120px]"
          aria-label="Почати пошук"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              Шукати
              <span className="text-lg md:text-xl">→</span>
            </>
          )}
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 w-full">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className="bg-white rounded-full px-4 py-3 text-gray-500 font-semibold flex items-center justify-between shadow-sm hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            onClick={() => {
              /* Handle filter click */
            }}
            onKeyDown={(e) =>
              handleKeyDown(e, () => {
                /* Handle filter click */
              })
            }
            aria-label={`Відкрити фільтр ${filter.label}`}
          >
            <span className="truncate">{filter.label}</span>
            <span className="ml-2 flex-shrink-0">▼</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchForm;
