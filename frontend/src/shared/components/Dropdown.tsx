'use client';

import React, { useState, useRef, useEffect } from 'react';
import { SelectOption } from '../types';

interface DropdownProps {
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  onSelect: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  placeholder = 'Виберіть опцію',
  onSelect,
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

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

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      setIsFocused(!isOpen);
    }
  };

  const handleSelect = (optionValue: string) => {
    onSelect(optionValue);
    setIsOpen(false);
    setIsFocused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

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
        disabled={disabled}
        className={`w-full h-[48px] bg-white rounded-full px-6 py-3 text-left flex items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 focus:outline-none text-[16px] leading-[20px] ${
          isFocused && !disabled
            ? 'ring-2 ring-[#FF6B57] shadow-[0_4px_16px_rgba(255,107,87,0.15)]'
            : 'hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
        } ${disabled ? 'opacity-50 cursor-not-allowed bg-[#F9FAFB]' : 'cursor-pointer'}`}
      >
        <span className={`truncate ${selectedOption ? 'text-[#374151]' : 'text-[#9CA3AF]'}`}>
          {selectedOption ? selectedOption.label : placeholder}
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
        <div className="absolute z-50 w-full mt-2 bg-white border border-[#E5E7EB] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] max-h-[280px] overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              disabled={option.disabled}
              className={`w-full px-5 py-4 text-left hover:bg-[#F9FAFB] transition-colors duration-150 text-[16px] leading-[20px] ${
                option.value === value
                  ? 'bg-[#FFF7F6] text-[#FF6B57] border-l-2 border-[#FF6B57]'
                  : 'text-[#374151]'
              } ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${
                index === 0 ? 'rounded-t-[16px]' : ''
              } ${index === options.length - 1 ? 'rounded-b-[16px]' : 'border-b border-[#F3F4F6]'}`}
            >
              <div className="flex items-center">
                <span className="truncate">{option.label}</span>
                {option.value === value && (
                  <svg
                    className="w-4 h-4 text-[#FF6B57] ml-auto flex-shrink-0"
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
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
