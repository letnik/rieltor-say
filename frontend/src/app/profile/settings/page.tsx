'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '../../../features/auth/context/AuthContext';
import SettingsPanel from '../../../features/profile/SettingsPanel';

export default function SettingsPage() {
  const router = useRouter();
  const { state: authState } = useAuthContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Перевіряємо авторизацію
    if (!authState.token) {
      router.push('/login?redirect=/profile/settings');
      return;
    }
    setLoading(false);
  }, [authState.token, router]);

  if (loading) {
    return (
      <div className="flex-1 w-full max-w-4xl mx-auto py-12 px-4 md:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto py-12 px-4 md:px-8">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Налаштування профілю</h1>
          <p className="text-gray-600 mt-2">Керуйте своїми налаштуваннями та сповіщеннями</p>
        </div>

        <SettingsPanel />
      </div>
    </div>
  );
}
