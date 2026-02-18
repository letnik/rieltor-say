'use client';

import { useState, useEffect } from 'react';
import { useAuthContext } from '@/features/auth/context/AuthContext';
import { apiClient, api } from '@/shared/api';
import { logFrontend } from '@/shared/logger';

type TestType = 'sync' | 'auth' | 'api' | 'redirect' | 'rewrite' | 'env' | 'tailwind';

interface TestResult {
  timestamp: string;
  type: TestType;
  message: string;
  data?: any;
}

export default function TestPage() {
  const { state, login, logout } = useAuthContext();
  const [results, setResults] = useState<TestResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTest, setActiveTest] = useState<TestType | null>(null);

  const addResult = (type: TestType, message: string, data?: any) => {
    const result: TestResult = {
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
      data
    };
    setResults(prev => [...prev, result]);
    console.log(`[${type.toUpperCase()}] ${message}`, data);
  };

  const clearResults = () => {
    setResults([]);
  };

  // === СИНХРОНІЗАЦІЯ МІЖ ВКЛАДКАМИ ===
  const testSync = () => {
    setActiveTest('sync');
    addResult('sync', '=== Testing Tab Synchronization ===');
    addResult('sync', `Current auth state: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}, hasUser=${!!state.user}`);
    
    // Перевіряємо localStorage
    const token = localStorage.getItem('authToken');
    const refreshToken = localStorage.getItem('refreshToken');
    const user = localStorage.getItem('user');
    
    addResult('sync', `localStorage: token=${!!token}, refreshToken=${!!refreshToken}, user=${!!user}`);
    addResult('sync', `Token length: ${token?.length || 0}, User data length: ${user?.length || 0}`);
    
    // Перевіряємо cookies
    const cookies = document.cookie.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split('=');
      acc[key] = value;
      return acc;
    }, {} as Record<string, string>);
    
    addResult('sync', `Cookies: authToken=${!!cookies.authToken}, authTokenLength=${cookies.authToken?.length || 0}`);
    
    // Перевіряємо BroadcastChannel
    try {
      const channel = new BroadcastChannel('auth-sync');
      addResult('sync', 'BroadcastChannel: Available');
      channel.close();
    } catch (error) {
      addResult('sync', 'BroadcastChannel: Not available');
    }
    
    addResult('sync', 'Storage event listener: Active');
    addResult('sync', '=== Sync Test Complete ===');
  };

  const testLogin = async () => {
    setActiveTest('sync');
    addResult('sync', '=== Testing Login ===');
    try {
      await login({ email: 'test@example.com', password: 'test123456' });
      addResult('sync', 'Login successful');
      setTimeout(() => {
        addResult('sync', `Post-login state: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}`);
        addResult('sync', `Post-login localStorage: token=${!!localStorage.getItem('authToken')}`);
      }, 1000);
    } catch (error) {
      addResult('sync', `Login failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testLogout = async () => {
    setActiveTest('sync');
    addResult('sync', '=== Testing Logout ===');
    try {
      await logout();
      addResult('sync', 'Logout successful');
      setTimeout(() => {
        addResult('sync', `Post-logout state: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}`);
        addResult('sync', `Post-logout localStorage: token=${!!localStorage.getItem('authToken')}`);
      }, 1000);
    } catch (error) {
      addResult('sync', `Logout failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testStorageEvent = () => {
    setActiveTest('sync');
    addResult('sync', '=== Testing Storage Event ===');
    
    const testToken = 'test-token-' + Date.now();
    localStorage.setItem('authToken', testToken);
    addResult('sync', `Set test token: ${testToken}`);
    addResult('sync', 'Storage event should trigger in other tabs');
    
    setTimeout(() => {
      localStorage.removeItem('authToken');
      addResult('sync', 'Removed test token');
    }, 2000);
  };

  const testBroadcastChannel = () => {
    setActiveTest('sync');
    addResult('sync', '=== Testing BroadcastChannel ===');
    
    try {
      const channel = new BroadcastChannel('auth-sync');
      channel.postMessage({
        type: 'AUTH_CHANGE',
        hasToken: true,
        timestamp: Date.now()
      });
      addResult('sync', 'BroadcastChannel message sent');
      
      setTimeout(() => {
        channel.close();
        addResult('sync', 'BroadcastChannel closed');
      }, 1000);
    } catch (error) {
      addResult('sync', `BroadcastChannel error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // === АВТОРИЗАЦІЯ ===
  const testAuth = async () => {
    setActiveTest('auth');
    setIsLoading(true);
    addResult('auth', '=== ПОЧАТОК ГЛИБОКОГО ТЕСТУВАННЯ АВТОРИЗАЦІЇ ===');
    
    try {
      // Тест 1: Перевірка поточного стану AuthContext
      addResult('auth', '=== ТЕСТ 1: ПОТОЧНИЙ СТАН AUTHCONTEXT ===');
      addResult('auth', `isAuthenticated: ${state.isAuthenticated}`);
      addResult('auth', `isLoading: ${state.isLoading}`);
      addResult('auth', `user: ${JSON.stringify(state.user, null, 2)}`);
      addResult('auth', `error: ${state.error?.message || 'null'}`);
      addResult('auth', `token: ${state.token ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
      addResult('auth', `refreshToken: ${state.refreshToken ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);

      // Тест 2: Перевірка localStorage
      addResult('auth', '=== ТЕСТ 2: LOCALSTORAGE ===');
      const storedToken = localStorage.getItem('authToken');
      const storedRefreshToken = localStorage.getItem('refreshToken');
      const storedUser = localStorage.getItem('user');
      
      addResult('auth', `localStorage authToken: ${storedToken ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
      addResult('auth', `localStorage refreshToken: ${storedRefreshToken ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
      addResult('auth', `localStorage user: ${storedUser ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
      
      if (storedToken) {
        addResult('auth', `Token length: ${storedToken.length}`);
        addResult('auth', `Token starts with: ${storedToken.substring(0, 20)}...`);
      }

      // Тест 3: Перевірка API клієнта
      addResult('auth', '=== ТЕСТ 3: API КЛІЄНТ ===');
      addResult('auth', `API Base URL: ${apiClient['baseUrl']}`);
      addResult('auth', `API Default Headers: ${JSON.stringify(apiClient['defaultHeaders'])}`);
      
      // Тест 4: Тестування логіну
      addResult('auth', '=== ТЕСТ 4: ДЕТАЛЬНИЙ ЛОГІН ===');
      
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };
      
      addResult('auth', `Спроба логіну з даними: ${JSON.stringify(loginData)}`);
      
      try {
        addResult('auth', 'Початок логіну...');
        await login(loginData);
        addResult('auth', '✅ Логін успішний');
        
        await new Promise(resolve => setTimeout(resolve, 100));
        
        addResult('auth', `Після логіну - isAuthenticated: ${state.isAuthenticated}`);
        addResult('auth', `Після логіну - token: ${state.token ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
        addResult('auth', `Після логіну - user: ${state.user ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
        
        const storedToken = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('user');
        addResult('auth', `localStorage після логіну - token: ${storedToken ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
        addResult('auth', `localStorage після логіну - user: ${storedUser ? 'ПРИСУТНІЙ' : 'ВІДСУТНІЙ'}`);
        
        // Тест 5: Перевірка токена в API клієнті
        addResult('auth', '=== ТЕСТ 5: ТОКЕН В API КЛІЄНТІ ===');
        const apiHeaders = (apiClient as any)['defaultHeaders'];
        addResult('auth', `API Headers після логіну: ${JSON.stringify(apiHeaders)}`);
        
        // Тест 6: Тестування запиту профілю
        addResult('auth', '=== ТЕСТ 6: ЗАПИТ ПРОФІЛЮ ===');
        
        try {
          const profileResponse = await api.users.getProfile();
          addResult('auth', `✅ Профіль отримано: ${JSON.stringify(profileResponse, null, 2)}`);
        } catch (error: any) {
          addResult('auth', `❌ Помилка профілю: ${error.message}`);
          addResult('auth', `Статус: ${error.status}`);
        }
        
        // Тест 7: Тестування безпосереднього API запиту
        addResult('auth', '=== ТЕСТ 7: ПРЯМИЙ API ЗАПИТ ===');
        
        try {
          const response = await fetch('/api/users/profile', {
            headers: {
              'Authorization': `Bearer ${state.token}`,
              'Content-Type': 'application/json'
            }
          });
          
          addResult('auth', `Статус відповіді: ${response.status}`);
          
          if (response.ok) {
            const data = await response.json();
            addResult('auth', `✅ Дані профілю: ${JSON.stringify(data, null, 2)}`);
          } else {
            const errorText = await response.text();
            addResult('auth', `❌ Помилка: ${errorText}`);
          }
        } catch (error: any) {
          addResult('auth', `❌ Помилка fetch: ${error.message}`);
        }
        
        // Тест 8: Перевірка проксування Next.js
        addResult('auth', '=== ТЕСТ 8: ПЕРЕВІРКА ПРОКСУВАННЯ ===');
        
        try {
          const proxyResponse = await fetch('/api/health');
          addResult('auth', `Health check статус: ${proxyResponse.status}`);
          if (proxyResponse.ok) {
            const healthData = await proxyResponse.json();
            addResult('auth', `Health check дані: ${JSON.stringify(healthData)}`);
          }
        } catch (error: any) {
          addResult('auth', `❌ Health check помилка: ${error.message}`);
        }
        
        // Тест 9: Перевірка валідації токена
        addResult('auth', '=== ТЕСТ 9: ВАЛІДАЦІЯ ТОКЕНА ===');
        
        if (state.token) {
          try {
            const tokenParts = state.token.split('.');
            if (tokenParts.length === 3) {
              const payload = JSON.parse(atob(tokenParts[1]));
              addResult('auth', `Токен payload: ${JSON.stringify(payload, null, 2)}`);
              
              const now = Math.floor(Date.now() / 1000);
              const exp = payload.exp;
              addResult('auth', `Поточний час: ${now}`);
              addResult('auth', `Час закінчення: ${exp}`);
              addResult('auth', `Токен дійсний: ${now < exp ? 'ТАК' : 'НІ'}`);
            }
          } catch (error: any) {
            addResult('auth', `❌ Помилка декодування токена: ${error.message}`);
          }
        }
        
      } catch (loginError: any) {
        addResult('auth', `❌ Помилка логіну: ${loginError.message}`);
        addResult('auth', `Деталі помилки: ${JSON.stringify(loginError, null, 2)}`);
      }
      
    } catch (error: any) {
      addResult('auth', `❌ Критична помилка тестування: ${error.message}`);
    } finally {
      setIsLoading(false);
      addResult('auth', '=== ЗАВЕРШЕННЯ ТЕСТУВАННЯ ===');
    }
  };

  const clearAuth = () => {
    logout();
    addResult('auth', 'Авторизацію очищено');
  };

  // === API ТЕСТИ ===
  const testApi = async () => {
    setActiveTest('api');
    addResult('api', '=== Testing API Client ===');
    
    try {
      // Test API base URL
      addResult('api', `API Base URL: ${apiClient['baseUrl']}`);
      addResult('api', `API Default Headers: ${JSON.stringify(apiClient['defaultHeaders'])}`);
      
      // Test health endpoint
      addResult('api', 'Testing health endpoint...');
      const healthResponse = await fetch('/api/health');
      addResult('api', `Health status: ${healthResponse.status}`);
      
      if (healthResponse.ok) {
        const healthData = await healthResponse.json();
        addResult('api', `Health data: ${JSON.stringify(healthData)}`);
      }
      
      // Test auth endpoints
      addResult('api', 'Testing auth endpoints...');
      
      // Test login endpoint
      const loginResponse = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test123456' })
      });
      
      addResult('api', `Login status: ${loginResponse.status}`);
      const loginData = await loginResponse.json();
      addResult('api', `Login response: ${JSON.stringify(loginData, null, 2)}`);
      
    } catch (error: any) {
      addResult('api', `API test error: ${error.message}`);
    }
  };

  // === РЕДИРЕКТ ТЕСТИ ===
  const testRedirect = () => {
    setActiveTest('redirect');
    addResult('redirect', '=== Testing Redirect Logic ===');
    addResult('redirect', `Current auth state: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}, hasUser=${!!state.user}`);
    addResult('redirect', `Current URL: ${window.location.href}`);
    addResult('redirect', `Search params: ${window.location.search}`);
    
    const redirect = new URLSearchParams(window.location.search).get('redirect') || '/';
    addResult('redirect', `Redirect target: ${redirect}`);
    
    const isAuthRoute = ['/login', '/register'].some(route => window.location.pathname.startsWith(route));
    addResult('redirect', `Is auth route: ${isAuthRoute}`);
    
    if (isAuthRoute && state.isAuthenticated) {
      addResult('redirect', '✅ Should redirect to: ' + redirect);
    } else if (isAuthRoute && !state.isAuthenticated) {
      addResult('redirect', '❌ Should stay on auth page (not authenticated)');
    } else {
      addResult('redirect', 'ℹ️ Not an auth route');
    }
  };

  // === REWRITE ТЕСТИ ===
  const testRewrite = async () => {
    setActiveTest('rewrite');
    addResult('rewrite', '=== Testing Next.js Rewrites ===');
    
    try {
      // Test 1: Direct fetch to /api/auth/login
      addResult('rewrite', '1. Testing: fetch("/api/auth/login")');
      const response1 = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test123456' })
      });
      addResult('rewrite', `Response status: ${response1.status} ${response1.statusText}`);
      addResult('rewrite', `Response URL: ${response1.url}`);
      const data1 = await response1.json();
      addResult('rewrite', `Response data: ${JSON.stringify(data1, null, 2)}`);
      
      // Test 2: Test health endpoint
      addResult('rewrite', '2. Testing: fetch("/api/health")');
      const response2 = await fetch('/api/health');
      addResult('rewrite', `Response status: ${response2.status} ${response2.statusText}`);
      addResult('rewrite', `Response URL: ${response2.url}`);
      const data2 = await response2.json();
      addResult('rewrite', `Response data: ${JSON.stringify(data2, null, 2)}`);
      
      // Test 3: Test non-existent endpoint
      addResult('rewrite', '3. Testing: fetch("/api/non-existent")');
      const response3 = await fetch('/api/non-existent');
      addResult('rewrite', `Response status: ${response3.status} ${response3.statusText}`);
      addResult('rewrite', `Response URL: ${response3.url}`);
      
    } catch (error: any) {
      addResult('rewrite', `Error: ${error.message}`);
    }
  };

  // === ENV ТЕСТИ ===
  const testEnv = () => {
    setActiveTest('env');
    addResult('env', '=== Testing Environment Variables ===');
    
    // Test environment variables
    const envVars = {
      'NODE_ENV': process.env.NODE_ENV,
      'NEXT_PUBLIC_API_URL': process.env.NEXT_PUBLIC_API_URL,
      'NEXT_PUBLIC_APP_NAME': process.env.NEXT_PUBLIC_APP_NAME,
    };
    
    addResult('env', `Environment variables: ${JSON.stringify(envVars, null, 2)}`);
    
    // Test browser environment
    addResult('env', `User Agent: ${navigator.userAgent}`);
    addResult('env', `Platform: ${navigator.platform}`);
    addResult('env', `Language: ${navigator.language}`);
    addResult('env', `Cookies Enabled: ${navigator.cookieEnabled}`);
    addResult('env', `Local Storage: ${typeof localStorage !== 'undefined' ? 'Available' : 'Not available'}`);
    addResult('env', `Session Storage: ${typeof sessionStorage !== 'undefined' ? 'Available' : 'Not available'}`);
  };

  // === TAILWIND ТЕСТИ ===
  const testTailwind = () => {
    setActiveTest('tailwind');
    addResult('tailwind', '=== Testing Tailwind CSS ===');
    
    // Test basic Tailwind classes
    const testClasses = [
      'bg-blue-500',
      'text-white',
      'p-4',
      'rounded',
      'hover:bg-blue-600',
      'focus:ring-2',
      'focus:ring-blue-500',
      'transition-colors'
    ];
    
    addResult('tailwind', `Testing Tailwind classes: ${testClasses.join(', ')}`);
    addResult('tailwind', 'Tailwind CSS should be working if you see styled buttons below');
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Універсальна тестова сторінка</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Тести */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Тести</h2>
          
          {/* Синхронізація */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-blue-600">🔄 Синхронізація</h3>
            <div className="space-y-2">
              <button
                onClick={testSync}
                className="w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 text-sm"
              >
                Перевірити синхронізацію
              </button>
              <button
                onClick={testLogin}
                className="w-full bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 text-sm"
              >
                Тест логіну
              </button>
              <button
                onClick={testLogout}
                className="w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 text-sm"
              >
                Тест логауту
              </button>
              <button
                onClick={testStorageEvent}
                className="w-full bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 text-sm"
              >
                Тест Storage Event
              </button>
              <button
                onClick={testBroadcastChannel}
                className="w-full bg-purple-500 text-white px-3 py-2 rounded hover:bg-purple-600 text-sm"
              >
                Тест BroadcastChannel
              </button>
            </div>
          </div>

          {/* Авторизація */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-green-600">🔐 Авторизація</h3>
            <div className="space-y-2">
              <button
                onClick={testAuth}
                disabled={isLoading}
                className="w-full bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 text-sm disabled:opacity-50"
              >
                {isLoading ? 'Тестування...' : 'Глибоке тестування'}
              </button>
              <button
                onClick={clearAuth}
                className="w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 text-sm"
              >
                Очистити авторизацію
              </button>
            </div>
          </div>

          {/* API */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-orange-600">🌐 API</h3>
            <div className="space-y-2">
              <button
                onClick={testApi}
                className="w-full bg-orange-500 text-white px-3 py-2 rounded hover:bg-orange-600 text-sm"
              >
                Тест API клієнта
              </button>
            </div>
          </div>

          {/* Редіректи */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-purple-600">🔄 Редіректи</h3>
            <div className="space-y-2">
              <button
                onClick={testRedirect}
                className="w-full bg-purple-500 text-white px-3 py-2 rounded hover:bg-purple-600 text-sm"
              >
                Тест редиректів
              </button>
            </div>
          </div>

          {/* Rewrites */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-indigo-600">⚙️ Rewrites</h3>
            <div className="space-y-2">
              <button
                onClick={testRewrite}
                className="w-full bg-indigo-500 text-white px-3 py-2 rounded hover:bg-indigo-600 text-sm"
              >
                Тест Next.js Rewrites
              </button>
            </div>
          </div>

          {/* Environment */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-gray-600">🌍 Environment</h3>
            <div className="space-y-2">
              <button
                onClick={testEnv}
                className="w-full bg-gray-500 text-white px-3 py-2 rounded hover:bg-gray-600 text-sm"
              >
                Тест змінних середовища
              </button>
            </div>
          </div>

          {/* Tailwind */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3 text-cyan-600">🎨 Tailwind</h3>
            <div className="space-y-2">
              <button
                onClick={testTailwind}
                className="w-full bg-cyan-500 text-white px-3 py-2 rounded hover:bg-cyan-600 text-sm"
              >
                Тест Tailwind CSS
              </button>
            </div>
          </div>

          <button
            onClick={clearResults}
            className="w-full bg-gray-500 text-white px-3 py-2 rounded hover:bg-gray-600"
          >
            Очистити результати
          </button>
        </div>

        {/* Результати */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Результати</h2>
          <div className="bg-gray-100 p-4 rounded h-96 overflow-y-auto">
            {results.map((result, index) => (
              <div key={index} className="mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    result.type === 'sync' ? 'bg-blue-100 text-blue-800' :
                    result.type === 'auth' ? 'bg-green-100 text-green-800' :
                    result.type === 'api' ? 'bg-orange-100 text-orange-800' :
                    result.type === 'redirect' ? 'bg-purple-100 text-purple-800' :
                    result.type === 'rewrite' ? 'bg-indigo-100 text-indigo-800' :
                    result.type === 'env' ? 'bg-gray-100 text-gray-800' :
                    'bg-cyan-100 text-cyan-800'
                  }`}>
                    {result.type.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500">{result.timestamp}</span>
                </div>
                <div className="text-sm font-mono mt-1 ml-4">
                  {result.message}
                </div>
                {result.data && (
                  <div className="text-xs text-gray-600 mt-1 ml-4">
                    <pre className="whitespace-pre-wrap">{JSON.stringify(result.data, null, 2)}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind Test Demo */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Tailwind CSS Demo</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-blue-500 text-white p-4 rounded hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 transition-colors">
            Blue Button
          </button>
          <button className="bg-green-500 text-white p-4 rounded hover:bg-green-600 focus:ring-2 focus:ring-green-500 transition-colors">
            Green Button
          </button>
          <button className="bg-red-500 text-white p-4 rounded hover:bg-red-600 focus:ring-2 focus:ring-red-500 transition-colors">
            Red Button
          </button>
          <button className="bg-purple-500 text-white p-4 rounded hover:bg-purple-600 focus:ring-2 focus:ring-purple-500 transition-colors">
            Purple Button
          </button>
        </div>
      </div>

      {/* Інструкції */}
      <div className="mt-8 bg-yellow-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">📋 Інструкції для тестування синхронізації:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Відкрийте цю сторінку в двох вкладках</li>
          <li>Натисніть "Перевірити синхронізацію" в обох вкладках</li>
          <li>Виконайте логін в одній вкладці</li>
          <li>Перевірте чи синхронізувався стан в іншій вкладці</li>
          <li>Виконайте логаут в одній вкладці</li>
          <li>Перевірте чи синхронізувався стан в іншій вкладці</li>
        </ol>
      </div>
    </div>
  );
} 