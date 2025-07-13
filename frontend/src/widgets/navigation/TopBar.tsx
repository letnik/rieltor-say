'use client';

import React, { useState, useCallback } from 'react';

interface TopBarProps {
  onMenuToggle?: () => void;
  isMenuOpen?: boolean;
  onAuthAction?: (action: 'login' | 'register') => void;
  isAuthenticated?: boolean;
  username?: string;
}

const TopBar: React.FC<TopBarProps> = ({
  onMenuToggle,
  isMenuOpen = false,
  onAuthAction,
  isAuthenticated = false,
  username,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthClick = useCallback(async () => {
    if (isAuthenticated) {
      // Handle logout or profile
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate loading
      onAuthAction?.('login');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, onAuthAction]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 md:left-20 h-14 bg-gray-300 flex items-center justify-between px-4 md:px-8 border-b border-gray-400 z-10">
      {/* Mobile menu button */}
      <button
        className="md:hidden p-2 rounded hover:bg-gray-400 transition-colors"
        onClick={onMenuToggle}
        aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
        aria-expanded={isMenuOpen}
      >
        <div className="w-6 h-6 flex flex-col justify-center items-center">
          <div
            className={`w-5 h-0.5 bg-gray-700 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-0.5' : ''}`}
          />
          <div
            className={`w-5 h-0.5 bg-gray-700 mt-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
          />
          <div
            className={`w-5 h-0.5 bg-gray-700 mt-1 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-0.5' : ''}`}
          />
        </div>
      </button>

      {/* News section */}
      <div className="flex-1 flex justify-center">
        <button
          className="text-base md:text-lg font-medium text-gray-700 hover:text-gray-900 transition-colors px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={() => {
            /* Handle news click */
          }}
          onKeyDown={(e) =>
            handleKeyDown(e, () => {
              /* Handle news click */
            })
          }
          aria-label="Перейти до новин"
        >
          Новини
        </button>
      </div>

      {/* Auth section */}
      <div className="flex items-center gap-2">
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <span className="text-sm md:text-base font-medium text-gray-700 hidden sm:block">
              {username}
            </span>
            <button
              className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={handleAuthClick}
              onKeyDown={(e) => handleKeyDown(e, handleAuthClick)}
              aria-label="Профіль користувача"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <span className="text-white text-sm">👤</span>
              )}
            </button>
          </div>
        ) : (
          <button
            className="flex items-center gap-2 hover:bg-gray-400 px-3 py-2 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={handleAuthClick}
            onKeyDown={(e) => handleKeyDown(e, handleAuthClick)}
            disabled={isLoading}
          >
            <span className="text-sm md:text-lg font-medium text-gray-700">
              {isLoading ? 'Завантаження...' : 'Увійти'}
            </span>
            <div className="w-6 h-6 md:w-8 md:h-8 bg-gray-500 rounded-full flex items-center justify-center">
              {isLoading ? (
                <div className="animate-spin rounded-full h-3 w-3 md:h-4 md:w-4 border-b-2 border-white"></div>
              ) : (
                <span className="text-white text-xs md:text-sm">👤</span>
              )}
            </div>
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;
