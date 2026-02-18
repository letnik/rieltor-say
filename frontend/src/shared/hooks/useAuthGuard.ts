import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '../../features/auth/context/AuthContext';

interface UseAuthGuardOptions {
  redirectTo?: string;
  requireAuth?: boolean;
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const { redirectTo = '/login', requireAuth = true } = options;
  const router = useRouter();
  const { state: authState } = useAuthContext();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Чекаємо поки AuthContext завантажиться
    if (authState.isLoading) {
      return;
    }

    // Якщо потрібна авторизація і користувач не авторизований
    if (requireAuth && (!authState.isAuthenticated || !authState.token)) {
      const currentPath = window.location.pathname;
      const loginUrl = `${redirectTo}?redirect=${encodeURIComponent(currentPath)}`;
      console.log(`AuthGuard: Redirecting to ${loginUrl}`);
      router.push(loginUrl);
      return;
    }

    // Якщо користувач авторизований і ми на сторінці авторизації
    if (!requireAuth && authState.isAuthenticated && authState.token) {
      const redirect = new URLSearchParams(window.location.search).get('redirect') || '/';
      console.log(`AuthGuard: User is authenticated, redirecting to ${redirect}`);
      router.push(redirect);
      return;
    }

    setIsReady(true);
  }, [authState.isLoading, authState.isAuthenticated, authState.token, requireAuth, redirectTo, router]);

  return {
    isReady,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading,
    user: authState.user,
  };
} 