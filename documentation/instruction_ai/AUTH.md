# Auth Instructions

> **🚨 КРИТИЧНІ ПРАВИЛА**: Спочатку прочитайте [CORE_RULES.md](./CORE_RULES.md)!
> **📋 НАВІГАЦІЯ**: Перегляньте [README.md](./README.md) для швидкого доступу!

## 🎯 Основні принципи

### 1. **Завжди використовуйте useAuthGuard для захищених сторінок**
```typescript
// ✅ Правильно
export default function ProtectedPage() {
  const { isReady, isLoading } = useAuthGuard();
  
  if (isLoading || !isReady) {
    return <LoadingSpinner />;
  }
  
  return <MainContent />;
}

// ❌ Неправильно
export default function ProtectedPage() {
  const { state } = useAuthContext();
  
  useEffect(() => {
    if (!state.token) {
      router.push('/login');
    }
  }, []);
}
```

### 2. **Перевіряйте готовність AuthContext**
```typescript
// ✅ Правильно
const { state } = useAuthContext();
if (state.isLoading) {
  return <LoadingSpinner />;
}

// ❌ Неправильно
const { state } = useAuthContext();
// Без перевірки готовності
```

### 3. **Використовуйте middleware для захисту роутів**
```typescript
// ✅ Правильно - middleware автоматично захищає роути
// frontend/middleware.ts вже налаштований

// ❌ Неправильно - захист тільки в компонентах
```

## 📋 Чек-лист для нових сторінок

### При створенні захищеної сторінки:
- [ ] Використовуйте `useAuthGuard()` хук
- [ ] Показуйте loading поки `isLoading || !isReady`
- [ ] Обробляйте помилки авторизації
- [ ] Додайте роут в `middleware.ts` якщо потрібно

### При створенні компонента з авторизацією:
- [ ] Перевіряйте `state.isLoading` перед рендерингом
- [ ] Показуйте fallback при завантаженні
- [ ] Використовуйте `useAuthState()` хук для компонентів

### При створенні API запитів:
- [ ] Перевіряйте наявність токена
- [ ] Обробляйте 401 помилки
- [ ] Використовуйте `apiClient.setAuthToken()`

## 🔧 Шаблони коду

### Шаблон захищеної сторінки:
```typescript
'use client';

import { useAuthGuard } from '@/shared/hooks/useAuthGuard';

export default function ProtectedPage() {
  const { isReady, isLoading } = useAuthGuard();

  if (isLoading || !isReady) {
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
      {/* Основний контент */}
    </div>
  );
}
```

### Шаблон компонента з авторизацією:
```typescript
'use client';

import { useAuthContext } from '@/features/auth/context/AuthContext';

export default function AuthComponent() {
  const { state } = useAuthContext();
  
  if (state.isLoading) {
    return <LoadingSpinner />;
  }
  
  if (!state.isAuthenticated) {
    return <LoginPrompt />;
  }
  
  return <AuthenticatedContent />;
}
```

### Шаблон API запиту з авторизацією:
```typescript
const loadData = async () => {
  try {
    setLoading(true);
    const response = await api.users.getProfile();
    
    if (response.success) {
      setData(response.data);
    } else {
      setError('Помилка завантаження');
    }
  } catch (error: any) {
    if (error.status === 401) {
      // Автоматично перенаправить на логін через useAuthGuard
      return;
    }
    setError('Помилка мережі');
  } finally {
    setLoading(false);
  }
};
```

## 🚨 Типові помилки та їх вирішення

### Помилка 1: "Перенаправлення на /login після оновлення"
**Причина:** Не використовується useAuthGuard
**Рішення:** Замінити useAuthContext на useAuthGuard

### Помилка 2: "Компонент рендериться до готовності AuthContext"
**Причина:** Відсутня перевірка state.isLoading
**Рішення:** Додати перевірку готовності

### Помилка 3: "Токен не зберігається в cookies"
**Причина:** Не викликається document.cookie
**Рішення:** Перевірити AuthContext на збереження в cookies

### Помилка 4: "Middleware не працює"
**Причина:** Токен не в cookies або неправильний роут
**Рішення:** Перевірити middleware.ts та cookies

## 🔍 Діагностика проблем

### Перевірка стану авторизації:
```javascript
// В консолі браузера
console.log('Auth state:', {
  isAuthenticated: authState.isAuthenticated,
  isLoading: authState.isLoading,
  hasToken: !!authState.token,
  tokenLength: authState.token?.length
});
```

### Перевірка localStorage:
```javascript
// В консолі браузера
console.log('localStorage:', {
  authToken: localStorage.getItem('authToken'),
  refreshToken: localStorage.getItem('refreshToken'),
  user: localStorage.getItem('user')
});
```

### Перевірка cookies:
```javascript
// В консолі браузера
console.log('Cookies:', document.cookie);
```

### Перевірка middleware:
```javascript
// В консолі браузера
fetch('/api/users/profile', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
    'Content-Type': 'application/json'
  }
}).then(r => r.json()).then(console.log);
```

## 📊 Контроль якості

### Автоматичні перевірки:
- [ ] Всі захищені сторінки використовують useAuthGuard
- [ ] Всі компоненти перевіряють готовність AuthContext
- [ ] Middleware захищає всі необхідні роути
- [ ] Токен зберігається в localStorage та cookies

### Тестування:
- [ ] Оновлення сторінки не призводить до перенаправлення
- [ ] Компоненти не рендеряться до готовності
- [ ] API запити працюють з токеном
- [ ] Logout очищає всі дані

## 🛠️ Інструменти для розробки

### Команди діагностики та тестові користувачі:
**Дивіться [README.md](./README.md)** - розділи "Команди діагностики" та "Тестові користувачі"

### Тестові сторінки:
- `/test-auth` - детальне тестування авторизації
- `/test-auth-simple` - просте тестування
- `/test-api` - тестування API

## 📝 Чек-лист для code review

### Для захищених сторінок:
- [ ] Використовується useAuthGuard
- [ ] Показується loading при завантаженні
- [ ] Обробляються помилки авторизації
- [ ] Роут доданий в middleware

### Для компонентів:
- [ ] Перевіряється готовність AuthContext
- [ ] Показується fallback при завантаженні
- [ ] Не рендериться до готовності

### Для API запитів:
- [ ] Перевіряється наявність токена
- [ ] Обробляються 401 помилки
- [ ] Використовується правильний API клієнт

## 🎯 Критерії успішного завершення

### Сторінка готова якщо:
- [ ] Використовує useAuthGuard
- [ ] Показує loading поки AuthContext не готовий
- [ ] Правильно обробляє помилки авторизації
- [ ] Перенаправляє на /login при необхідності
- [ ] Тестується з оновленням сторінки

### Компонент готовий якщо:
- [ ] Перевіряє готовність AuthContext
- [ ] Не рендериться до готовності
- [ ] Показує fallback при завантаженні
- [ ] Правильно обробляє стан авторизації

### API готовий якщо:
- [ ] Перевіряє наявність токена
- [ ] Обробляє 401 помилки
- [ ] Використовує правильні headers
- [ ] Тестується з реальними даними

## 📊 Поточна статистика проекту

### Виправлені сторінки (4/5):
- ✅ `/login` - використовує useAuthGuard
- ✅ `/profile` - використовує useAuthGuard
- ✅ `/profile/settings` - використовує useAuthGuard
- ✅ `/profile/favorites` - використовує useAuthGuard

### Потребують виправлення:
- ❌ `/favorites` - використовує useAuthContext (критично)
- ❌ `Header.tsx` - не перевіряє готовність AuthContext
- ❌ `FavoriteButton.tsx` - не перевіряє готовність AuthContext
- ❌ Тестові сторінки - використовують useAuthContext напряму

### Прогрес:
- **Захищені сторінки:** 80% виправлено (4/5)
- **Компоненти:** 0% виправлено (0/2)
- **Загальний прогрес:** 67% виправлено (4/6)

## 🚀 Швидкі виправлення

### Проблема 1: Сторінка використовує useAuthContext замість useAuthGuard
**Симптом:** Перенаправлення на /login після оновлення

**Швидке виправлення:**
```typescript
// ❌ Було
const { state } = useAuthContext();

// ✅ Стало
const { isReady, isLoading } = useAuthGuard();

if (isLoading || !isReady) {
  return <LoadingSpinner />;
}
```

### Проблема 2: Компонент не перевіряє готовність AuthContext
**Симптом:** Компонент рендериться до готовності

**Швидке виправлення:**
```typescript
// ❌ Було
const { state } = useAuthContext();

// ✅ Стало
const { state } = useAuthContext();

if (state.isLoading) {
  return <LoadingSpinner />;
}
```

### Проблема 3: Токен не зберігається в cookies
**Симптом:** Middleware не працює

**Швидке виправлення:**
```typescript
// В AuthContext.tsx перевірити:
if (state.token) {
  localStorage.setItem('authToken', state.token);
  // ✅ Додати це:
  document.cookie = `authToken=${state.token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict`;
}
```

## 🔧 Команди для автоматичного виправлення

### Команди автоматичного виправлення:
```bash
# Знайти файли з useAuthContext без перевірки isLoading
grep -r "useAuthContext" frontend/src/ --include="*.tsx" | grep -v "isLoading"

# Знайти файли без useAuthGuard
grep -r "useAuthContext" frontend/src/app/ --include="*.tsx"

# Перевірити middleware
ls frontend/middleware.ts && grep -A 20 "protectedRoutes" frontend/middleware.ts
```

## 🎯 Критерії готовності

### Сторінка готова якщо:
- [ ] Використовує useAuthGuard
- [ ] Показує loading поки AuthContext не готовий
- [ ] Не перенаправляє після оновлення
- [ ] Правильно обробляє помилки

### Компонент готовий якщо:
- [ ] Перевіряє готовність AuthContext
- [ ] Не рендериться до готовності
- [ ] Показує fallback при завантаженні

### Система готова якщо:
- [ ] Middleware працює правильно
- [ ] Токен зберігається в cookies
- [ ] Всі захищені роути працюють
- [ ] Тестування проходить успішно

---

**🔐 Система авторизації Rieltor Says - безпечна та надійна!**

**📅 Останнє оновлення**: 2025-01-16  
**📋 Статус**: Базова функціональність готова  
**🎯 Мета**: 100% безпечних сторінок та компонентів
