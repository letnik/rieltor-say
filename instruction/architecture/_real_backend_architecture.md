# Реальна архітектура бекенду Rieltor Says

## Загальний огляд

Бекенд побудований на **Fastify** з **TypeScript** та використовує **PostgreSQL** як основну базу даних через **Prisma ORM**.

## Технологічний стек

### Основні технології
- **Node.js 20+** - runtime середовище
- **Fastify 5.1.0** - веб-фреймворк
- **TypeScript 5.7.2** - мова програмування
- **PostgreSQL** - основна база даних
- **Prisma 6.2.0** - ORM для роботи з базою даних

### Безпека та middleware
- **@fastify/helmet** - заголовки безпеки
- **@fastify/cors** - CORS налаштування
- **@fastify/rate-limit** - обмеження запитів
- **@fastify/jwt** - JWT аутентифікація
- **@fastify/cookie** - робота з cookies
- **@fastify/multipart** - завантаження файлів
- **bcryptjs** - хешування паролів

### Додаткові залежності
- **zod** - валідація даних
- **sharp** - обробка зображень
- **nodemailer** - відправка email
- **ioredis** - Redis клієнт (підготовлений для кешування)

## Структура проекту

```
backend/
├── src/
│   ├── index.ts              # Головний файл сервера
│   ├── routes/               # API маршрути
│   │   ├── auth.ts          # Аутентифікація
│   │   ├── listings.ts      # Оголошення нерухомості
│   │   └── users.ts         # Користувачі
│   ├── prisma/              # База даних
│   │   ├── schema.prisma    # Схема БД
│   │   ├── seed.ts          # Наповнення тестовими даними
│   │   └── simple-seed.cjs  # Альтернативний seed
│   ├── middleware/          # Middleware (порожня)
│   ├── services/            # Бізнес-логіка (порожня)
│   ├── utils/               # Утиліти (порожня)
│   └── types/               # TypeScript типи (порожня)
├── prisma/                  # Prisma конфігурація
├── package.json
├── tsconfig.json
├── Dockerfile
└── create-db.js            # Скрипт створення БД
```

## API Endpoints

### Аутентифікація (`/api/auth`)
- `POST /register` - реєстрація користувача
- `POST /login` - вхід в систему
- `POST /logout` - вихід з системи
- `POST /refresh` - оновлення токена

### Оголошення (`/api/listings`)
- `GET /` - список всіх оголошень з пагінацією
- `GET /:id` - детальна інформація про оголошення

### Користувачі (`/api/users`)
- `GET /profile` - профіль поточного користувача
- `PUT /profile` - оновлення профілю
- `GET /:id` - публічна інформація про користувача
- `GET /favorites` - улюблені оголошення
- `POST /favorites` - додати в улюблені
- `DELETE /favorites/:id` - видалити з улюблених

## База даних

### Основні моделі

#### User (Користувач)
- Основна інформація: email, phone, passwordHash
- Ролі: CLIENT, REALTOR, ADMIN
- Верифікація: emailVerified, phoneVerified
- Зв'язки: realtorProfile, listings, favorites, messages

#### RealtorProfile (Профіль ріелтора)
- Особиста інформація: firstName, lastName, agencyName
- Професійна інформація: licenseNumber, experienceYears, specializations
- Верифікація: verificationStatus (PENDING, VERIFIED, REJECTED)
- Рейтинг: rating, reviewsCount

#### Listing (Оголошення)
- Тип нерухомості: APARTMENT, HOUSE, ROOM, COMMERCIAL
- Тип угоди: RENT_LONG, RENT_SHORT, RENT_DAILY, SALE
- Статус: ACTIVE, INACTIVE, SOLD, RENTED, EXPIRED
- Гнучкі поля: basicInfo, characteristics, priceInfo (JSON)
- Локація: region, city, district, address, coordinates
- Статистика: viewsCount, contactsCount, favoritesCount

#### ListingMedia (Медіа оголошень)
- Файли: fileUrl, fileName, fileType, fileSize
- Метадані: sortOrder, isMain, altText, metadata

#### Допоміжні моделі
- **Favorite** - улюблені оголошення
- **Message** - повідомлення між користувачами
- **ListingView** - перегляди оголошень
- **ListingContact** - контакти по оголошеннях
- **Review** - відгуки про ріелторів

## Безпека

### Аутентифікація
- JWT токени з налаштованим терміном дії
- HTTP-only cookies для зберігання токенів
- Middleware для захисту маршрутів

### Валідація
- Zod схеми для валідації вхідних даних
- Автоматична обробка помилок валідації

### Захист
- Helmet для заголовків безпеки
- CORS налаштування
- Rate limiting для запобігання DDoS
- Хешування паролів з bcrypt

## Конфігурація

### Змінні середовища
```env
PORT=8000
HOST=0.0.0.0
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
CORS_ORIGIN=http://localhost:3000
DATABASE_URL=postgresql://...
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW=15 minutes
UPLOAD_MAX_FILE_SIZE=10485760
```

### Docker
- Базовий образ: `node:20-alpine`
- Health check на `/health`
- Експорт порту 8000
- Автоматична генерація Prisma клієнта

## Розробка

### Скрипти
```json
{
  "dev": "tsx watch src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js",
  "db:generate": "prisma generate",
  "db:push": "prisma db push",
  "db:migrate": "prisma migrate dev",
  "db:studio": "prisma studio",
  "db:seed": "tsx src/prisma/seed.ts"
}
```

### TypeScript налаштування
- Строгий режим з усіма перевірками
- Path mapping для імпортів
- ES2022 target
- Source maps для дебагу

## Поточний стан

### Реалізовано
- ✅ Базова структура Fastify сервера
- ✅ Аутентифікація та авторизація
- ✅ CRUD операції для оголошень
- ✅ Управління профілями користувачів
- ✅ Система улюблених оголошень
- ✅ Повна схема бази даних
- ✅ Docker конфігурація

### Порожні директорії (потребують розробки)
- `src/services/` - бізнес-логіка
- `src/middleware/` - додаткові middleware
- `src/utils/` - утиліти
- `src/types/` - TypeScript типи

### Планується
- 🔄 Система повідомлень
- 🔄 Завантаження файлів
- 🔄 Email верифікація
- 🔄 Кешування з Redis
- 🔄 Аналітика та статистика
- 🔄 Пошук та фільтрація
- 🔄 Система відгуків

## Особливості архітектури

### Гнучкість даних
- Використання JSON полів для гнучкості (basicInfo, characteristics, priceInfo)
- Можливість додавати нові поля без міграцій

### Масштабованість
- Підготовлена інфраструктура для Redis
- Модульна структура маршрутів
- Готовність до горизонтального масштабування

### Безпека
- Автоматична обробка помилок
- Логування всіх операцій
- Graceful shutdown
- Валідація всіх вхідних даних

