<!-- Файл: Інструкції з розробки - Загальні правила та процеси розробки проекту -->
# 🚀 Rieltor Says - Інструкції для розробки

## Швидкий старт

### 🎯 Одна команда для запуску всього:
```bash
./scripts/dev.sh
```

### 🛑 Зупинка всіх сервісів:
```bash
./scripts/stop.sh
```

### 🔄 Перезапуск:
```bash
./scripts/restart.sh
```

### 📊 Перевірка статусу:
```bash
./scripts/status.sh
```

### 📋 Перегляд логів:
```bash
./scripts/logs.sh              # Останні 50 рядків з усіх сервісів
./scripts/logs.sh backend      # Тільки backend логи
./scripts/logs.sh frontend     # Тільки frontend логи
./scripts/logs.sh -f           # Слідкувати за логами в реальному часі
./scripts/logs.sh --clear      # Очистити всі логи
```

---

## 🏗️ Структура проекту

```
rieltor-says/
├── backend/                 # Fastify + Prisma + TypeScript
│   ├── src/
│   │   ├── routes/         # API маршрути
│   │   ├── middleware/     # Кастомне middleware
│   │   ├── services/       # Бізнес-логіка
│   │   ├── utils/          # Утилітарні функції
│   │   ├── types/          # TypeScript типи
│   │   └── prisma/         # Database схема та seeds
│   └── prisma/
│       └── dev.db          # SQLite база даних
├── frontend/               # Next.js 15 + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/           # App Router сторінки
│   │   ├── components/    # Перевикористовувані UI компоненти
│   │   ├── entities/      # Бізнес-сутності (User, Listing, Property)
│   │   ├── features/      # Функціональні модулі (auth, search, favorites)
│   │   ├── shared/        # Спільні утиліти, типи, константи
│   │   ├── widgets/       # Компоненти макету (Header, Sidebar, Footer)
│   │   └── styles/        # Глобальні стилі
├── instruction/            # Документація та інструкції проекту
│   ├── main_instruction.md # Основні інструкції розробки
│   ├── database_architecture.md # Архітектура бази даних
│   ├── development_architecture.md # Архітектура розробки
│   ├── integration_plan.md # План інтеграції Backend ↔ Frontend
│   ├── AI_ASSISTANT_INSTRUCTIONS.md # Інструкції для AI асистента
│   └── ...                # Інші файли документації
├── scripts/               # Скрипти управління
│   ├── dev.sh            # Запуск розробки
│   ├── stop.sh           # Зупинка сервісів
│   ├── status.sh         # Статус сервісів
│   ├── logs.sh           # Перегляд логів
│   └── restart.sh        # Перезапуск
├── logs/                 # Лог файли
│   ├── backend.log
│   ├── frontend.log
│   ├── backend.pid
│   ├── frontend.pid
│   └── _chat_history.md  # Історія чату та важливих рішень
├── _tmp/                 # Тимчасові файли (в .gitignore)
└── docker-compose.yml    # Docker оркестрація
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

### 🏠 Listings (Оголошення)
- `GET /api/listings` - Список оголошень з фільтрацією
- `GET /api/listings/:id` - Деталі конкретного оголошення
- `POST /api/listings` - Створити нове оголошення (тільки ріелтори)
- `PUT /api/listings/:id` - Оновити оголошення (власник)
- `DELETE /api/listings/:id` - Видалити оголошення (власник)

### ❤️ Favorites (Улюблені)
- `GET /users/favorites` - Улюблені оголошення користувача
- `POST /users/favorites/:id` - Додати оголошення в улюблені
- `DELETE /users/favorites/:id` - Видалити з улюблених

### 👤 Users (Користувачі)
- `GET /users/profile` - Профіль користувача
- `PUT /users/profile` - Оновити профіль користувача
- `GET /users/realtors` - Список ріелторів
- `GET /users/realtors/:id` - Профіль ріелтора

### 💬 Messages (Повідомлення)
- `GET /messages` - Список повідомлень користувача
- `POST /messages` - Відправити повідомлення
- `PUT /messages/:id/read` - Позначити як прочитане

### 📊 Analytics (Аналітика)
- `GET /analytics/listings/:id/views` - Статистика переглядів
- `GET /analytics/listings/:id/contacts` - Статистика контактів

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

## 🛠️ Команди розробки

### Backend
```bash
cd backend
npm run dev        # Запуск розробки
npm run build      # Збірка продакшн
npm run db:reset   # Пересоздать БД
npm run db:seed    # Заповнити тестовими даними
npm run db:studio  # Prisma Studio
```

### Frontend  
```bash
cd frontend
npm run dev        # Запуск розробки
npm run build      # Збірка продакшн
npm run start      # Запуск продакшн
npm run lint       # Перевірка коду
```

### Корінь проекту
```bash
npm run dev              # Запуск backend + frontend
npm run build            # Збірка всього проекту
npm run install:all      # Встановити всі залежності
npm run db:seed          # Заповнити БД
npm run health           # Перевірка здоров'я сервісів
npm run stop             # Зупинити всі процеси
```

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

### Перегляд логів помилок:
```bash
./scripts/logs.sh backend     # Backend логи
./scripts/logs.sh frontend    # Frontend логи  
./scripts/logs.sh -f          # Слідкувати за всіма логами
```

---

## 🎨 Стилі та конвенції

### Архітектурні принципи
- **Feature-Sliced Design**: Для frontend компонентів
- **Layered Architecture**: Для backend сервісів
- **SOLID принципи**: Для всіх бізнес-логік
- **DRY**: Don't Repeat Yourself
- **KISS**: Keep It Simple, Stupid

### Код стайл
- **TypeScript**: Строга типізація для всього коду
- **ESLint**: Автоматична перевірка стилю коду
- **Prettier**: Автоматичне форматування
- **Conventional Commits**: Стандарт комітів

### Безпека
- **JWT токени**: Для аутентифікації
- **bcrypt**: Для хешування паролів
- **Zod**: Для валідації даних
- **CORS**: Налаштований для frontend
- **Rate limiting**: Захист від атак

- **Backend**: TypeScript + Fastify + Prisma ORM
- **Frontend**: TypeScript + Next.js 15 + Tailwind CSS v4
- **Database**: SQLite (розробка) / PostgreSQL (продакшн)
- **API**: RESTful з JWT authentication та refresh tokens
- **UI**: Responsive design, темна/світла тема
- **Documentation**: Markdown в папці instruction/
- **Deployment**: Docker + Docker Compose

---

## 🚀 Продакшн

### Docker (рекомендовано):
```bash
docker-compose up -d        # Запуск всіх сервісів
docker-compose logs -f      # Перегляд логів
docker-compose down         # Зупинка
```

### Мануальна збірка:
```bash
npm run build              # Збірка frontend + backend
# Налаштувати PostgreSQL
# Встановити змінні середовища
npm run start              # Запуск продакшн
```

---

## 📞 Допомога

- Логи: `./scripts/logs.sh`
- Статус: `./scripts/status.sh`  
- Документація API: http://localhost:8000/docs
- Prisma Studio: `cd backend && npm run db:studio`

---

**Все готово! 🎉 Тепер розробка стала набагато зручнішою!** 