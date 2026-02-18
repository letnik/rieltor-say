'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  const handleSectionClick = useCallback(
    async (section: NavigationSection) => {
      if (section === activeSection) return;

      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 200));
        onSectionChange?.(section);
      } finally {
        setIsLoading(false);
      }
    },
    [activeSection, onSectionChange],
  );

  const isActive = (href: string) => pathname === href;

  const navigationItems = [
    {
      id: 'rent' as NavigationSection,
      label: 'Оренда',
      href: '/search?category=rent',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      id: 'sale' as NavigationSection,
      label: 'Продаж',
      href: '/search?category=sale',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      id: 'commercial' as NavigationSection,
      label: 'Комерція',
      href: '/search?category=commercial',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
  ];

  const additionalItems = [
    {
      id: 'add-listing',
      label: 'Додати',
      href: '/add-listing',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      id: 'favorites',
      label: 'Улюблені',
      href: '/favorites',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      id: 'messages',
      label: 'Повідомлення',
      href: '/messages',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
    },
  ];

  const bottomItems = [
    {
      id: 'analytics',
      label: 'Аналітика',
      href: '/analytics',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      id: 'test',
      label: 'Тести',
      href: '/test',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'Налаштування',
      href: '/settings',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={onToggle} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-20 bg-white shadow-lg flex flex-col items-center py-4 
          border-r border-gray-200 transition-transform duration-300 ease-in-out z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        role="navigation"
        aria-label="Головна навігація"
      >
        {/* Logo */}
        <Link
          href="/"
          className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-8 hover:shadow-lg transition-all duration-200 hover:scale-105"
          aria-label="Логотип Rieltor Says"
        >
          RS
        </Link>

        {/* Main Navigation */}
        <nav className="flex flex-col gap-2 mb-8" role="tablist">
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`
                group flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200
                ${
                  activeSection === item.id || isActive(item.href)
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }
                ${isLoading ? 'opacity-50 pointer-events-none' : ''}
              `}
              onClick={() => handleSectionClick(item.id)}
              aria-label={`Перейти до розділу ${item.label}`}
            >
              <div
                className={`
                transition-colors duration-200
                ${activeSection === item.id || isActive(item.href) ? 'text-orange-600' : 'text-gray-500 group-hover:text-gray-700'}
              `}
              >
                {item.icon}
              </div>
              <span className="text-xs font-medium text-center leading-none">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Additional Navigation */}
        <nav className="flex flex-col gap-2 mb-auto">
          {additionalItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`
                group flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200
                ${
                  isActive(item.href)
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }
                ${item.id === 'add-listing' ? 'bg-orange-500 text-white hover:bg-orange-600' : ''}
              `}
              aria-label={item.label}
            >
              <div
                className={`
                transition-colors duration-200
                ${
                  item.id === 'add-listing'
                    ? 'text-white'
                    : isActive(item.href)
                      ? 'text-orange-600'
                      : 'text-gray-500 group-hover:text-gray-700'
                }
              `}
              >
                {item.icon}
              </div>
              <span
                className={`
                text-xs font-medium text-center leading-none
                ${item.id === 'add-listing' ? 'text-white' : ''}
              `}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Bottom Navigation */}
        <nav className="flex flex-col gap-2">
          {bottomItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`
                group flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200
                ${
                  isActive(item.href)
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }
              `}
              aria-label={item.label}
            >
              <div
                className={`
                transition-colors duration-200
                ${isActive(item.href) ? 'text-orange-600' : 'text-gray-500 group-hover:text-gray-700'}
              `}
              >
                {item.icon}
              </div>
              <span className="text-xs font-medium text-center leading-none">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
