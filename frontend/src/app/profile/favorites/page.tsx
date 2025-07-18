'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '../../../features/auth/context/AuthContext';
import FavoritesList from '../../../features/profile/FavoritesList';

export default function FavoritesPage() {
  const router = useRouter();
  const { state: authState } = useAuthContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Перевіряємо авторизацію
    if (!authState.token) {
      router.push('/login?redirect=/profile/favorites');
      return;
    }
    setLoading(false);
  }, [authState.token, router]);

  if (loading) {
    return (
      <div className="flex-1 w-full max-w-6xl mx-auto py-12 px-4 md:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-64"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto py-12 px-4 md:px-8">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Улюблені об'єкти</h1>
          <p className="text-gray-600 mt-2">Ваші збережені об'єкти нерухомості</p>
        </div>

        <FavoritesList />
      </div>
    </div>
  );
}
