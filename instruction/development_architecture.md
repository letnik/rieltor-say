<!-- Файл: Архітектура розробки - Повний опис структури проекту, технологій та процесів розробки -->
# Архітектура розробки та робочий процес

## Огляд проекту

### Технологічний стек
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Fastify + TypeScript + Prisma ORM
- **Database**: SQLite (Розробка) / PostgreSQL (Продакшн)
- **Кешування**: Redis
- **Контейнеризація**: Docker + Docker Compose

### Структура проекту
```
rieltor-says/
├── frontend/           # Next.js додаток
├── backend/           # Fastify API сервер
├── instruction/       # Інструкції та плани проекту
├── scripts/           # Скрипти розробки
├── logs/              # Логи додатку
└── docker-compose.yml # Оркестрація контейнерів
```

## Робочий процес розробки

### 1. Налаштування середовища
```bash
# Встановити залежності
npm install

# Запустити сервери розробки
npm run dev:backend  # Backend на порту 8000
npm run dev:frontend # Frontend на порту 3003
npm run dev:db       # Prisma Studio на порту 5555
```

### 2. Управління базою даних
```bash
# Генерувати клієнт Prisma
npm run db:generate

# Запустити міграції
npm run db:migrate

# Заповнити базу даних
npm run db:seed

# Відкрити Prisma Studio
npm run db:studio
```

### 3. Якість коду
```bash
# Лінтування
npm run lint
npm run lint:fix

# Тестування
npm run test

# Перевірка типів
npm run type-check
```

## Патерни архітектури

### Архітектура Frontend (Feature-Sliced Design)

#### 1. App Layer (`/app/`)
- Сторінки Next.js App Router
- Компоненти макету
- Глобальні стилі та конфігурації

#### 2. Widgets Layer (`/widgets/`)
- Компоненти макету (Header, Sidebar, Footer)
- Компоненти рівня сторінки
- Складні UI композиції

#### 3. Features Layer (`/features/`)
- Компоненти специфічні для функцій
- Реалізація бізнес-логіки
- Управління станом для кожної функції

#### 4. Entities Layer (`/entities/`)
- Бізнес-сутності (User, Listing, Property)
- Компоненти специфічні для сутностей
- Моделі даних та типи

#### 5. Shared Layer (`/shared/`)
- Перевикористовувані UI компоненти
- Утиліти та допоміжні функції
- Константи та конфігурації
- API клієнти та хуки

### Архітектура Backend (Layered Architecture)

#### 1. Routes Layer (`/routes/`)
- Визначення API endpoints
- Обробка запитів/відповідей
- Middleware рівня маршрутів

#### 2. Services Layer (`/services/`)
- Реалізація бізнес-логіки
- Обробка даних
- Інтеграція зовнішніх сервісів

#### 3. Middleware Layer (`/middleware/`)
- Аутентифікація
- Валідація запитів
- Обробка помилок
- Логування

#### 4. Database Layer (`/prisma/`)
- Визначення схем
- Міграції
- Заповнення бази даних

## Рекомендації з розробки

### Організація коду

#### Frontend компоненти
```typescript
// Структура компонента
interface ComponentProps {
  // Інтерфейс пропсів
}

export const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Логіка компонента
  return (
    // JSX
  );
};
```

#### Backend маршрути
```typescript
// Структура маршруту
interface RouteHandler {
  // Типи запитів/відповідей
}

export const routeHandler: RouteHandler = async (request, reply) => {
  // Логіка маршруту
  return reply.send(data);
};
```

### Конвенції іменування

#### Файли та папки
- **Компоненти**: PascalCase (`PropertyCard.tsx`)
- **Хуки**: camelCase з префіксом `use` (`useApi.ts`)
- **Утиліти**: camelCase (`formatPrice.ts`)
- **Константи**: UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)

#### База даних
- **Таблиці**: snake_case (`user_profiles`)
- **Колонки**: snake_case (`created_at`)
- **Індекси**: `idx_table_column` (`idx_users_email`)

### Управління станом

#### Frontend стан
- **Локальний стан**: React useState/useReducer
- **Глобальний стан**: React Context (AuthContext)
- **Серверний стан**: Кастомні хуки з SWR/React Query
- **Стан форм**: React Hook Form

#### Backend стан
- **Стан сесії**: Redis
- **Стан бази даних**: PostgreSQL/SQLite
- **Стан кешу**: Redis

## Дизайн API

### RESTful Endpoints
```
GET    /api/listings          # Отримати всі оголошення
GET    /api/listings/:id      # Отримати конкретне оголошення
POST   /api/listings          # Створити нове оголошення
PUT    /api/listings/:id      # Оновити оголошення
DELETE /api/listings/:id      # Видалити оголошення

GET    /api/users/profile     # Отримати профіль користувача
PUT    /api/users/profile     # Оновити профіль користувача
POST   /api/auth/login        # Вхід користувача
POST   /api/auth/register     # Реєстрація користувача
```

### Формат відповіді
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

## Стратегія тестування

### Frontend тестування
- **Unit тести**: Jest + React Testing Library
- **Тести компонентів**: Storybook
- **E2E тести**: Playwright
- **Інтеграційні тести**: API тестування

### Backend тестування
- **Unit тести**: Jest
- **Інтеграційні тести**: Supertest
- **Тести бази даних**: Prisma test client
- **API тести**: Postman/Insomnia

## Стратегія розгортання

### Середовище розробки
- **Локальна розробка**: Docker Compose
- **База даних**: SQLite
- **Hot Reload**: Увімкнено
- **Відлагодження**: Інтеграція з VS Code

### Продакшн середовище
- **Контейнеризація**: Docker
- **База даних**: PostgreSQL
- **Кешування**: Redis
- **Моніторинг**: Логи додатку
- **Резервне копіювання**: Автоматичне резервне копіювання бази даних

## Оптимізація продуктивності

### Frontend
- **Розділення коду**: Динамічні імпорти
- **Оптимізація зображень**: Next.js Image компонент
- **Аналіз бандлу**: Webpack bundle analyzer
- **Кешування**: Service workers

### Backend
- **Індексування бази даних**: Оптимізовані запити
- **Кешування**: Redis для сесій та даних
- **Стиснення**: Gzip стиснення
- **Обмеження швидкості**: Захист API

## Заходи безпеки

### Аутентифікація
- **JWT токени**: Access та refresh токени
- **Хешування паролів**: bcrypt з сіллю
- **Управління сесіями**: Redis зберігання

### Авторизація
- **Рольовий доступ**: Ролі користувачів (CLIENT, REALTOR, ADMIN)
- **Захист маршрутів**: Middleware guards
- **Безпека API**: Обмеження швидкості, CORS

### Захист даних
- **Валідація введення**: Zod схеми
- **SQL ін'єкції**: Захист Prisma ORM
- **XSS захист**: Content Security Policy

## Моніторинг та логування

### Логи додатку
- **Структуровані логи**: JSON формат
- **Рівні логів**: ERROR, WARN, INFO, DEBUG
- **Ротація логів**: Щоденна ротація
- **Відстеження помилок**: Інтеграція з Sentry

### Моніторинг продуктивності
- **Запити до бази даних**: Відстеження продуктивності запитів
- **Час відповіді API**: Моніторинг часу відповіді
- **Частота помилок**: Відстеження та сповіщення про помилки
- **Аналітика користувачів**: Відстеження поведінки користувачів

## Інструменти розробки

### Конфігурація IDE
- **VS Code розширення**: TypeScript, ESLint, Prettier
- **EditorConfig**: Узгоджений стиль кодування
- **Git Hooks**: Pre-commit лінтування

### Інструменти відлагодження
- **Frontend**: React DevTools, Redux DevTools
- **Backend**: Node.js debugger, Prisma Studio
- **База даних**: GUI інструменти для бази даних

### Документація
- **API документація**: OpenAPI/Swagger
- **Документація компонентів**: Storybook
- **Архітектурна документація**: Markdown в `/instruction/`

---

**Останнє оновлення**: [Поточна дата]
**Версія**: 1.0
**Наступний огляд**: [Щотижня] 