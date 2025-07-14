'use client';

import React, { useState, useRef, useEffect } from 'react';

interface PriceRangeInputProps {
  priceFrom?: number;
  priceTo?: number;
  onPriceChange: (priceFrom?: number, priceTo?: number) => void;
  className?: string;
  placeholder?: string;
  currency?: string;
}

export const PriceRangeInput: React.FC<PriceRangeInputProps> = ({
  priceFrom,
  priceTo,
  onPriceChange,
  className = '',
  placeholder = 'Ціна за місяць',
  currency = 'грн',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [localPriceFrom, setLocalPriceFrom] = useState(priceFrom?.toString() || '');
  const [localPriceTo, setLocalPriceTo] = useState(priceTo?.toString() || '');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatPrice = (price: number) => {
    return price.toLocaleString('uk-UA');
  };

  const getDisplayText = () => {
    if (priceFrom && priceTo) {
      return `${formatPrice(priceFrom)} - ${formatPrice(priceTo)} ${currency}`;
    } else if (priceFrom) {
      return `від ${formatPrice(priceFrom)} ${currency}`;
    } else if (priceTo) {
      return `до ${formatPrice(priceTo)} ${currency}`;
    }
    return placeholder;
  };

  const handleApply = () => {
    const fromValue = localPriceFrom ? parseInt(localPriceFrom.replace(/\s/g, '')) : undefined;
    const toValue = localPriceTo ? parseInt(localPriceTo.replace(/\s/g, '')) : undefined;

    onPriceChange(fromValue, toValue);
    setIsOpen(false);
    setIsFocused(false);
  };

  const handleClear = () => {
    setLocalPriceFrom('');
    setLocalPriceTo('');
    onPriceChange(undefined, undefined);
    setIsOpen(false);
    setIsFocused(false);
  };

  const handleInputChange = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    // Видаляємо всі символи крім цифр
    const numericValue = value.replace(/\D/g, '');
    // Форматуємо з пробілами
    const formattedValue = numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    setter(formattedValue);
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setIsFocused(!isOpen);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleToggle();
        break;
      case 'Escape':
        if (isOpen) {
          setIsOpen(false);
          setIsFocused(false);
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setIsFocused(true);
        }
        break;
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => !isOpen && setIsFocused(false)}
        className={`w-full h-12 px-4 py-3 bg-white border-2 rounded-2xl text-left transition-all duration-200 focus:outline-none ${
          isFocused || isOpen
            ? 'border-brand-500 ring-2 ring-brand-500 ring-opacity-20'
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className={`truncate ${priceFrom || priceTo ? 'text-gray-900' : 'text-gray-500'}`}>
            {getDisplayText()}
          </span>
          <svg
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg p-4">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Від</label>
                <input
                  type="text"
                  value={localPriceFrom}
                  onChange={(e) => handleInputChange(e.target.value, setLocalPriceFrom)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">До</label>
                <input
                  type="text"
                  value={localPriceTo}
                  onChange={(e) => handleInputChange(e.target.value, setLocalPriceTo)}
                  placeholder="∞"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                />
              </div>
            </div>
            
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={handleClear}
                className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                Очистити
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="flex-1 px-3 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors text-sm font-medium"
              >
                Застосувати
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
