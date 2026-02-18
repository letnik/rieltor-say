'use client';

import { useState, useEffect } from 'react';
import { useAuthContext } from '../features/auth';
import { api } from '../shared/api';

interface FavoriteButtonProps {
  listingId: string;
  className?: string;
  showText?: boolean;
}

export default function FavoriteButton({
  listingId,
  className = '',
  showText = false,
}: FavoriteButtonProps) {
  const { state } = useAuthContext();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (state.isAuthenticated && !state.isLoading) {
      checkFavoriteStatus();
    }
  }, [state.isAuthenticated, state.isLoading, listingId]);

  const checkFavoriteStatus = async () => {
    try {
      const response = await api.favorites.check(listingId);
      if (response.success) {
        setIsFavorite(response.data.isFavorite);
      }
    } catch (err) {
      console.error('Error checking favorite status:', err);
    }
  };

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!state.isAuthenticated) {
      // TODO: show login modal or redirect
      alert('Увійдіть в систему для додавання в улюблені');
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.favorites.toggle(listingId);

      if (response.success) {
        setIsFavorite(!isFavorite);
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Показуємо loading поки AuthContext не готовий
  if (state.isLoading) {
    return (
      <button
        disabled
        className={`
          inline-flex items-center justify-center
          w-10 h-10 rounded-full transition-all duration-200
          bg-gray-100 text-gray-400
          border border-gray-200
          cursor-not-allowed opacity-50
          ${className}
        `.trim()}
      >
        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </button>
    );
  }

  const buttonClasses = `
    inline-flex items-center justify-center
    w-10 h-10 rounded-full transition-all duration-200
    ${
      isFavorite
        ? 'bg-red-50 text-red-500 hover:bg-red-100'
        : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
    }
    border border-gray-200 shadow-sm
    ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}
    ${className}
  `.trim();

  const heartPath = isFavorite
    ? 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
    : 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z';

  if (showText) {
    return (
      <button
        onClick={handleToggleFavorite}
        disabled={isLoading}
        className={`
          inline-flex items-center gap-2 px-4 py-2 rounded-lg
          transition-all duration-200
          ${
            isFavorite
              ? 'bg-red-50 text-red-600 border-red-200'
              : 'bg-white text-gray-600 border-gray-200'
          }
          border hover:shadow-sm
          ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
          ${className}
        `.trim()}
        title={isFavorite ? 'Видалити з улюблених' : 'Додати в улюблені'}
      >
        <svg
          className="w-5 h-5"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={isFavorite ? 0 : 2}
            d={heartPath}
          />
        </svg>
        {isFavorite ? 'В улюблених' : 'Додати в улюблені'}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className={buttonClasses}
      title={isFavorite ? 'Видалити з улюблених' : 'Додати в улюблені'}
    >
      {isLoading ? (
        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        <svg
          className="w-5 h-5"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={isFavorite ? 0 : 2}
            d={heartPath}
          />
        </svg>
      )}
    </button>
  );
}
