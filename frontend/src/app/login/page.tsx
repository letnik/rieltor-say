'use client';

import { useAuthGuard } from '../../shared/hooks/useAuthGuard';
import LoginForm from '../../features/auth/components/LoginForm';
import Link from 'next/link';

export default function LoginPage() {
  const { isReady, isLoading } = useAuthGuard({ requireAuth: false });

  // Показуємо loading поки перевіряємо авторизацію
  if (isLoading || !isReady) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo */}
        <Link href="/" className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">RS</span>
          </div>
        </Link>

        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Вхід в акаунт</h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Або{' '}
          <Link href="/register" className="font-medium text-orange-600 hover:text-orange-500">
            створіть новий акаунт
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <LoginForm standalone={true} />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          Продовжуючи, ви погоджуєтесь з нашими{' '}
          <Link href="/terms" className="text-orange-600 hover:text-orange-500">
            умовами користування
          </Link>{' '}
          та{' '}
          <Link href="/privacy" className="text-orange-600 hover:text-orange-500">
            політикою конфіденційності
          </Link>
        </p>
      </div>
    </div>
  );
}
