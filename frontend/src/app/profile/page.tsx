'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api, apiClient } from '../../shared/api';
import { User } from '../../shared/types';
import { useAuthGuard } from '../../shared/hooks/useAuthGuard';
import ProfileForm from '../../features/profile/ProfileForm';

export default function ProfilePage() {
  const router = useRouter();
  const { isReady, isLoading: authLoading, user: authUser } = useAuthGuard();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    loadProfile();
  }, [isReady]);

  const loadProfile = async () => {
    console.log('Profile: Starting loadProfile function');
    
    try {
      setLoading(true);

      console.log('Profile: Making API request to getProfile');
      // Спроба завантажити профіль
      const response = await api.users.getProfile();
      console.log('Profile: API response:', response);
      
      if (response.success && response.data) {
        const userData = response.data as User;
        setUser(userData);
        console.log('Profile: Profile loaded successfully:', userData);
      } else {
        console.log('Profile: Failed to load profile:', response);
        // Якщо профіль не завантажився, перенаправляємо на логін
        router.push('/login?redirect=/profile');
        return;
      }
    } catch (error: any) {
      console.error('Profile: Error loading profile:', error);
      console.error('Profile: Error details:', {
        message: error.message,
        status: error.status,
        code: error.code,
        field: error.field,
        details: error.details
      });
      
      // Перевіряємо тип помилки
      if (error.status === 401 || error.message?.includes('Unauthorized') || error.message?.includes('Invalid token')) {
        console.log('Profile: Token is invalid, redirecting to login');
        router.push('/login?redirect=/profile');
        return;
      }
      
      // Для інших помилок показуємо повідомлення
      console.error('Profile: Unexpected error:', error);
    } finally {
      setLoading(false);
      console.log('Profile: loadProfile completed, loading set to false');
    }
  };

  // Показуємо loading поки AuthGuard завантажується або ми завантажуємо профіль
  if (authLoading || !isReady || loading) {
    return (
      <div className="flex-1 w-full max-w-3xl mx-auto py-12 px-4 md:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  // Якщо немає користувача після завантаження, показуємо повідомлення
  if (!user) {
    return (
      <div className="flex-1 w-full max-w-3xl mx-auto py-12 px-4 md:px-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Потрібна авторизація</h1>
            <p className="text-gray-600 mb-6">Для перегляду профілю потрібно увійти в систему</p>
            <button
              onClick={() => router.push('/login?redirect=/profile')}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Увійти в систему
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-3xl mx-auto py-12 px-4 md:px-8">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Профіль</h1>
          <button
            onClick={() => setEditing(!editing)}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            {editing ? 'Скасувати' : 'Редагувати'}
          </button>
        </div>

        {editing ? (
          <ProfileForm
            user={user}
            onSuccess={(updatedUser) => {
              setUser(updatedUser);
              setEditing(false);
            }}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <p className="text-gray-900">{user?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Роль</label>
              <p className="text-gray-900 capitalize">{user?.role}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Дата реєстрації
              </label>
              <p className="text-gray-900">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('uk-UA')
                  : 'Не вказано'}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Швидкі дії</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => router.push('/profile/favorites')}
              className="p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
            >
              <div className="text-orange-600 font-medium">Улюблені об'єкти</div>
              <div className="text-sm text-gray-600">Переглянути збережені</div>
            </button>
            <button
              onClick={() => router.push('/profile/settings')}
              className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <div className="text-blue-600 font-medium">Налаштування</div>
              <div className="text-sm text-gray-600">Безпека та сповіщення</div>
            </button>
            <button
              onClick={() => router.push('/search')}
              className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
            >
              <div className="text-green-600 font-medium">Пошук</div>
              <div className="text-sm text-gray-600">Знайти нерухомість</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
