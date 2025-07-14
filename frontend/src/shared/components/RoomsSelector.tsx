'use client';

import React, { useState, useRef, useEffect } from 'react';

interface RoomsSelectorProps {
  selectedRooms: number[];
  onRoomsChange: (rooms: number[]) => void;
  className?: string;
  placeholder?: string;
}

export const RoomsSelector: React.FC<RoomsSelectorProps> = ({
  selectedRooms,
  onRoomsChange,
  className = '',
  placeholder = 'К-сть кімнат',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const roomOptions = [
    { value: 1, label: '1 кімната' },
    { value: 2, label: '2 кімнати' },
    { value: 3, label: '3 кімнати' },
    { value: 4, label: '4 кімнати' },
    { value: 5, label: '5+ кімнат' },
  ];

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

  const getDisplayText = () => {
    if (selectedRooms.length === 0) {
      return placeholder;
    }

    if (selectedRooms.length === 1) {
      const room = roomOptions.find((r) => r.value === selectedRooms[0]);
      return room?.label || placeholder;
    }

    if (selectedRooms.length === roomOptions.length) {
      return 'Будь-яка кількість';
    }

    const sortedRooms = [...selectedRooms].sort((a, b) => a - b);
    const labels = sortedRooms.map((room) => {
      const option = roomOptions.find((r) => r.value === room);
      return option?.label.replace(' кімнати', '').replace(' кімната', '').replace('+ кімнат', '+');
    });

    return labels.join(', ');
  };

  const handleRoomToggle = (roomValue: number) => {
    const newSelectedRooms = selectedRooms.includes(roomValue)
      ? selectedRooms.filter((r) => r !== roomValue)
      : [...selectedRooms, roomValue];

    onRoomsChange(newSelectedRooms);
  };

  const handleSelectAll = () => {
    if (selectedRooms.length === roomOptions.length) {
      onRoomsChange([]);
    } else {
      onRoomsChange(roomOptions.map((r) => r.value));
    }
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

  const handleApply = () => {
    setIsOpen(false);
    setIsFocused(false);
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
        <span
          className={`truncate ${selectedRooms.length > 0 ? 'text-[#374151]' : 'text-[#9CA3AF]'}`}
        >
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
                Кількість кімнат
              </h3>
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-[14px] text-[#FF6B57] hover:text-[#FF5A47] transition-colors duration-200 font-medium leading-[18px]"
              >
                {selectedRooms.length === roomOptions.length ? 'Очистити' : 'Вибрати все'}
              </button>
            </div>

            <div className="space-y-3">
              {roomOptions.map((room) => (
                <label key={room.value} className="flex items-center cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={selectedRooms.includes(room.value)}
                      onChange={() => handleRoomToggle(room.value)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                        selectedRooms.includes(room.value)
                          ? 'bg-[#FF6B57] border-[#FF6B57]'
                          : 'bg-white border-[#D1D5DB] group-hover:border-[#FF6B57]'
                      }`}
                    >
                      {selectedRooms.includes(room.value) && (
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
                  <span className="ml-4 text-[16px] text-[#374151] leading-[20px] group-hover:text-[#111827] transition-colors duration-200">
                    {room.label}
                  </span>
                </label>
              ))}
            </div>

            <div className="pt-3 border-t border-[#F3F4F6]">
              <button
                type="button"
                onClick={handleApply}
                className="w-full h-[44px] px-4 py-3 bg-[#FF6B57] text-white rounded-[12px] hover:bg-[#FF5A47] transition-all duration-200 font-semibold text-[16px] leading-[20px] shadow-[0_2px_8px_rgba(255,107,87,0.25)]"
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
