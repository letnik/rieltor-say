# 🚀 Rieltor Says - Команди та інструкції розробки

## 🎯 Швидкий старт

### **Одна команда для запуску всього:**
```bash
./scripts/dev.sh
```

### **Зупинка всіх сервісів:**
```bash
./scripts/stop.sh
```

### **Перезапуск:**
```bash
./scripts/restart.sh
```

### **Перевірка статусу:**
```bash
./scripts/status.sh
```

---

## 🚀 Основні скрипти управління

```bash
./scripts/status.sh    # Статус системи
./scripts/stop.sh      # Зупинити все
./scripts/restart.sh   # Перезапустити
./scripts/logs.sh      # Переглянути логи
./scripts/manage.sh    # Універсальний менеджер (status/start/stop/restart/logs)
```

## 🗄️ Робота з базою даних

```bash
cd backend && npm run check:schema    # Перевірка відповідності коду схемі БД
cd backend && npx prisma validate     # Валідація схеми Prisma
cd backend && npx prisma studio       # Відкрити Prisma Studio (http://localhost:5555)
cd backend && npx prisma generate     # Генерація Prisma Client
cd backend && npm run db:seed         # Заповнити БД тестовими даними
```

## 🔍 Перевірка якості коду

```bash
cd backend && npm run lint            # Перевірка коду ESLint (backend)
cd backend && npm run lint:fix        # Автоматичне виправлення ESLint
cd frontend && npm run lint           # Перевірка коду ESLint (frontend)
cd frontend && npm run lint:fix       # Автоматичне виправлення ESLint
cd frontend && npm run format         # Форматування коду Prettier
```

## 🧪 Тестування

```bash
cd backend && npm run test            # Запуск тестів (backend)
cd frontend && npm run test           # Запуск тестів (frontend)
cd frontend && npm run test:watch     # Тести в режимі watch
cd frontend && npm run test:coverage  # Тести з покриттям
```

## 💻 Розробка

```bash
npm run dev                           # Запуск backend + frontend
npm run dev:backend                   # Тільки backend
npm run dev:frontend                  # Тільки frontend
npm run build                         # Збірка проекту
npm run start                         # Запуск продакшн версії
```

## 🧹 Очищення та перезапуск

```bash
npm run clean                         # Очистити node_modules
npm run restart                       # Перезапустити всі сервіси
npm run health                        # Перевірити здоров'я сервісів
```

## 📊 Перевірка здоров'я системи

```bash
# Перевірка статусу всіх сервісів
./scripts/status.sh

# Перевірка доступності API
curl http://localhost:8000/health

# Перевірка frontend
curl http://localhost:3000

# Перевірка Prisma Studio
curl http://localhost:5555
```

## 🔧 Діагностика проблем

```bash
# Переглянути логи backend
./scripts/logs.sh backend

# Переглянути логи frontend  
./scripts/logs.sh frontend

# Переглянути всі логи
./scripts/logs.sh

# Перезапустити сервіси при проблемах
./scripts/restart.sh
```

## 🐳 Docker команди (якщо використовується)

```bash
# Запуск через Docker
docker-compose up -d

# Зупинка Docker сервісів
docker-compose down

# Перегляд логів Docker
docker-compose logs -f

# Перебудова образів
docker-compose build --no-cache
```

## 📋 Швидкі команди для розробки

```bash
# Запуск тільки backend для API розробки
npm run dev:backend

# Запуск тільки frontend для UI розробки  
npm run dev:frontend

# Перевірка схеми БД перед змінами
cd backend && npm run check:schema

# Форматування коду
cd frontend && npm run format

# Тести в режимі watch
cd frontend && npm run test:watch
```

---

## 🏗️ Структура проекту

```
rieltor-says/
├── backend/                 # Fastify + Prisma + TypeScript
│   ├── src/
│   │   ├── routes/          # API маршрути
│   │   ├── middleware/      # Кастомне middleware
│   │   ├── services/        # Бізнес-логіка
│   │   ├── utils/           # Утилітарні функції
│   │   ├── types/           # TypeScript типи
│   │   └── lib/             # Prisma client
│   ├── prisma/
│   │   ├── schema.prisma    # Схема БД
│   │   ├── migrations/      # Міграції
│   │   └── dev.db           # SQLite (тільки локально)
│   └── logs/                # Логи backend
├── frontend/                # Next.js 15 + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/             # App Router сторінки
│   │   ├── entities/        # UI компоненти бізнес-сутностей
│   │   ├── features/        # Функціональні модулі (auth, search, favorites)
│   │   ├── shared/          # Спільні утиліти, типи, константи, хуки
│   │   └── widgets/         # Компоненти макету (Header, Sidebar)
│   └── middleware.ts        # Auth middleware (захищені роути)
├── documentation/           # Документація проекту
│   ├── instruction_ai/      # Інструкції для AI асистента
│   ├── architecture/        # Архітектурна документація
│   └── tasks/               # Завдання та плани спринтів
├── scripts/                 # Скрипти управління
│   ├── dev.sh               # Запуск розробки (авто Docker/Local)
│   ├── manage.sh            # Універсальний менеджер
│   ├── stop.sh              # Зупинка сервісів
│   ├── status.sh            # Статус сервісів
│   ├── logs.sh              # Перегляд логів
│   └── restart.sh           # Перезапуск
├── tests/                   # Всі тести проекту
│   ├── backend/             # Тести бекенду
│   ├── frontend/            # Тести фронтенду
│   ├── integration/         # Інтеграційні тести
│   └── e2e/                 # End-to-End тести
├── GETTING_STARTED.md       # Початок роботи (після git clone)
├── COMMANDS.md              # Цей файл — команди розробки
├── CHANGELOG.md             # Історія змін
└── docker-compose.yml       # Docker оркестрація
```

---

## 🎯 Що робить `dev.sh`

1. **🔍 Перевіряє стан системи:**
   - Порти 3000 і 8000
   - Наявність директорій
   - Встановлені залежності

2. **🧹 Очищає конфлікти:**
   - Зупиняє процеси на зайнятих портах
   - Встановлює залежності якщо потрібно

3. **🗄️ Налаштовує базу даних:**
   - Створює SQLite БД якщо не існує
   - Запускає Prisma migrations
   - Заповнює тестовими даними

4. **🚀 Запускає сервіси:**
   - Backend на порту 8000
   - Frontend на порту 3000
   - Моніторить стан процесів

5. **🌐 Відкриває браузер:**
   - Автоматично відкриває http://localhost:3000

---

## 📡 API Endpoints

### 🔐 Authentication
- `POST /auth/login` - Вхід користувача
- `POST /auth/register` - Реєстрація користувача
- `POST /auth/logout` - Вихід користувача
- `GET /auth/me` - Поточний користувач
- `POST /auth/refresh` - Оновлення JWT токену

### 🏠 Properties (Об'єкти нерухомості)
- `GET /api/properties` - Список об'єктів з пагінацією та фільтрами
- `GET /api/properties/:id` - Деталі конкретного об'єкта
- `POST /api/properties` - Створити новий об'єкт (захищено)
- `PUT /api/properties/:id` - Оновити об'єкт (захищено)
- `DELETE /api/properties/:id` - Видалити об'єкт (захищено)
- `GET /api/properties/categories` - Категорії та типи нерухомості
- `POST /api/properties/:id/photos` - Завантажити фото (захищено)

### 📢 Announcements (Оголошення)
- `GET /api/announcements` - Список оголошень
- `GET /api/announcements/:id` - Деталі оголошення
- `POST /api/announcements` - Створити оголошення (захищено)
- `PUT /api/announcements/:id` - Оновити оголошення (захищено)
- `DELETE /api/announcements/:id` - Видалити оголошення (захищено)

### ❤️ Favorites (Улюблені)
- `GET /api/users/favorites` - Улюблені об'єкти користувача (захищено)
- `POST /api/users/favorites` - Додати в улюблені (захищено)
- `DELETE /api/users/favorites/:id` - Видалити з улюблених (захищено)
- `GET /api/users/favorites/:id/check` - Перевірити статус (захищено)

### 👤 Users (Користувачі)
- `GET /api/users/profile` - Профіль поточного користувача (захищено)
- `PUT /api/users/profile` - Оновити профіль (захищено)
- `POST /api/users/avatar` - Завантажити аватар (захищено)
- `GET /api/users/realtors` - Список ріелторів
- `GET /api/users/realtors/:id` - Профіль ріелтора

### 🔍 Search (Пошук)
- `GET /api/search` - Пошук з фільтрами (ціна, тип, район, площа)

---

## 🎮 Тестові дані

**Ріелтор:**
- Email: `realtor@test.com`
- Password: `password123`

**Клієнт:**
- Email: `client@test.com`  
- Password: `password123`

**Оголошення:**
- 2 тестових оголошення з повною інформацією
- Прив'язані до ріелтора
- З медіа файлами та локаціями

---

## 🧪 Тестові сторінки

### **Доступні тестові сторінки:**

| Сторінка | URL | Опис |
|----------|-----|------|
| **Головна тестова** | http://localhost:3000/test | Комплексна тестова сторінка з усіма функціями |
| **API тести** | http://localhost:3000/test-api | Тестування API endpoints |
| **Авторизація** | http://localhost:3000/test-auth | Тестування системи авторизації |
| **Tailwind CSS** | http://localhost:3000/test-tailwind | Тестування стилів Tailwind CSS |

### **Рекомендація:**
- **Використовуйте окремі тестові сторінки** для спеціалізованого тестування
- **Головна тестова сторінка** містить занадто багато функцій в одному місці
- **Окремі сторінки** надають кращий UX для конкретних задач

---

## 🐛 Налагодження

### Проблеми з портами:
```bash
lsof -ti :3000 | xargs kill -9  # Вбити процеси на порту 3000
lsof -ti :8000 | xargs kill -9  # Вбити процеси на порту 8000
```

### Проблеми з базою даних:
```bash
cd backend
rm prisma/dev.db          # Видалити БД
npm run db:reset          # Пересоздать і заповнити
```

### Проблеми з залежностями:
```bash
rm -rf backend/node_modules frontend/node_modules node_modules
npm run install:all       # Перевстановити все
```

---

**💡 Поради:**
- Використовуйте `./scripts/status.sh` для швидкої перевірки стану всіх сервісів
- Завжди запускайте `npm run check:schema` перед внесенням змін в backend
- При проблемах спочатку перевірте логи через `./scripts/logs.sh`
- **Нові в проекті?** — читайте [GETTING_STARTED.md](./GETTING_STARTED.md)
- **Використовуйте окремі тестові сторінки** замість головної для кращого UX