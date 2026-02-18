# 📱 Rieltor Says - Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![Jest](https://img.shields.io/badge/Jest-Testing-orange.svg)](https://jestjs.io/)
[![ESLint](https://img.shields.io/badge/ESLint-Linting-red.svg)](https://eslint.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)

## 📋 Загальний огляд

Frontend проекту **Rieltor Says** - сучасний веб-додаток для платформи нерухомості, побудований на **Next.js 15** з **TypeScript** та **Tailwind CSS**. Підтримує як **Docker**, так і **локальне** середовище розробки.

## ✨ Можливості

- 🏠 **Управління нерухомістю** - Перегляд, пошук та управління оголошеннями
- 🔍 **Розширений пошук** - Фільтри, геолокація, збережені запити
- 👤 **Аутентифікація користувачів** - Безпечний вхід/реєстрація з JWT
- 💬 **Повідомлення в реальному часі** - Внутрішня система комунікації
- 📱 **Адаптивний дизайн** - Mobile-first підхід з PWA готовністю
- 🎨 **Сучасний UI/UX** - Чистий, інтуїтивний інтерфейс
- ⚡ **Оптимізована продуктивність** - Швидке завантаження та плавні взаємодії
- 🌍 **SEO-оптимізація** - Server-side rendering та meta теги
- ♿ **Доступність (A11y)** - WCAG 2.1 сумісність
- 🐳 **Docker Ready** - Контейнеризований для стабільної роботи

## 🚀 Швидкий старт

### Docker Environment (Рекомендовано):
```bash
# З головної папки проекту
./scripts/dev.sh
# Виберіть: 🐳 Docker Environment

# Frontend доступний на http://localhost:3003
```

### Local Environment:
```bash
# З головної папки проекту
./scripts/dev.sh
# Виберіть: 💻 Local Environment

# АБО прямий запуск frontend
cd frontend
npm install
npm run dev

# Frontend доступний на http://localhost:3000
```

### Прямі команди:
```bash
# Автоматичний вибір режиму
./scripts/dev.sh --auto

# Прямий запуск Docker
./scripts/dev.sh --docker

# Прямий запуск Local
./scripts/dev.sh --local
```

## 🏗️ Архітектура

### Технологічний стек:
- **Framework**: Next.js 15 (App Router)
- **Runtime**: Node.js 20+
- **Мова**: TypeScript 5.0
- **Стилізація**: Tailwind CSS v4 з PostCSS
- **Управління станом**: React Context API + useState/useReducer
- **HTTP Client**: Fetch API з error handling
- **Тестування**: Jest + React Testing Library
- **Deployment**: Docker (рекомендовано) + Vercel

### Інструменти розробки:
- **Лінтер**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged  
- **Збірка**: Next.js built-in bundler + Docker multi-stage
- **Менеджер пакетів**: npm
- **Hot Reload**: Next.js Fast Refresh
- **Type Checking**: TypeScript strict mode

### Docker конфігурація:
- **Multi-stage build** для оптимізації
- **Development target** для hot reload
- **Production target** для deployment
- **Health checks** для моніторингу

## 📁 Структура проекту (Feature-Sliced Design)

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Кореневий layout
│   ├── page.tsx         # Головна сторінка
│   └── globals.css      # Глобальні стилі
├── shared/              # Спільні ресурси
│   ├── types/           # TypeScript типи
│   ├── ui/              # Перевикористовувані UI компоненти
│   ├── hooks/           # Кастомні React хуки
│   ├── utils/           # Утилітарні функції
│   └── constants/       # Константи додатку
├── entities/            # Бізнес-сутності
│   ├── Property/        # Компоненти нерухомості
│   ├── User/            # Компоненти користувачів
│   └── Listing/         # Компоненти оголошень
├── features/            # Бізнес-функції
│   ├── auth/            # Аутентифікація
│   ├── search/          # Функціональність пошуку
│   └── favorites/       # Управління улюбленими
├── widgets/             # Складні UI блоки
│   ├── layout/          # Layout компоненти
│   └── navigation/      # Навігаційні компоненти
├── contexts/            # React Context провайдери
└── styles/              # Додаткові стилі
```

## 🧪 Тестування

### Структура тестів
- **Unit/Integration тести**: Розташовані поруч з компонентами (`Component.test.tsx`)
- **Тестові файли**: `frontend/src/Component.test.tsx` або `frontend/src/Component/__tests__/Component.test.tsx`
- **E2E тести**: Playwright для автоматизованого тестування

### Запуск тестів (Docker):
```bash
# Docker Environment
docker compose exec frontend npm test
docker compose exec frontend npm run test:watch
docker compose exec frontend npm run test:coverage

# З головної папки проекту
./scripts/test-all.sh --unit
./scripts/test-all.sh --integration
```

### Запуск тестів (Local):
```bash
# Local Environment
cd frontend
npm test
npm run test:watch
npm run test:coverage

# Конкретний файл
npm test -- Component.test.tsx
```

### Приклади тестів
```tsx
// Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('рендериться правильно', () => {
    render(<Button>Натисни мене</Button>);
    expect(screen.getByText('Натисни мене')).toBeInTheDocument();
  });
});
```

## 📝 Логування та моніторинг

### Структура логів:
- **Frontend логи**: `frontend/logs/` (ui.log, errors.log, тощо)
- **Рівні логів**: ERROR, WARN, INFO, DEBUG
- **Браузер**: Логи в консоль для розробки
- **SSR**: Логи в файли для production
- **Централізовані логи**: через `./scripts/logs.sh`

### Використання:
```tsx
import { logFrontend } from '@/shared/logger';

// Логування UI подій
logFrontend('info', 'ui', 'Компонент змонтовано');

// Логування помилок
logFrontend('error', 'ui', 'Помилка компонента', { error });
```

### Перегляд логів:
```bash
# Централізований перегляд
./scripts/logs.sh frontend
./scripts/logs.sh -f              # Live перегляд

# Docker логи
docker compose logs frontend -f

# Local логи
tail -f frontend/logs/frontend.log
```

## 🎨 Стилізація

### Tailwind CSS
- **Utility-first підхід**
- **Адаптивний дизайн** (mobile-first)
- **Кастомні компоненти** з Tailwind класами
- **Підтримка темної/світлої теми**

### Адаптивні breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## ♿ Доступність (A11y)

- **Семантичні HTML** теги
- **ARIA лейбли** та ролі
- **Підтримка навігації з клавіатури**
- **Управління фокусом**
- **Сумісність зі скрін-рідерами**
- **Відповідність контрасту кольорів**

## 🔧 Розробка

### Головні команди
```bash
# Запуск проекту (рекомендовано)
./scripts/dev.sh                  # Інтерактивний вибір режиму
./scripts/dev.sh --docker        # Прямий Docker запуск
./scripts/dev.sh --local         # Прямий Local запуск

# Моніторинг
./scripts/status.sh              # Статус всіх сервісів
./scripts/status.sh --health     # Детальні health checks
./scripts/logs.sh frontend       # Логи frontend

# Управління
./scripts/restart.sh             # Перезапуск локальних сервісів
./scripts/docker-restart.sh      # Перезапуск Docker сервісів
./scripts/stop.sh                # Зупинка локальних сервісів
./scripts/docker-stop.sh         # Зупинка Docker сервісів
```

### Frontend скрипти (прямі)
```bash
# Docker Environment
docker compose exec frontend npm run dev
docker compose exec frontend npm run build
docker compose exec frontend npm run lint

# Local Environment
cd frontend
npm run dev              # Запуск сервера розробки
npm run build            # Збірка для production
npm run start            # Запуск production сервера
npm run lint             # Запуск ESLint
npm run lint:fix         # Виправлення помилок ESLint
npm run format           # Форматування з Prettier
npm run test             # Запуск тестів
npm run test:watch       # Запуск тестів у режимі watch
npm run test:coverage    # Запуск тестів з покриттям
```

### Якість коду
- **ESLint**: Правила якості коду + Next.js rules
- **Prettier**: Форматування коду
- **TypeScript**: Строга перевірка типів
- **Husky**: Pre-commit хуки
- **Docker Linting**: Контейнер-based перевірки

### Pre-commit хуки
- Автоматичне лінтування та форматування
- Тести на змінені файли
- TypeScript type checking
- Блокування комітів при помилках

## 🧩 Компоненти

### Спільні UI компоненти

#### Button
```tsx
import { Button } from '@/shared/ui';

<Button variant="primary" size="lg" loading={isLoading}>
  Натисни мене
</Button>
```

#### LoadingSpinner
```tsx
import { LoadingSpinner } from '@/shared/ui';

<LoadingSpinner size="md" color="primary" />
```

#### ErrorBoundary
```tsx
import { ErrorBoundary } from '@/shared/ui';

<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

### Використання Context
```tsx
import { useAppContext } from '@/contexts/AppContext';

const { state, setActiveSection, addNotification } = useAppContext();
```

## 📊 Доступ до Frontend

### Development URLs:
| Середовище | URL | Порт | Опис |
|------------|-----|------|------|
| **Docker** | http://localhost:3003 | 3003 | Docker контейнер |
| **Local** | http://localhost:3000 | 3000 | Локальна розробка |

### API Integration:
- **Backend API**: http://localhost:8000
- **Health Check**: http://localhost:8000/health
- **Error Handling**: Централізований error boundary
- **Loading States**: Responsive loading indicators

## 🚀 Deployment

### Docker (Рекомендовано):
```bash
# Production build
docker build -t rieltor-says-frontend --target production .
docker run -p 3000:3000 rieltor-says-frontend

# Development build
docker build -t rieltor-says-frontend --target development .
docker run -p 3003:3003 rieltor-says-frontend

# З docker-compose
./scripts/docker-dev.sh
```

### Vercel:
```bash
npm install -g vercel
vercel
```

### Змінні середовища:
```bash
# Docker Environment
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3003
NEXT_PUBLIC_APP_NAME=Rieltor Says

# Local Environment  
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Rieltor Says

# Production
NEXT_PUBLIC_API_URL=https://api.rieltor-says.com
NEXT_PUBLIC_APP_URL=https://rieltor-says.com
NEXT_PUBLIC_APP_NAME=Rieltor Says
```

### Health Checks:
```bash
# Frontend статус
curl http://localhost:3003  # Docker
curl http://localhost:3000  # Local

# Через скрипти
./scripts/status.sh --health
```

## 🚨 Розв'язання проблем

### Поширені проблеми:

#### 1. **Port already in use**
```bash
# Перевірте зайняті порти
lsof -i :3000
lsof -i :3003

# Зупиніть сервіси
./scripts/stop.sh              # Local
./scripts/docker-stop.sh       # Docker
```

#### 2. **Frontend не запускається**
```bash
# Перевірте статус
./scripts/status.sh --health

# Перезапустіть
./scripts/restart.sh           # Local
./scripts/docker-restart.sh    # Docker
```

#### 3. **PostCSS/Tailwind помилки**
```bash
# Перевірте залежності
cd frontend
npm install @tailwindcss/postcss

# Перебудуйте
npm run build
```

#### 4. **Docker build fails**
```bash
# Очистіть Docker кеш
./scripts/docker-cleanup.sh

# Перебудуйте
./scripts/docker-dev.sh --build
```

## 🔗 Додаткові ресурси

### Документація:
- **[README.md](../README.md)** - загальний проект
- **[README-Docker.md](../README-Docker.md)** - Docker Environment
- **[scripts/README.md](../scripts/README.md)** - команди управління
- **[documentation/architecture/frontend_architecture.md](../documentation/architecture/frontend_architecture.md)** - детальна архітектура

### Інструменти:
- **Frontend URL**: http://localhost:3003 (Docker) / http://localhost:3000 (Local)
- **Backend API**: http://localhost:8000
- **API Health**: http://localhost:8000/health

### Performance та SEO:
- **[documentation/architecture/seo_architecture.md](../documentation/architecture/seo_architecture.md)** - SEO стратегія
- **Core Web Vitals** оптимізація
- **Server-side rendering** для SEO
- **Image optimization** з Next.js

---

## 📋 ШВИДКА ПЕРЕВІРКА

**Frontend готовий якщо:**

- [ ] **Сервер запущений** на порту 3000 або 3003
- [ ] **Сторінка завантажується**: `curl http://localhost:3003` або `curl http://localhost:3000`
- [ ] **Backend підключений** та відповідає
- [ ] **Логи без помилок** через `./scripts/logs.sh frontend`

**Для перевірки:**
```bash
./scripts/status.sh --health
```

---

**📱 Frontend - сучасний, швидкий та готовий до production!**

**📅 Останнє оновлення**: 2025-01-16  
**📋 Статус**: Повністю готовий до використання  
**🎯 Рекомендація**: Використовуйте Docker для стабільної роботи
