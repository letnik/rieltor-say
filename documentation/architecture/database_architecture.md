<!--
Файл: database_architecture.md

Опис:
Цей файл містить опис архітектури бази даних проекту Rieltor Says: моделі, зв'язки, особливості реалізації, вибір СУБД, ORM, міграції, резервне копіювання та інші аспекти роботи з даними.

І
-->

# Архітектура бази даних Rieltor Says

## 0. Архітектурний підхід: Нормалізована схема

### 🎯 **Чому ми використовуємо нормалізовану схему?**

Наш проект використовує **нормалізовану реляційну схему** замість денормалізованої з прямими полями. Це рішення базується на:

#### **✅ Переваги нормалізації:**
1. **Цілісність даних** - неможливо створити property з неіснуючим типом
2. **Гнучкість** - легко додавати нові типи без зміни схеми
3. **Масштабованість** - краща продуктивність при зростанні даних
4. **Підтримка** - легше керувати та розвивати систему
5. **Стандарти** - відповідає принципам реляційних БД

#### **🔧 Як це працює:**
```
properties (основна таблиця)
├── typeId → property_types.id (довідник типів)
├── categoryId → property_categories.id (довідник категорій)
└── currencyId → currencies.id (довідник валют)

property_announcements (оголошення)
├── propertyId → properties.id (зв'язок з об'єктом)
├── agentId → users.id (зв'язок з агентом)
├── agencyId → agencies.id (зв'язок з агентством)
└── currencyId → currencies.id (зв'язок з валютою)
```

#### **📚 Як використовувати в коді:**
```typescript
// ✅ Правильно - з include
const property = await prisma.property.findUnique({
  where: { id },
  include: {
    type: true,      // Завантажує PropertyType
    category: true   // Завантажує PropertyCategory
  }
});

// Використання
const typeName = property.type.name;        // "квартира"
const categoryName = property.category.name; // "житлова"

// ❌ Неправильно - без include
const property = await prisma.property.findUnique({ where: { id } });
const typeName = property.type;             // undefined!
```

---

## 1. Список таблиць бази даних

### Користувачі та ролі
- **users** — основна таблиця користувачів (клієнти, агенти, адміністратори)
- **agencies** — агентства нерухомості
- **user_sessions** — сесії користувачів для аудиту та безпеки

### Валютна система
- **currencies** — довідник валют (USD, EUR, UAH)
- **currency_rates** — історія курсів валют

### Нерухомість та оголошення
- **properties** — об'єкти нерухомості (квартири, будинки, комерційні приміщення)
- **property_announcements** — оголошення про продаж/оренду нерухомості
- **property_photos** — фотографії об'єктів нерухомості
- **property_features** — додаткові характеристики об'єктів (ремонт, меблі, опалення)
- **property_amenities** — зв'язка об'єкт-зручності (багато-до-багатьох)
- **amenities** — довідник зручностей (метро, школи, магазини)
- **property_appliances** — побутова техніка в об'єкті
- **appliances** — довідник побутової техніки
- **property_nearby** — об'єкти поруч (школи, магазини, ресторани)
- **property_views** — перегляди об'єктів нерухомості
- **property_history** — історія змін цін об'єктів
- **property_tags** — зв'язка об'єкт-теги (багато-до-багатьох)
- **tags** — довідник тегів для класифікації об'єктів

### Взаємодія користувачів
- **favorites** — обране користувачів (зв'язка user-property)
- **reviews** — відгуки про об'єкти нерухомості
- **user_filters** — збережені фільтри користувачів

### Довідники
- **property_categories** — категорії нерухомості (житлова, комерційна)
- **property_types** — типи нерухомості (квартира, офіс, магазин)
- **cities** — міста з локалізацією
- **districts** — райони міст з координатами

### Аудит та логування
- **audit_logs** — аудит всіх змін в системі
- **system_logs** — системні логи

## 1. Загальна структура та принципи
- **Тип БД:** Реляційна (PostgreSQL для продакшену, SQLite для розробки)
- **ORM:** Prisma (TypeScript)
- **Архітектура:** Нормалізована схема з довідниками та зв'язками
- **Принципи:** Безпечність, масштабованість, гнучкість, підтримка гео-запитів, аудит змін, оптимізація під пошук і аналітику

### 1.1. Переваги нормалізованої схеми

#### ✅ **Цілісність даних**
- Референційна цілісність через зовнішні ключі
- Неможливість створити property з неіснуючим типом/категорією
- Автоматична валідація через Prisma ORM

#### ✅ **Гнучкість та масштабованість**
- Легко додавати нові типи нерухомості без зміни схеми
- Можливість додавати нові поля до довідників
- Підтримка локалізації (name_uk, name_en, name_ru)

#### ✅ **Аудит та історія**
- Відстеження змін в довідниках
- Історія змін цін через окрему таблицю
- Логування всіх операцій

#### ✅ **Оптимізація продуктивності**
- Ефективне індексування по ID
- Менший розмір таблиці properties
- Кращі плани виконання запитів

#### ✅ **Підтримка коду**
- Типізовані зв'язки через Prisma
- Автоматична генерація TypeScript типів
- Легке тестування та валідація

## 2. Основні сутності та таблиці

### 2.1. Користувачі та ролі
- **users** — всі користувачі платформи (клієнти, агенти, агентства, адміністратори)
  - id: SERIAL PRIMARY KEY
  - role: VARCHAR(32) — client, agent, agency, moderator, admin, owner
  - name, phone, email, password_hash, photo, rating, agency_id, social_links, verified, created_at, updated_at
  - two_factor_enabled: BOOLEAN DEFAULT FALSE
  - two_factor_secret: VARCHAR(255)
  - last_login_at: TIMESTAMP
  - login_attempts: INTEGER DEFAULT 0
  - locked_until: TIMESTAMP
- **agencies** — агентства нерухомості
  - id, name, logo, phone, email, description, address, rating, website, verified, created_at, updated_at
- **agents** — профілі ріелторів (може бути як окрема таблиця, так і розширення users)
  - id, user_id, agency_id, license, rating, social_links, photo
- **user_sessions** — сесії користувачів для аудиту
  - id, user_id, session_token, ip_address, user_agent, created_at, expires_at, is_active

#### Ролі та права доступу
- **client** — перегляд, додавання у вибране, залишення відгуків
- **agent** — створення/редагування оголошень, перегляд статистики, відповіді на заявки
- **agency** — керування агентами, аналітика, імпорт/експорт обʼєктів
- **moderator/admin/owner** — повний контроль, модерація, аудит, керування ролями

### 2.2. Нерухомість та оголошення

#### Ключова логіка: Property → PropertyAnnouncement

**Основна концепція:** Один об'єкт нерухомості може мати кілька оголошень від різних ріелторів/агенцій.

**Типова структура (99% випадків):**
- **Property** (Об'єкт нерухомості) — фізична нерухомість з характеристиками
- **PropertyAnnouncement** (Оголошення) — комерційна пропозиція для цього об'єкта

**Приклад реального сценарію:**
```
Property: "Квартира на вул. Франка, 15, 2-к, 65м²"
├── PropertyAnnouncement 1: "Продаж квартири" - $50,000 (Агентство А)
├── PropertyAnnouncement 2: "Оренда квартири" - 15,000 грн/міс (Агентство Б)  
└── PropertyAnnouncement 3: "Продаж від іншого агента" - $55,000 (Агентство В)
```

**Рідкісні випадки (1%):**
- Один об'єкт має оголошення і на продаж, і на оренду одночасно
- Власник змінює стратегію (з продажу на оренду або навпаки)

#### Детальна структура таблиць:

- **properties** — обʼєкти нерухомості (будинки, квартири, офіси)
  - id, category_id, type_id, status, address, district, latitude, longitude, price, currency_id, area_total, area_living, area_kitchen, floor, total_floors, rooms, created_by, updated_by, is_active, is_deleted, main_photo_id, created_at, updated_at
- **property_announcements** — оголошення (продаж/оренда)
  - id, property_id, agent_id, agency_id, title, description, deal_type (sale/rent), price, currency_id, status, show_start, show_end, available_days, available_hours, main_photo_id, views_count, favorites_count, comments_count, created_at, updated_at, deleted_at
- **property_photos** — фото обʼєктів
  - id, property_id, url, position, is_main, file_size, mime_type, width, height
- **property_features** — додаткові характеристики (JSON або окрема таблиця)
  - property_id, condition, furniture, heating, multimedia, bathroom, repair_status, deposit_options, security
- **property_amenities** — звʼязка обʼєкт–зручності (багато-до-багатьох)
  - id, property_id, amenity_id
- **amenities** — довідник зручностей
  - id, category, name, icon, description
- **property_appliances** — побутова техніка в об'єкті
  - id, property_id, appliance_id, condition, notes
- **appliances** — довідник побутової техніки
  - id, category, name, icon, description
  - Категорії: kitchen (холодильник, пральна машина, посудомийна машина, мікрохвильова піч, духовка, плита), bathroom (пральна машина, сушильна машина), living (телевізор, кондиціонер), other (побутова техніка, електроніка)
- **property_nearby** — обʼєкти поруч (школи, садки, магазини)
  - id, property_id, type, name, distance_minutes, coordinates
- **property_views** — перегляди обʼєкта
  - id, property_id, viewed_at, ip_address, user_agent, user_id, session_id
- **property_history** — історія змін ціни
  - id, property_id, price, currency_id, changed_at, changed_by, reason
- **property_tags** — теги для класифікації об'єктів
  - id, property_id, tag_id
- **tags** — довідник тегів
  - id, name, category, color, description
  - Приклади: "біля метро", "з ремонтом", "з меблями", "з кондиціонером", "з паркінгом"

### 2.3. Валютна система та логіка цін

#### Логіка цін для різних типів нерухомості

**Продаж нерухомості:**
- **Квартири:** $30,000 - $300,000 (USD/EUR)
- **Будинки:** $50,000 - $500,000 (USD/EUR)  
- **Комерційна:** $20,000 - $1,000,000 (USD/EUR)

**Оренда нерухомості:**
- **Квартири:** 8,000 - 40,000 грн/міс (UAH)
- **Будинки:** 12,000 - 80,000 грн/міс (UAH)
- **Комерційна:** 5,000 - 200,000 грн/міс (UAH/USD)

#### Валютна система:
- **currencies** — довідник валют
  - id, code (USD, EUR, UAH), symbol ($, €, ₴), name, rate_to_usd, is_active, updated_at
- **currency_rates** — історія курсів валют
  - id, currency_id, rate_to_usd, date, source

#### Логіка вибору валюти:
- **Продаж:** USD/EUR (великі суми, інвестиції)
- **Оренда:** UAH (місцеві гроші, щомісячні платежі)
- **Комерційна оренда:** UAH/USD (залежно від типу)

### 2.4. Взаємодія користувачів
- **favorites** — обране (user ↔ property)
  - id, user_id, property_id, created_at
- **reviews** — відгуки
  - id, user_name, photo, text, rating, property_id, created_at
- **user_filters** — збережені фільтри користувачів
  - id, user_id, name, filter_data, is_default, created_at

### 2.5. Довідники та українські дані

#### Локалізація та українські дані

**Принцип:** Всі дані мають бути українською мовою для реальності та користувацького досвіду.

**Типи нерухомості (українською):**
- **Квартири:** студія, однокімнатна, двокімнатна, трикімнатна, чотирикімнатна, п'ятикімнатна
- **Будинки:** приватний будинок, таунхаус, котедж
- **Комерційна:** офіс, магазин, склад, ресторан, кафе, салон краси

**Райони Львова:**
- Галицький район, Залізничний район, Личаківський район, Сихівський район, Франківський район, Шевченківський район

**Вулиці Львова:**
- вул. Сихівська, вул. Личаківська, вул. Франка, вул. Городоцька, вул. Саксаганського, вул. Коперника, вул. Левицького, вул. Винниченка, вул. Стефаника, вул. Шевченка, вул. Львівська, вул. Зелена, вул. Сонячна, вул. Лесі Українки, вул. Княгині Ольги, вул. Святого Юра, вул. Кривчицька, вул. Наукова, вул. Університетська, вул. Дорошенка

**Зручності (українською):**
- Транспорт: Метро, Автобусна зупинка, Тролейбусна зупинка
- Освіта: Школа, Дитсадок, Університет
- Покупки: Супермаркет, Торговий центр
- Медицина: Лікарня, Поліклініка
- Розваги: Парк, Кінотеатр, Ресторан, Кафе
- Спорт: Спортзал, Басейн

**Побутова техніка (українською):**
- Кухня: Холодильник, Посудомийна машина, Мікрохвильова піч
- Прання: Пральна машина
- Клімат: Кондиціонер, Опалення
- Розваги: Телевізор
- Інтернет: Wi-Fi

#### Довідники:
- **property_categories** — категорії (житлова, комерційна)
- **property_types** — типи (квартира, офіс, магазин)
- **districts** — райони з локалізацією
  - id, name_uk, name_en, name_ru, city_id, coordinates
- **cities** — міста
  - id, name_uk, name_en, name_ru, country_id, timezone

### 2.6. Аудит та логування
- **audit_logs** — аудит всіх змін в системі
  - id, table_name, record_id, action (CREATE, UPDATE, DELETE), old_values, new_values, user_id, ip_address, user_agent, created_at
- **system_logs** — системні логи
  - id, level (INFO, WARNING, ERROR), message, context, created_at

## 3. Звʼязки між таблицями
- **Один до одного:** user ↔ agent (профіль)
- **Один до багатьох:** agency → agents, user → properties, property → photos, property → reviews, currency → properties
- **Багато до багатьох:** 
  - properties ↔ amenities (через property_amenities)
  - properties ↔ appliances (через property_appliances)
  - properties ↔ tags (через property_tags)
  - users ↔ properties (через favorites)
- **Самопосилання:** property_nearby (property_id → property)

### 3.1. Правильне використання Prisma include

#### ✅ **Коректні запити з include:**
```typescript
// Отримання property з усіма зв'язками
const property = await prisma.property.findUnique({
  where: { id },
  include: {
    type: true,           // PropertyType
    category: true,       // PropertyCategory
    currency: true,       // Currency
    photos: { orderBy: { position: 'asc' } },
    createdBy: { select: { id: true, name: true } },
    updatedBy: { select: { id: true, name: true } }
  }
});

// Отримання announcement з property та зв'язками
const announcement = await prisma.propertyAnnouncement.findUnique({
  where: { id },
  include: {
    property: {
      include: {
        type: true,
        category: true,
        photos: { orderBy: { position: 'asc' } }
      }
    },
    agent: { select: { id: true, name: true, phone: true, email: true } },
    agency: { select: { id: true, name: true, logo: true } },
    currency: true
  }
});
```

#### ❌ **Неправильні запити (які НЕ працюють):**
```typescript
// ❌ property.type та property.subtype не існують в схемі
const property = await prisma.property.findUnique({
  where: { id }
  // Відсутній include для type та category
});

// ❌ announcement.property.type не існує без include
const announcement = await prisma.propertyAnnouncement.findUnique({
  where: { id }
  // Відсутній include для property та його зв'язків
});
```

#### 🔧 **Рекомендації по використанню:**
1. **Завжди використовуйте `include`** для завантаження зв'язаних об'єктів
2. **Використовуйте `select`** для обмеження полів у великих об'єктах
3. **Групуйте `include`** логічно за функціональністю
4. **Додавайте `orderBy`** для масивів (фото, теги)
5. **Тестуйте запити** з реальними даними через Prisma Studio

## 4. Індекси та оптимізація продуктивності

### 4.1. Композитні індекси для популярних фільтрів
```sql
-- Популярні комбінації фільтрів
CREATE INDEX idx_properties_district_price ON properties(district, price);
CREATE INDEX idx_properties_type_id_status ON properties(type_id, status);
CREATE INDEX idx_properties_category_id_status ON properties(category_id, status);
CREATE INDEX idx_properties_rooms_price ON properties(rooms, price);
CREATE INDEX idx_properties_area_price ON properties(area_total, price);
CREATE INDEX idx_properties_location_status ON properties(latitude, longitude, status);

-- Індекси для оголошень
CREATE INDEX idx_announcements_status_date ON property_announcements(status, created_at);
CREATE INDEX idx_announcements_price_status ON property_announcements(price, status);
CREATE INDEX idx_announcements_agent_status ON property_announcements(agent_id, status);
```

### 4.2. Full-Text Search індекси
```sql
-- Повнотекстовий пошук для описів та заголовків
CREATE INDEX idx_properties_description_fts ON properties USING GIN(to_tsvector('ukrainian', description));
CREATE INDEX idx_announcements_title_fts ON property_announcements USING GIN(to_tsvector('ukrainian', title));
CREATE INDEX idx_announcements_description_fts ON property_announcements USING GIN(to_tsvector('ukrainian', description));
CREATE INDEX idx_districts_name_fts ON districts USING GIN(to_tsvector('ukrainian', name_uk));
```

### 4.3. Гео-індекси
```sql
-- GIST індекси для гео-запитів
CREATE INDEX idx_properties_location_gist ON properties USING GIST(point(latitude, longitude));
CREATE INDEX idx_property_nearby_coordinates_gist ON property_nearby USING GIST(coordinates);
```

### 4.4. Індекси для аудиту та аналітики
```sql
-- Індекси для швидкого пошуку по датах
CREATE INDEX idx_property_views_date ON property_views(viewed_at);
CREATE INDEX idx_property_history_date ON property_history(changed_at);
CREATE INDEX idx_audit_logs_table_date ON audit_logs(table_name, created_at);
```

## 5. Partitioning для великих таблиць

### 5.1. Partitioning по даті
```sql
-- Розбиття таблиці переглядів по місяцях
CREATE TABLE property_views_2024_01 PARTITION OF property_views
FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');

CREATE TABLE property_views_2024_02 PARTITION OF property_views
FOR VALUES FROM ('2024-02-01') TO ('2024-03-01');
```

### 5.2. Partitioning по регіону
```sql
-- Розбиття по містах для великих таблиць
CREATE TABLE property_views_kyiv PARTITION OF property_views
FOR VALUES IN ('kyiv');
```

## 6. Materialized Views для аналітики

### 6.1. Популярні аналітичні запити
```sql
-- Топ-10 агентів за кількістю оголошень
CREATE MATERIALIZED VIEW top_agents AS
SELECT 
    u.id, u.name, u.rating,
    COUNT(pa.id) as announcements_count,
    AVG(pa.price) as avg_price,
    SUM(pa.views_count) as total_views
FROM users u
LEFT JOIN property_announcements pa ON u.id = pa.agent_id
WHERE u.role = 'agent' AND pa.status = 'active'
GROUP BY u.id, u.name, u.rating
ORDER BY announcements_count DESC
LIMIT 10;

-- Найпопулярніші райони
CREATE MATERIALIZED VIEW popular_districts AS
SELECT 
    p.district,
    COUNT(pa.id) as properties_count,
    AVG(pa.price) as avg_price,
    SUM(pa.views_count) as total_views
FROM properties p
JOIN property_announcements pa ON p.id = pa.property_id
WHERE pa.status = 'active'
GROUP BY p.district
ORDER BY total_views DESC;
```

## 7. Парсинг та імпорт даних

> **Примітка:** Детальна реалізація парсингу знаходиться в папці `_sandbox/parsing/`

### 7.1. Структура парсингу

```
_sandbox/parsing/
├── scrapers/          # Парсери для різних сайтів
├── processors/        # Обробка та нормалізація даних
├── importers/         # Імпорт в базу даних
├── config/           # Конфігурація парсерів
└── utils/            # Допоміжні утиліти
```

### 7.2. Підтримувані джерела

- **OLX.ua** - основний парсер
- **Rieltor.ua** - в розробці
- **Domria.ua** - в розробці

### 7.3. Етичні принципи

- Дотримання robots.txt
- Обмеження частоти запитів
- Використання User-Agent
- Повага до серверів

### 7.4. Інтеграція з системою

Парсинг створює:
- **Property** об'єкти з характеристиками
- **PropertyAnnouncement** з комерційними пропозиціями
- Зв'язки з агентами/агенціями

## 8. Безпека та права доступу

### 8.1. Двофакторна аутентифікація (2FA)
- **TOTP (Time-based One-Time Password)** для адміністраторів та агентів
- **SMS/Email коди** для додаткової верифікації
- **Backup коди** для відновлення доступу

### 8.2. Шифрування чутливих даних
```sql
-- Шифрування email та телефонів на рівні БД
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Функція для шифрування
CREATE OR REPLACE FUNCTION encrypt_sensitive_data(data text)
RETURNS text AS $$
BEGIN
    RETURN pgp_sym_encrypt(data, current_setting('app.encryption_key'));
END;
$$ LANGUAGE plpgsql;

-- Функція для дешифрування
CREATE OR REPLACE FUNCTION decrypt_sensitive_data(encrypted_data text)
RETURNS text AS $$
BEGIN
    RETURN pgp_sym_decrypt(encrypted_data::bytea, current_setting('app.encryption_key'));
END;
$$ LANGUAGE plpgsql;
```

### 7.3. Валідація файлів
- **Обмеження розміру:** максимум 10MB на фото
- **Обмеження кількості:** максимум 20 фото на об'єкт
- **Перевірка MIME-типів:** тільки jpg, png, webp
- **Антивірусна перевірка** завантажених файлів

### 7.4. IP allowlist для адмін-панелі
```sql
-- Таблиця дозволених IP для адміністраторів
CREATE TABLE admin_ip_whitelist (
    id SERIAL PRIMARY KEY,
    ip_address INET NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);
```

## 8. Масштабованість та підтримка

### 8.1. Автоматичне очищення старих даних
```sql
-- Функція для очищення старих переглядів (старше 1 року)
CREATE OR REPLACE FUNCTION cleanup_old_views()
RETURNS void AS $$
BEGIN
    DELETE FROM property_views 
    WHERE viewed_at < NOW() - INTERVAL '1 year';
END;
$$ LANGUAGE plpgsql;

-- Функція для архівування неактуальних оголошень
CREATE OR REPLACE FUNCTION archive_old_announcements()
RETURNS void AS $$
BEGIN
    INSERT INTO property_announcements_archive 
    SELECT * FROM property_announcements 
    WHERE updated_at < NOW() - INTERVAL '2 years' AND status = 'inactive';
    
    DELETE FROM property_announcements 
    WHERE updated_at < NOW() - INTERVAL '2 years' AND status = 'inactive';
END;
$$ LANGUAGE plpgsql;
```

### 8.2. Архівування даних
```sql
-- Архівна схема для старих даних
CREATE SCHEMA archive;

-- Архівна таблиця для оголошень
CREATE TABLE archive.property_announcements_archive (
    LIKE property_announcements INCLUDING ALL
) PARTITION BY RANGE (created_at);
```

### 8.3. Моніторинг та метрики
```sql
-- Таблиця для зберігання метрик продуктивності
CREATE TABLE performance_metrics (
    id SERIAL PRIMARY KEY,
    metric_name VARCHAR(128),
    metric_value NUMERIC,
    context JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Функція для збору метрик
CREATE OR REPLACE FUNCTION collect_performance_metrics()
RETURNS void AS $$
BEGIN
    -- Кількість активних оголошень
    INSERT INTO performance_metrics (metric_name, metric_value)
    SELECT 'active_announcements', COUNT(*) 
    FROM property_announcements 
    WHERE status = 'active';
    
    -- Середня ціна
    INSERT INTO performance_metrics (metric_name, metric_value)
    SELECT 'avg_price', AVG(price) 
    FROM property_announcements 
    WHERE status = 'active';
END;
$$ LANGUAGE plpgsql;
```

## 9. Гнучкість та розширюваність

### 9.1. Система тегів
```sql
-- Теги для класифікації об'єктів
INSERT INTO tags (name, category, color, description) VALUES
('біля метро', 'location', '#4CAF50', 'Об''єкт знаходиться поруч з метро'),
('з ремонтом', 'condition', '#2196F3', 'Об''єкт з якісним ремонтом'),
('з меблями', 'furniture', '#FF9800', 'Об''єкт з меблями'),
('з кондиціонером', 'amenities', '#9C27B0', 'Об''єкт з кондиціонером'),
('з паркінгом', 'amenities', '#607D8B', 'Об''єкт з паркінгом'),
('з балконом', 'features', '#795548', 'Об''єкт з балконом'),
('з ліфтом', 'features', '#E91E63', 'Об''єкт з ліфтом');
```

### 9.2. Локалізація
```sql
-- Підтримка мультимовності для районів
INSERT INTO districts (name_uk, name_en, name_ru, city_id) VALUES
('Печерський', 'Pecherskyi', 'Печерский', 1),
('Шевченківський', 'Shevchenkivskyi', 'Шевченковский', 1),
('Подільський', 'Podilskyi', 'Подольский', 1);
```

### 9.3. Побутова техніка
```sql
-- Довідник побутової техніки
INSERT INTO appliances (category, name, icon, description) VALUES
-- Кухонна техніка
('kitchen', 'Холодильник', 'fridge', 'Холодильник'),
('kitchen', 'Пральна машина', 'washer', 'Пральна машина'),
('kitchen', 'Посудомийна машина', 'dishwasher', 'Посудомийна машина'),
('kitchen', 'Мікрохвильова піч', 'microwave', 'Мікрохвильова піч'),
('kitchen', 'Духовка', 'oven', 'Духовка'),
('kitchen', 'Плита', 'stove', 'Плита'),
('kitchen', 'Кавоварка', 'coffee', 'Кавоварка'),
('kitchen', 'Блендер', 'blender', 'Блендер'),
('kitchen', 'Мультиварка', 'multicooker', 'Мультиварка'),
-- Ванна кімната
('bathroom', 'Пральна машина', 'washer', 'Пральна машина'),
('bathroom', 'Сушильна машина', 'dryer', 'Сушильна машина'),
('bathroom', 'Фен', 'hair_dryer', 'Фен'),
-- Житлові приміщення
('living', 'Телевізор', 'tv', 'Телевізор'),
('living', 'Кондиціонер', 'ac', 'Кондиціонер'),
('living', 'Обігрівач', 'heater', 'Обігрівач'),
('living', 'Вентилятор', 'fan', 'Вентилятор'),
-- Інша техніка
('other', 'Комп''ютер', 'computer', 'Комп''ютер'),
('other', 'Принтер', 'printer', 'Принтер'),
('other', 'Сканер', 'scanner', 'Сканер'),
('other', 'Роутер', 'router', 'Роутер'),
('other', 'Система безпеки', 'security', 'Система безпеки'),
('other', 'Відеодомофон', 'intercom', 'Відеодомофон');
```

## 10. Batch-операції для масового імпорту/експорту

### 10.1. Масове додавання оголошень
```sql
-- Функція для batch insert оголошень
CREATE OR REPLACE FUNCTION batch_insert_announcements(announcements_data jsonb)
RETURNS void AS $$
DECLARE
    announcement jsonb;
BEGIN
    FOR announcement IN SELECT * FROM jsonb_array_elements(announcements_data)
    LOOP
        INSERT INTO property_announcements (
            property_id, agent_id, title, description, price, currency_id, status
        ) VALUES (
            (announcement->>'property_id')::integer,
            (announcement->>'agent_id')::integer,
            announcement->>'title',
            announcement->>'description',
            (announcement->>'price')::numeric,
            (announcement->>'currency_id')::integer,
            announcement->>'status'
        );
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

### 10.2. Масове оновлення цін
```sql
-- Функція для batch update цін
CREATE OR REPLACE FUNCTION batch_update_prices(updates_data jsonb)
RETURNS void AS $$
DECLARE
    update_record jsonb;
BEGIN
    FOR update_record IN SELECT * FROM jsonb_array_elements(updates_data)
    LOOP
        UPDATE property_announcements 
        SET price = (update_record->>'price')::numeric,
            updated_at = NOW()
        WHERE id = (update_record->>'id')::integer;
        
        -- Додаємо запис в історію
        INSERT INTO property_history (property_id, price, currency_id, changed_at, changed_by, reason)
        SELECT 
            property_id, 
            (update_record->>'price')::numeric,
            currency_id,
            NOW(),
            (update_record->>'changed_by')::integer,
            'batch_update'
        FROM property_announcements 
        WHERE id = (update_record->>'id')::integer;
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

## 11. Приклади SQL (PostgreSQL)

### 11.1. Оновлені таблиці з новими полями
```sql
-- Користувачі з 2FA
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    role VARCHAR(32) NOT NULL,
    name VARCHAR(128) NOT NULL,
    phone VARCHAR(32),
    email VARCHAR(128) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    photo VARCHAR(255),
    rating NUMERIC(2,1) DEFAULT 0,
    agency_id INTEGER REFERENCES agencies(id),
    social_links JSONB,
    verified BOOLEAN DEFAULT FALSE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(255),
    last_login_at TIMESTAMP,
    login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Валютна система
CREATE TABLE currencies (
    id SERIAL PRIMARY KEY,
    code VARCHAR(3) NOT NULL UNIQUE,
    symbol VARCHAR(5) NOT NULL,
    name VARCHAR(64) NOT NULL,
    rate_to_usd NUMERIC(10,6) DEFAULT 1.0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Об'єкти нерухомості з валютою
CREATE TABLE properties (
    id SERIAL PRIMARY KEY,
    type VARCHAR(32) NOT NULL,
    subtype VARCHAR(64),
    status VARCHAR(32) NOT NULL DEFAULT 'active',
    address VARCHAR(255) NOT NULL,
    district VARCHAR(128),
    latitude NUMERIC(9,6),
    longitude NUMERIC(9,6),
    price NUMERIC(14,2) NOT NULL,
    currency_id INTEGER REFERENCES currencies(id),
    area_total NUMERIC(6,2),
    area_living NUMERIC(6,2),
    area_kitchen NUMERIC(6,2),
    floor INTEGER,
    total_floors INTEGER,
    rooms INTEGER,
    created_by INTEGER REFERENCES users(id),
    updated_by INTEGER REFERENCES users(id),
    is_active BOOLEAN DEFAULT TRUE,
    is_deleted BOOLEAN DEFAULT FALSE,
    main_photo_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Побутова техніка
CREATE TABLE appliances (
    id SERIAL PRIMARY KEY,
    category VARCHAR(32) NOT NULL,
    name VARCHAR(128) NOT NULL,
    icon VARCHAR(64),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Зв'язка об'єкт - побутова техніка
CREATE TABLE property_appliances (
    id SERIAL PRIMARY KEY,
    property_id INTEGER REFERENCES properties(id) ON DELETE CASCADE,
    appliance_id INTEGER REFERENCES appliances(id) ON DELETE CASCADE,
    condition VARCHAR(32) DEFAULT 'good',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Теги
CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(128) NOT NULL UNIQUE,
    category VARCHAR(32),
    color VARCHAR(7),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Зв'язка об'єкт - теги
CREATE TABLE property_tags (
    id SERIAL PRIMARY KEY,
    property_id INTEGER REFERENCES properties(id) ON DELETE CASCADE,
    tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Аудит лог
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    table_name VARCHAR(64) NOT NULL,
    record_id INTEGER,
    action VARCHAR(16) NOT NULL,
    old_values JSONB,
    new_values JSONB,
    user_id INTEGER REFERENCES users(id),
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 12. Вирішення поточних проблем

### 12.1. Проблема: Поля `property.type`, `property.subtype` не існують в схемі

#### **Опис проблеми:**
Код намагається звертатися до полів `property.type` та `property.subtype`, які не існують в поточній схемі БД.

#### **Причина:**
В схемі використовується нормалізована структура:
- `properties.typeId` + зв'язок `type: PropertyType @relation`
- `properties.categoryId` + зв'язок `category: PropertyCategory @relation`

#### **Рішення:**
1. **Додати `include` в Prisma запити:**
```typescript
const property = await prisma.property.findUnique({
  where: { id },
  include: {
    type: true,      // Завантажує PropertyType
    category: true   // Завантажує PropertyCategory
  }
});
```

2. **Використовувати зв'язки замість прямих полів:**
```typescript
// ❌ Неправильно
const typeName = property.type;        // undefined

// ✅ Правильно
const typeName = property.type.name;   // "квартира"
const categoryName = property.category.name; // "житлова"
```

#### **Файли для виправлення:**
- `backend/src/services/property.service.ts` - додати include для type та category
- `backend/src/services/search.service.ts` - перевірити всі запити
- `frontend/src/entities/SimilarProperties.tsx` - адаптувати до нової структури

### 12.2. Проблема: Поля `announcement.property`, `announcement.agent`, `announcement.agency` не існують

#### **Опис проблеми:**
Код намагається звертатися до `announcement.property.type`, `announcement.agent` тощо без include.

#### **Рішення:**
```typescript
const announcement = await prisma.propertyAnnouncement.findUnique({
  where: { id },
  include: {
    property: {
      include: {
        type: true,
        category: true,
        photos: true
      }
    },
    agent: true,
    agency: true,
    currency: true
  }
});
```

### 12.3. Проблема: Поле `announcement.currency` не існує

#### **Опис проблеми:**
Код намагається звертатися до `announcement.currency` без include.

#### **Рішення:**
```typescript
const announcement = await prisma.propertyAnnouncement.findUnique({
  where: { id },
  include: {
    currency: true  // Завантажує Currency
  }
});
```

## 13. Best Practices та рекомендації

### 13.1. Продуктивність нормалізованої схеми
- **Ефективне використання `include`** для завантаження зв'язаних об'єктів
- **Композитні індекси** для популярних комбінацій фільтрів (type_id, category_id)
- **Full-Text Search** для швидкого пошуку по тексту
- **Partitioning** для великих таблиць (перегляди, історія)
- **Materialized Views** для складних аналітичних запитів
- **Batch-операції** для масового імпорту/експорту даних
- **Кешування** популярних запитів через Redis
- **Оптимізація JOIN'ів** через правильне використання include

### 12.2. Безпека
- **Двофакторна аутентифікація** для адміністраторів та агентів
- **Шифрування чутливих даних** (email, телефони) на рівні БД
- **Валідація файлів** з обмеженнями розміру та типу
- **IP allowlist** для адмін-панелі
- **Регулярний аудит прав доступу**
- **Аудит-лог** всіх змін в системі

### 12.3. Масштабованість
- **Автоматичне очищення** старих даних
- **Архівування** неактуальних оголошень
- **Versioned migrations** через Prisma Migrate
- **Моніторинг** через Prometheus/Grafana
- **Горизонтальне масштабування** через read-replicas

### 12.4. Гнучкість
- **Система тегів** для додаткової класифікації
- **Локалізація** для підтримки мультимовності
- **Гнучкі фільтри** з можливістю збереження
- **Розширювана система побутової техніки**

### 12.5. Загальні принципи
- **Всі паролі — лише у вигляді хешу**
- **Валідація всіх вхідних даних**
- **Регулярне тестування резервного копіювання**
- **Використання транзакцій для критичних операцій**
- **Використання prepared statements (ORM)**
- **Використання геоіндексів для пошуку по карті**
- **Логування всіх змін і дій користувачів**
- **Розмежування прав доступу (RBAC)**
- **Використання CDN для фото**
- **Використання staging для тестування міграцій**

---

Документація складена з урахуванням кращих практик, вимог безпеки, масштабованості та зручності для розробників і адміністраторів. Архітектура підтримує високі навантаження, забезпечує безпеку даних та дозволяє легко розширювати функціональність.
