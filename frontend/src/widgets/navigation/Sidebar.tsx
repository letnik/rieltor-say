'use client';

import React, { useState, useCallback } from 'react';
import { NavigationSection } from '../../shared/types';

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
  activeSection?: NavigationSection;
  onSectionChange?: (section: NavigationSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen = true,
  onToggle,
  activeSection = 'rent',
  onSectionChange,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSectionClick = useCallback(
    async (section: NavigationSection) => {
      if (section === activeSection) return;

      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate loading
        onSectionChange?.(section);
      } finally {
        setIsLoading(false);
      }
    },
    [activeSection, onSectionChange],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, section: NavigationSection) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSectionClick(section);
      }
    },
    [handleSectionClick],
  );

  const navigationItems = [
    { id: 'rent' as NavigationSection, label: 'Оренда', icon: 'RENT' },
    { id: 'sale' as NavigationSection, label: 'Продаж', icon: 'SALE' },
    { id: 'commercial' as NavigationSection, label: 'Комерція', icon: '🏠' },
  ];

  const bottomItems = [
    { id: 'messages' as NavigationSection, icon: '✉', label: 'Повідомлення' },
    { id: 'global' as NavigationSection, icon: '🌐', label: 'Глобальний пошук' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" onClick={onToggle} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full bg-gray-200 flex flex-col items-center py-6 gap-8 
          border-r border-gray-300 z-30 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          w-20 md:translate-x-0
        `}
        role="navigation"
        aria-label="Головна навігація"
      >
        {/* Logo */}
        <div
          className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:bg-gray-500 transition-colors"
          role="button"
          tabIndex={0}
          aria-label="Логотип Rieltor Says"
          onClick={() => handleSectionClick('home' as NavigationSection)}
          onKeyDown={(e) => handleKeyDown(e, 'home' as NavigationSection)}
        >
          RS
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-6 items-center" role="tablist">
          {navigationItems.map((item) => (
            <div
              key={item.id}
              className={`
                flex flex-col items-center gap-2 cursor-pointer p-2 rounded transition-all duration-200
                ${activeSection === item.id ? 'bg-gray-300 shadow-inner' : 'hover:bg-gray-300'}
                ${isLoading ? 'opacity-50 pointer-events-none' : ''}
              `}
              role="tab"
              tabIndex={0}
              aria-selected={activeSection === item.id}
              aria-label={`Перейти до розділу ${item.label}`}
              onClick={() => handleSectionClick(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
            >
              <div
                className={`
                w-10 h-10 rounded flex items-center justify-center transition-colors
                ${activeSection === item.id ? 'bg-blue-500' : 'bg-gray-400 hover:bg-gray-500'}
              `}
              >
                {item.icon.length === 1 ? (
                  <span className="text-white text-lg">{item.icon}</span>
                ) : (
                  <span className="text-white text-xs font-bold">{item.icon}</span>
                )}
              </div>
              <span
                className={`
                text-xs font-medium transition-colors
                ${activeSection === item.id ? 'text-blue-600' : 'text-gray-700'}
              `}
              >
                {item.label}
              </span>
            </div>
          ))}
        </nav>

        {/* Bottom icons */}
        <div className="mt-auto flex flex-col gap-4 items-center">
          {bottomItems.map((item) => (
            <div
              key={item.id}
              className="w-10 h-10 bg-gray-400 rounded flex items-center justify-center cursor-pointer hover:bg-gray-500 transition-colors"
              role="button"
              tabIndex={0}
              aria-label={item.label}
              onClick={() => handleSectionClick(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
            >
              <span className="text-white text-lg">{item.icon}</span>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 bg-opacity-75 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
