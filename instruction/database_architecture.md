<!-- Файл: Архітектура бази даних - Повний опис структури БД, зв'язків, моделей та оптимізації -->
# Архітектура бази даних - Повний опис

## Поточна конфігурація бази даних

### Основна база даних: SQLite (Розробка)
- **Провайдер**: SQLite
- **Файл**: `backend/prisma/dev.db`
- **Схема**: `backend/prisma/schema.prisma`
- **Призначення**: Розробка та тестування

### Продакшн база даних: PostgreSQL (Docker)
- **Провайдер**: PostgreSQL 16
- **Контейнер**: `postgres:16-alpine`
- **База даних**: `rieltor_says_db`
- **Схема**: `backend/prisma/schema-postgres.prisma`
- **Призначення**: Продакшн розгортання

## Зв'язки в базі даних

### 1. Один до одного (1:1)
- **Користувач ↔ Профіль ріелтора**: Кожен користувач може мати тільки один профіль ріелтора
- **Ключові поля**: `userId` в RealtorProfile посилається на `id` в User

### 2. Один до багатьох (1:N)
- **Користувач → Оголошення**: Один ріелтор може мати багато оголошень
- **Користувач → Повідомлення**: Один користувач може відправляти/отримувати багато повідомлень
- **Оголошення → Медіа**: Одне оголошення може мати багато медіа файлів
- **Оголошення → Перегляди**: Одне оголошення може мати багато записів переглядів

### 3. Багато до багатьох (N:N)
- **Користувачі ↔ Оголошення** (через Вибране): Користувачі можуть додавати багато оголошень у вибране, оголошення можуть бути у вибраному у багатьох користувачів
- **Ключова таблиця**: `favorites` з композитним унікальним обмеженням на `[userId, listingId]`

### 4. Самопосилання
- **Повідомлення**: Користувачі можуть відправляти повідомлення іншим користувачам
- **Відгуки**: Користувачі можуть оцінювати інших користувачів та оголошення

## Основні моделі

### Модель користувача
```sql
- id (UUID, Первинний ключ)
- email (Унікальний)
- phone (Унікальний, Опціональний)
- passwordHash
- role (CLIENT/REALTOR/ADMIN)
- emailVerifiedAt
- phoneVerifiedAt
- timestamps (createdAt, updatedAt, deletedAt)
```

### Модель оголошення
```sql
- id (UUID, Первинний ключ)
- realtorId (Зовнішній ключ до User)
- propertyType
- dealType
- status (ACTIVE/INACTIVE/SOLD/RENTED/EXPIRED)
- basicInfo (JSON)
- characteristics (JSON)
- location (JSON)
- priceInfo (JSON)
- description
- availabilitySchedule (JSON)
- counters (viewsCount, contactsCount, favoritesCount)
- featuredUntil
- timestamps
```

### Модель профілю ріелтора
```sql
- id (UUID, Первинний ключ)
- userId (Зовнішній ключ до User, Унікальний)
- firstName, lastName
- agencyName, licenseNumber
- verificationStatus
- rating, reviewsCount, experienceYears
- specializations, description
- website, socialLinks
- verificationDocs
- timestamps
```

## Розширені функції бази даних

### Стратегія зберігання JSON даних
```sql
-- Гнучке зберігання даних для складних властивостей
basicInfo: {
  "rooms": 3,
  "floor": 5,
  "totalFloors": 12,
  "area": 85.5,
  "livingArea": 65.2,
  "kitchenArea": 12.3
}

characteristics: {
  "wallMaterial": "brick",
  "heating": "central",
  "amenities": ["elevator", "parking", "balcony"],
  "condition": "good"
}

location: {
  "region": "Kyiv",
  "city": "Kyiv",
  "district": "Pechersk",
  "address": "Khreshchatyk 1",
  "coordinates": {"lat": 50.4501, "lng": 30.5234}
}

priceInfo: {
  "price": 150000,
  "currency": "USD",
  "commission": 3.5,
  "deposit": 5000,
  "utilities": "included"
}
```

### Реалізація аудиту
```sql
-- М'яке видалення з аудитом
deletedAt: DateTime?  -- Timestamp м'якого видалення
createdAt: DateTime   -- Час створення запису
updatedAt: DateTime   -- Час останньої модифікації

-- Відстеження переглядів для аналітики
ListingView: {
  id: UUID
  listingId: UUID
  userId: UUID?       -- Опціонально, для авторизованих користувачів
  viewerIp: String    -- Анонімне відстеження
  sessionId: String?  -- Відстеження на основі сесії
  viewedAt: DateTime
}
```

## Функції цілісності даних

### Обмеження зовнішніх ключів
- Всі зв'язки використовують правильні обмеження зовнішніх ключів
- Каскадне видалення для залежних записів
- Зберігається референційна цілісність

### Унікальні обмеження
- Унікальність email та телефону користувача
- Унікальність userId в RealtorProfile
- Композитна унікальність вибраного (userId + listingId)

### Індекси
- Первинні ключі автоматично індексуються
- Поля зовнішніх ключів індексуються для продуктивності
- Композитні індекси для складних запитів

## Безпека

### Безпека паролів
```typescript
// Хешування паролів з bcrypt
passwordHash: String  // bcrypt хеш з сіллю

// Управління JWT токенами
JWT_SECRET: String
JWT_REFRESH_SECRET: String
JWT_EXPIRES_IN: "15m"
JWT_REFRESH_EXPIRES_IN: "30d"
```

### Валідація даних
```typescript
// Валідація з Zod схемами
const UserSchema = z.object({
  email: z.string().email(),
  phone: z.string().optional(),
  role: z.enum(["CLIENT", "REALTOR", "ADMIN"]),
  passwordHash: z.string().min(60) // довжина bcrypt хешу
})
```

## Оптимізація продуктивності

### Стратегія індексування
```sql
-- Первинні індекси (автоматичні)
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_listings_realtor_id ON listings(realtorId);
CREATE INDEX idx_listings_status ON listings(status);
CREATE INDEX idx_listings_created_at ON listings(createdAt);

-- Композитні індекси для складних запитів
CREATE INDEX idx_listings_location ON listings(region, city, district);
CREATE INDEX idx_listings_price_range ON listings(priceInfo->>'price', status);
CREATE INDEX idx_favorites_user_listing ON favorites(userId, listingId);

-- Індекси повнотекстового пошуку
CREATE INDEX idx_listings_description_fts ON listings USING gin(to_tsvector('ukrainian', description));
```

### Приклади оптимізації запитів
```sql
-- Ефективний пошук оголошень з фільтрами
SELECT l.*, u.email as realtor_email, rp.firstName, rp.lastName
FROM listings l
JOIN users u ON l.realtorId = u.id
LEFT JOIN realtor_profiles rp ON u.id = rp.userId
WHERE l.status = 'ACTIVE'
  AND l.propertyType = 'APARTMENT'
  AND (l.priceInfo->>'price')::int BETWEEN 50000 AND 200000
  AND l.region = 'Kyiv'
ORDER BY l.createdAt DESC
LIMIT 20 OFFSET 0;

-- Вибране користувача з деталями оголошень
SELECT f.*, l.title, l.priceInfo, l.media
FROM favorites f
JOIN listings l ON f.listingId = l.id
WHERE f.userId = $1
ORDER BY f.createdAt DESC;
```

## Стратегія кешування

### Реалізація Redis
```typescript
// Зберігання сесій
const sessionData = {
  userId: string,
  role: string,
  permissions: string[],
  lastActivity: Date
}

// Кешування результатів запитів
const cacheKey = `listings:${region}:${propertyType}:${priceRange}`
const cacheTTL = 300 // 5 хвилин

// Кешування медіа файлів
const mediaCache = {
  thumbnail: string,
  fullSize: string,
  metadata: object
}
```

## Стратегія міграції

### Розробка до продакшену
1. **Міграція схеми**: Використовувати міграції Prisma
2. **Міграція даних**: Експорт з SQLite, імпорт в PostgreSQL
3. **Перемикання середовища**: Оновлення DATABASE_URL
4. **Валідація**: Тестування всіх зв'язків та обмежень

### Стратегія резервного копіювання
- **Розробка**: Резервне копіювання файлу SQLite
- **Продакшн**: Дамп PostgreSQL з pg_dump
- **Автоматизоване**: Щоденні резервні копи з політикою збереження

### Патерни міграції даних

#### Міграція SQLite до PostgreSQL
```bash
# Експорт даних SQLite
sqlite3 dev.db ".dump" > export.sql

# Конвертація синтаксису SQLite в PostgreSQL
sed 's/AUTOINCREMENT/SERIAL/g' export.sql > postgres_export.sql

# Імпорт в PostgreSQL
psql -h localhost -U postgres -d rieltor_says_db -f postgres_export.sql
```

#### Еволюція схеми
```sql
-- Додавання нових полів з значеннями за замовчуванням
ALTER TABLE listings ADD COLUMN featured BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN lastLoginAt TIMESTAMP;

-- Додавання обмежень
ALTER TABLE listings ADD CONSTRAINT check_price_positive 
  CHECK ((priceInfo->>'price')::int > 0);

-- Додавання індексів
CREATE INDEX CONCURRENTLY idx_listings_featured ON listings(featured) 
  WHERE featured = true;
```

## Моніторинг та аналітика

### Метрики бази даних
```sql
-- Розміри таблиць
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Продуктивність запитів
SELECT 
  query,
  calls,
  total_time,
  mean_time,
  rows
FROM pg_stat_statements 
ORDER BY total_time DESC 
LIMIT 10;
```

### Резервне копіювання та відновлення
```bash
# Автоматизований скрипт резервного копіювання
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/postgres"
DB_NAME="rieltor_says_db"

# Створення резервної копії
pg_dump -h localhost -U postgres $DB_NAME > $BACKUP_DIR/backup_$DATE.sql

# Стиснення резервної копії
gzip $BACKUP_DIR/backup_$DATE.sql

# Очищення старих резервних копій (зберігати останні 7 днів)
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +7 -delete
```

## Конфігурація середовища

### Середовище розробки
```env
DATABASE_URL="file:./dev.db"
NODE_ENV=development
JWT_SECRET=dev-secret-key
REDIS_URL=redis://localhost:6379
```

### Продакшн середовище
```env
DATABASE_URL="postgresql://user:password@host:5432/rieltor_says_db"
NODE_ENV=production
JWT_SECRET=production-secret-key
REDIS_URL=redis://redis:6379
```

### Docker середовище
```yaml
# docker-compose.yml сервіс бази даних
postgres:
  image: postgres:16-alpine
  environment:
    POSTGRES_DB: rieltor_says_db
    POSTGRES_USER: postgres
    POSTGRES_PASSWORD: postgres123
  volumes:
    - postgres_data:/var/lib/postgresql/data
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U postgres -d rieltor_says_db"]
```

## Розгляди продуктивності

### Оптимізація запитів
- Правильне індексування зовнішніх ключів
- Композитні індекси для складних запитів
- Пагінація для великих наборів результатів

### Стратегія кешування
- Redis для зберігання сесій
- Кешування результатів запитів
- Кешування медіа файлів

### Масштабованість
- PostgreSQL для масштабованості продакшену
- Пул з'єднань
- Репліки для читання при високому навантаженні

---

**Останнє оновлення**: [Поточна дата]
**Версія**: 1.0
**Статус**: Активна документація 