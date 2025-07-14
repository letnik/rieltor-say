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
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => !isOpen && setIsFocused(false)}
        className={`w-full h-[48px] bg-white rounded-full px-6 py-3 text-left flex items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 focus:outline-none text-[16px] leading-[20px] ${
          isFocused
            ? 'ring-2 ring-[#FF6B57] shadow-[0_4px_16px_rgba(255,107,87,0.15)]'
            : 'hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
        }`}
      >
        <span className={`truncate ${priceFrom || priceTo ? 'text-[#374151]' : 'text-[#9CA3AF]'}`}>
          {getDisplayText()}
        </span>
        <svg
          className={`w-5 h-5 text-[#9CA3AF] transform transition-transform duration-200 flex-shrink-0 ml-3 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-[#E5E7EB] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-[#111827] leading-[20px]">
                Ціна за місяць
              </h3>
              <span className="text-[14px] text-[#6B7280] leading-[18px]">{currency}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium text-[#374151] mb-2 leading-[18px]">
                  Від
                </label>
                <input
                  type="text"
                  value={localPriceFrom}
                  onChange={(e) => handleInputChange(e.target.value, setLocalPriceFrom)}
                  placeholder="0"
                  className="w-full h-[44px] px-4 py-3 border border-[#D1D5DB] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#FF6B57] focus:border-transparent text-[16px] leading-[20px] text-[#374151] placeholder-[#9CA3AF] transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#374151] mb-2 leading-[18px]">
                  До
                </label>
                <input
                  type="text"
                  value={localPriceTo}
                  onChange={(e) => handleInputChange(e.target.value, setLocalPriceTo)}
                  placeholder="∞"
                  className="w-full h-[44px] px-4 py-3 border border-[#D1D5DB] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#FF6B57] focus:border-transparent text-[16px] leading-[20px] text-[#374151] placeholder-[#9CA3AF] transition-all duration-200"
                />
              </div>
            </div>

            <div className="flex justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleClear}
                className="flex-1 h-[44px] px-4 py-3 text-[#6B7280] border border-[#D1D5DB] rounded-[12px] hover:bg-[#F9FAFB] hover:border-[#9CA3AF] transition-all duration-200 font-medium text-[16px] leading-[20px]"
              >
                Очистити
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="flex-1 h-[44px] px-4 py-3 bg-[#FF6B57] text-white rounded-[12px] hover:bg-[#FF5A47] transition-all duration-200 font-semibold text-[16px] leading-[20px] shadow-[0_2px_8px_rgba(255,107,87,0.25)]"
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
