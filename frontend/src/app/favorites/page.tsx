'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuthContext } from '../../features/auth';
import { api } from '../../shared/api';

interface FavoriteItem {
  id: string;
  createdAt: string;
  listing: {
    id: string;
    propertyType: string;
    dealType: string;
    status: string;
    basicInfo: {
      rooms: number;
      totalArea: number;
      floor?: number;
    };
    location: {
      city: string;
      district: string;
      address: string;
    };
    priceInfo: {
      price: number;
      currency: string;
    };
    description: string;
    mainImage: string | null;
    realtor: {
      id: string;
      firstName: string;
      lastName: string;
      agencyName?: string;
      rating: number;
    };
    createdAt: string;
  };
}

export default function FavoritesPage() {
  const { state } = useAuthContext();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (state.isAuthenticated) {
      loadFavorites();
    } else {
      setIsLoading(false);
    }
  }, [state.isAuthenticated]);

  const loadFavorites = async () => {
    try {
      setIsLoading(true);
      const response = await api.favorites.getAll();

      if (response.success) {
        setFavorites(response.data.favorites || []);
      } else {
        setError('Помилка завантаження улюблених');
      }
    } catch (err) {
      setError('Помилка мережі');
      console.error('Error loading favorites:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFromFavorites = async (listingId: string) => {
    try {
      const response = await api.favorites.remove(listingId);

      if (response.success) {
        setFavorites((prev) => prev.filter((fav) => fav.listing.id !== listingId));
      } else {
        console.error('Error removing from favorites');
      }
    } catch (err) {
      console.error('Error removing from favorites:', err);
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('uk-UA').format(price) + ' ' + currency;
  };

  const getDealTypeText = (dealType: string) => {
    const types: Record<string, string> = {
      RENT_LONG: 'Довготривала оренда',
      RENT_SHORT: 'Короткотривала оренда',
      RENT_DAILY: 'Подобова оренда',
      SALE: 'Продаж',
    };
    return types[dealType] || dealType;
  };

  const getPropertyTypeText = (propertyType: string) => {
    const types: Record<string, string> = {
      APARTMENT: 'Квартира',
      HOUSE: 'Будинок',
      ROOM: 'Кімната',
      COMMERCIAL: 'Комерція',
    };
    return types[propertyType] || propertyType;
  };

  if (!state.isAuthenticated) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Увійдіть в аккаунт</h3>
          <p className="text-gray-500 mb-6">
            Щоб переглядати улюблені оголошення, потрібно увійти в систему
          </p>
          <Link
            href="/login"
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Увійти
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Улюблені оголошення</h1>
        </div>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Улюблені оголошення</h1>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadFavorites}
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Спробувати знову
          </button>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Улюблені оголошення</h1>
          <p className="text-gray-600">Тут зберігаються ваші улюблені об'єкти нерухомості</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Ще немає улюблених</h3>
          <p className="text-gray-500 mb-6">
            Додайте оголошення в улюблені, щоб переглядати їх тут
          </p>
          <Link
            href="/search"
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Перейти до пошуку
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Улюблені оголошення</h1>
        <p className="text-gray-600">
          У вас {favorites.length}{' '}
          {favorites.length === 1 ? 'улюблене оголошення' : 'улюблених оголошень'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((favorite) => (
          <div
            key={favorite.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Image */}
            <div className="aspect-video bg-gray-200 relative">
              {favorite.listing.mainImage ? (
                <img
                  src={favorite.listing.mainImage}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                    />
                  </svg>
                </div>
              )}

              {/* Remove button */}
              <button
                onClick={() => handleRemoveFromFavorites(favorite.listing.id)}
                className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-red-50 transition-colors"
                title="Видалити з улюблених"
              >
                <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded">
                  {getDealTypeText(favorite.listing.dealType)}
                </span>
                <span className="text-sm text-gray-500">
                  {getPropertyTypeText(favorite.listing.propertyType)}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {favorite.listing.description}
              </h3>

              <div className="text-sm text-gray-600 mb-2">
                📍 {favorite.listing.location.city}, {favorite.listing.location.district}
              </div>

              <div className="text-sm text-gray-600 mb-3">
                🏠 {favorite.listing.basicInfo.rooms} кімн., {favorite.listing.basicInfo.totalArea}{' '}
                м²
                {favorite.listing.basicInfo.floor && `, ${favorite.listing.basicInfo.floor} поверх`}
              </div>

              <div className="flex justify-between items-center mb-3">
                <div className="text-lg font-bold text-gray-900">
                  {formatPrice(
                    favorite.listing.priceInfo.price,
                    favorite.listing.priceInfo.currency,
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <div className="text-gray-500">
                  {favorite.listing.realtor.firstName} {favorite.listing.realtor.lastName}
                  {favorite.listing.realtor.rating && (
                    <span className="ml-1">⭐ {favorite.listing.realtor.rating}</span>
                  )}
                </div>

                <Link
                  href={`/property/${favorite.listing.id}`}
                  className="text-orange-600 hover:text-orange-700 font-medium"
                >
                  Детальніше →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
