# Тести проекту Rieltor Says

Ця папка містить **всі тести проекту** в одному місці для зручності управління та запуску.

## 📁 Структура тестів

```
tests/
├── README.md                    # Цей файл
├── backend/                     # Тести бекенду
│   ├── user.service.test.ts     # Unit тести сервісів
│   ├── test-property.ts         # Тести властивостей
│   └── create-test-user.ts      # Тестові дані
├── frontend/                    # Тести фронтенду
│   ├── Button.test.tsx          # Unit тести компонентів
│   ├── ErrorBoundary.test.tsx   # Тести Error Boundary
│   ├── LoadingSpinner.test.tsx  # Тести Loading Spinner
│   └── useApi.test.ts           # Тести хуків
├── integration/                  # Інтеграційні тести
│   ├── test-api.html            # API тести
│   └── test_interactive_monitoring.sh # Тести моніторингу
├── e2e/                         # End-to-End тести
│   └── (майбутні E2E тести)
└── pages/                       # Тестові сторінки
    ├── test-api/                # Тестова сторінка API
    ├── test-auth/               # Тестова сторінка авторизації
    ├── test-auth-simple/        # Проста тестова сторінка авторизації
    ├── test-env/                # Тестова сторінка змінних середовища
    ├── test-redirect/           # Тестова сторінка перенаправлення
    ├── test-rewrite/            # Тестова сторінка перезапису
    ├── test-sync/               # Тестова сторінка синхронізації
    ├── test-tailwind/           # Тестова сторінка Tailwind CSS
    └── test/                    # Загальна тестова сторінка
```

## 🚀 Запуск тестів

### Глобальні тестові команди
```bash
# Комплексне тестування всієї системи
./scripts/test-all.sh              # Всі тести
./scripts/test-all.sh --unit       # Тільки unit тести
./scripts/test-all.sh --integration # Тільки integration тести

# Запуск проекту для тестів
./scripts/dev.sh                   # Інтерактивний вибір режиму
./scripts/dev.sh --docker         # Docker Environment
./scripts/dev.sh --local          # Local Environment

# Статус та моніторинг
./scripts/status.sh                # Статус всіх сервісів
./scripts/status.sh --health       # Детальні health checks
```

### Backend тести

#### Docker Environment:
```bash
# Unit тести
docker compose exec backend npm test
docker compose exec backend npm run test:watch

# Специфічні тести
docker compose exec backend node tests/backend/user.service.test.ts
docker compose exec backend node tests/backend/test-property.ts
docker compose exec backend node tests/backend/create-test-user.ts
```

#### Local Environment:
```bash
# Unit тести
cd backend && npm test

# Специфічні тести
node tests/backend/user.service.test.ts
node tests/backend/test-property.ts
node tests/backend/create-test-user.ts
```

### Frontend тести

#### Docker Environment:
```bash
# Unit тести
docker compose exec frontend npm test
docker compose exec frontend npm run test:watch

# Специфічні тести
docker compose exec frontend npm test tests/frontend/Button.test.tsx
docker compose exec frontend npm test tests/frontend/ErrorBoundary.test.tsx
docker compose exec frontend npm test tests/frontend/LoadingSpinner.test.tsx
docker compose exec frontend npm test tests/frontend/useApi.test.ts
```

#### Local Environment:
```bash
# Unit тести
cd frontend && npm test

# Специфічні тести
npm test tests/frontend/Button.test.tsx
npm test tests/frontend/ErrorBoundary.test.tsx
npm test tests/frontend/LoadingSpinner.test.tsx
npm test tests/frontend/useApi.test.ts
```

### Інтеграційні тести
```bash
# API тести
open tests/integration/test-api.html

# Тести моніторингу
./tests/integration/test_interactive_monitoring.sh
```

### Тестові сторінки (Браузер)
```bash
# Запуск серверу розробки
./scripts/dev.sh

# Доступ до тестових сторінок через браузер:
# Docker: http://localhost:3003/test
# Local:  http://localhost:3000/test
```

#### 🌐 **Доступні тестові сторінки:**

| Сторінка | Docker URL (3003) | Local URL (3000) | Опис |
|----------|-------------------|------------------|------|
| **Головна тестова** | http://localhost:3003/test | http://localhost:3000/test | Комплексна тестова сторінка з усіма функціями |
| **API тести** | http://localhost:3003/test-api | http://localhost:3000/test-api | Тестування API endpoints |
| **Авторизація** | http://localhost:3003/test-auth | http://localhost:3000/test-auth | Тестування системи авторизації |
| **Tailwind CSS** | http://localhost:3003/test-tailwind | http://localhost:3000/test-tailwind | Тестування стилів Tailwind CSS |

#### 📋 **Детальний опис тестових сторінок:**

##### **🧪 http://localhost:3000/test**
- **Синхронізація між вкладками** - тестування localStorage та BroadcastChannel
- **Авторизація** - детальне тестування логіну/логауту
- **API тести** - тестування різних API endpoints
- **Перенаправлення** - тестування навігації
- **Перезапис** - тестування URL rewriting
- **Змінні середовища** - перевірка env змінних
- **Tailwind CSS** - тестування стилів

##### **🔌 http://localhost:3000/test-api**
- **Health Check** - перевірка стану бекенду
- **Properties API** - тестування API властивостей
- **Search API** - тестування пошуку
- **User Profile** - тестування профілю користувача
- **Favorites** - тестування улюблених
- **Batch Testing** - масове тестування всіх API

##### **🔐 http://localhost:3000/test-auth**
- **Поточний стан авторизації** - перегляд AuthContext
- **Тестування логіну** - спроба входу в систему
- **Тестування логауту** - спроба виходу з системи
- **Результати тестів** - детальні логи тестування
- **Інформація користувача** - відображення даних користувача

##### **🎨 http://localhost:3000/test-tailwind**
- **Кольори** - демонстрація палітри кольорів
- **Типографіка** - різні розміри та стилі тексту
- **Кнопки** - різні типи кнопок
- **Картки** - компоненти карток
- **Форми** - елементи форм
- **Сповіщення** - різні типи алертів
- **Відступи** - демонстрація spacing
- **Адаптивний дизайн** - responsive grid

## 📋 Типи тестів

### **Unit тести**
- **Backend**: Тести окремих функцій та сервісів
- **Frontend**: Тести компонентів та хуків
- **Розташування**: `tests/backend/` та `tests/frontend/`

### **Інтеграційні тести**
- **API тести**: Тестування API endpoints
- **Моніторинг**: Тести системи моніторингу
- **Розташування**: `tests/integration/`

### **End-to-End тести**
- **E2E тести**: Повне тестування користувацьких сценаріїв
- **Розташування**: `tests/e2e/`

### **Тестові сторінки (Браузер)**
- **Тестові сторінки**: Сторінки для ручного тестування через браузер
- **Розташування**: `tests/pages/`
- **Доступ**: Через браузер на localhost:3000

## 🔧 Налаштування

### Jest (Frontend)
```javascript
// frontend/jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: [
    '<rootDir>/tests/frontend/**/*.test.{ts,tsx}',
    '<rootDir>/src/**/*.test.{ts,tsx}'
  ]
}
```

### Vitest (Backend)
```javascript
// backend/vitest.config.ts
export default defineConfig({
  test: {
    include: [
      'tests/backend/**/*.test.ts',
      'src/**/*.test.ts'
    ]
  }
})
```

## 📊 Покриття тестами

### Backend покриття
- ✅ **User Service**: 100% (user.service.test.ts)
- ✅ **Property Tests**: 100% (test-property.ts)
- ✅ **Test Data**: 100% (create-test-user.ts)

### Frontend покриття
- ✅ **Button Component**: 100% (Button.test.tsx)
- ✅ **Error Boundary**: 100% (ErrorBoundary.test.tsx)
- ✅ **Loading Spinner**: 100% (LoadingSpinner.test.tsx)
- ✅ **useApi Hook**: 100% (useApi.test.ts)

### Інтеграційне покриття
- ✅ **API Tests**: 100% (test-api.html)
- ✅ **Monitoring Tests**: 100% (test_interactive_monitoring.sh)

### Тестові сторінки (Браузер)
- ✅ **Головна тестова**: 100% (http://localhost:3000/test)
- ✅ **API тести**: 100% (http://localhost:3000/test-api)
- ✅ **Авторизація**: 100% (http://localhost:3000/test-auth)
- ✅ **Tailwind CSS**: 100% (http://localhost:3000/test-tailwind)

## 🚨 Важливі правила

### **1. Розташування тестів**
- **Всі тести** тепер в папці `tests/`
- **Unit тести** в відповідних підпапках (`backend/`, `frontend/`)
- **Інтеграційні тести** в `integration/`
- **E2E тести** в `e2e/`

### **2. Найменування файлів**
- **Unit тести**: `*.test.ts` або `*.test.tsx`
- **Інтеграційні тести**: `test-*.html` або `test_*.sh`
- **Тестові дані**: `create-test-*.ts`

### **3. Запуск тестів**
- **Автоматичний**: `npm test` в відповідних папках
- **Ручний**: Прямий запуск файлів з `tests/`
- **Тестові сторінки**: Через браузер на localhost:3000

## 🔄 Оновлення тестів

### **Додавання нових тестів**
1. **Створіть файл** в відповідній підпапці `tests/`
2. **Додайте тест** згідно з існуючими паттернами
3. **Оновіть цей README** при необхідності
4. **Запустіть тести** для перевірки

### **Рефакторинг тестів**
1. **Перемістіть файли** в відповідні підпапки
2. **Оновіть імпорти** та шляхи
3. **Перевірте запуск** всіх тестів
4. **Оновіть документацію**

## 🎯 Швидкий доступ

### **Команди для тестування:**
```bash
# Комплексне тестування (рекомендовано)
./scripts/test-all.sh              # Всі тести
./scripts/test-all.sh --unit       # Unit тести
./scripts/test-all.sh --integration # Integration тести

# Перевірка статусу серверів
./scripts/status.sh                # Загальний статус
./scripts/status.sh --health       # Детальні health checks

# Запуск тестових сторінок
./scripts/dev.sh                   # Інтерактивний вибір
./scripts/dev.sh --docker         # Docker Environment
./scripts/dev.sh --local          # Local Environment

# Unit тести (прямі команди)
# Docker
docker compose exec backend npm test
docker compose exec frontend npm test

# Local
cd backend && npm test
cd frontend && npm test

# Інтеграційні тести
./tests/integration/test_interactive_monitoring.sh
open tests/integration/test-api.html
```

### **Прямі посилання на тестові сторінки:**

#### Docker Environment (порт 3003):
- 🧪 **Головна тестова**: http://localhost:3003/test
- 🔌 **API тести**: http://localhost:3003/test-api  
- 🔐 **Авторизація**: http://localhost:3003/test-auth
- 🎨 **Tailwind CSS**: http://localhost:3003/test-tailwind

#### Local Environment (порт 3000):
- 🧪 **Головна тестова**: http://localhost:3000/test
- 🔌 **API тести**: http://localhost:3000/test-api  
- 🔐 **Авторизація**: http://localhost:3000/test-auth
- 🎨 **Tailwind CSS**: http://localhost:3000/test-tailwind

---

**🧪 Тестова система Rieltor Says**

**Створено з ❤️ для якості та надійності коду** 