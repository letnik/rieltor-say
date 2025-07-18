# 📰 NEWSPAPER: Ролі, Зв'язки схеми та логіка БД

## 🏗️ АРХІТЕКТУРА БАЗИ ДАНИХ

### 📊 Огляд схеми
Проект використовує **SQLite** з **Prisma ORM** для управління нерухомістю та ріелторськими послугами.

---

## 👥 СИСТЕМА РОЛЕЙ

### 1. **User (Користувач)** - Центральна модель
```sql
role: String // "user" | "agent" | "admin"
```

#### Ролі користувачів:
- **`user`** - Звичайний користувач
  - Переглядає оголошення
  - Додає в улюблені
  - Залишає відгуки
  - Налаштовує фільтри

- **`agent`** - Ріелтор
  - Створює оголошення
  - Управляє своїми оголошеннями
  - Має рейтинг та відгуки
  - Може бути в агентстві

- **`admin`** - Адміністратор
  - Повний доступ до системи
  - Управляє користувачами
  - Модерація контенту
  - Аудит логування

#### Ключові поля User:
- `rating` - рейтинг ріелтора (0-5)
- `agencyId` - зв'язок з агентством
- `verified` - верифікація користувача
- `twoFactorEnabled` - двофакторна аутентифікація

---

## 🔗 ЗВ'ЯЗКИ МІЖ МОДЕЛЯМИ

### 1. **User ↔ Agency** (Many-to-One)
```sql
User.agencyId → Agency.id
```
- Користувач може належати до одного агентства
- Агентство може мати багатьох ріелторів

### 2. **User ↔ Property** (One-to-Many)
```sql
User.id → Property.createdById
User.id → Property.updatedById
```
- Користувач може створити багато нерухомості
- Відстеження хто створив/оновлював

### 3. **Property ↔ PropertyAnnouncement** (One-to-Many)
```sql
Property.id → PropertyAnnouncement.propertyId
```
- Одна нерухомість може мати багато оголошень
- Різні типи оголошень (продаж/оренда)

### 4. **User ↔ PropertyAnnouncement** (One-to-Many)
```sql
User.id → PropertyAnnouncement.agentId
```
- Ріелтор може створити багато оголошень
- Зв'язок через агентство

---

## 🏢 АГЕНТСТВА ТА РІЕЛТОРИ

### Agency (Агентство)
```sql
- name, logo, phone, email
- rating, verified
- website, address
```

**Логіка:**
- Агентство може мати багатьох ріелторів
- Рейтинг агентства формується з рейтингів ріелторів
- Верифікація агентства впливає на довіру

### User-Agent Relationship
```sql
User.agencyId → Agency.id
User.role = "agent" // для ріелторів
```

---

## 🏠 НЕРУХОМІСТЬ ТА ОГОЛОШЕННЯ

### Property (Нерухомість)
**Ключові характеристики:**
- `type` - тип нерухомості
- `subtype` - підтип
- `status` - статус (active/inactive)
- `price` + `currencyId` - ціна в валюті
- `areaTotal`, `areaLiving`, `areaKitchen` - площі
- `rooms`, `floor`, `totalFloors` - кімнати та поверхи

### PropertyAnnouncement (Оголошення)
**Типи оголошень:**
- `type: "sale"` - продаж
- `type: "rent"` - оренда

**Статистика:**
- `viewsCount` - кількість переглядів
- `favoritesCount` - кількість улюблених
- `commentsCount` - кількість коментарів

---

## 💰 ВАЛЮТНА СИСТЕМА

### Currency (Валюта)
```sql
- code: "USD", "EUR", "UAH"
- symbol: "$", "€", "₴"
- rateToUsd: конверсія в долар
```

### CurrencyRate (Курси валют)
```sql
- currencyId → Currency.id
- rateToUsd: актуальний курс
- date: дата курсу
```

**Логіка:**
- Всі ціни зберігаються в оригінальній валюті
- Конвертація відбувається через курси
- Історія змін курсів

---

## 📸 МЕДІА ТА ФОТО

### PropertyPhoto (Фото нерухомості)
```sql
- propertyId → Property.id
- url, position, isMain
- fileSize, mimeType, width, height
```

**Логіка:**
- Кожна нерухомість може мати багато фото
- `isMain` - головне фото
- `position` - порядок відображення

---

## 🏷️ КАТЕГОРИЗАЦІЯ ТА ТЕГИ

### PropertyCategory ↔ PropertyType
```sql
PropertyCategory.id → PropertyType.categoryId
```

### Tag System
```sql
Tag.id → PropertyTag.tagId
Property.id → PropertyTag.propertyId
```

**Логіка:**
- Гнучка система тегів
- Категорії для структуризації
- Кольорове кодування тегів

---

## 🗺️ ГЕОГРАФІЯ

### City ↔ District
```sql
City.id → District.cityId
```

**Мультимовність:**
- `nameUk`, `nameEn`, `nameRu`
- Координати для районів
- Часові зони для міст

---

## ❤️ ВЗАЄМОДІЯ КОРИСТУВАЧІВ

### Favorite (Улюблені)
```sql
User.id → Favorite.userId
Property.id → Favorite.propertyId
```

### Review (Відгуки)
```sql
User.id → Review.userId (опціонально)
Property.id → Review.propertyId
```

**Логіка:**
- Анонімні відгуки можливі
- Рейтинг 1-5 зір
- Фото користувача в відгуку

---

## 🔍 ПОШУК ТА ФІЛЬТРИ

### UserFilter (Збережені фільтри)
```sql
User.id → UserFilter.userId
filterData: JSON string
```

**Логіка:**
- Користувачі зберігають фільтри
- `isDefault` - фільтр за замовчуванням
- JSON з параметрами пошуку

---

## 📊 АНАЛІТИКА ТА ВІДСТЕЖЕННЯ

### PropertyView (Перегляди)
```sql
Property.id → PropertyView.propertyId
User.id → PropertyView.userId (опціонально)
```

**Відстеження:**
- IP адреса, User Agent
- Час перегляду
- Сесія користувача

### PropertyHistory (Історія цін)
```sql
Property.id → PropertyHistory.propertyId
Currency.id → PropertyHistory.currencyId
```

**Логіка:**
- Відстеження змін цін
- Причина зміни ціни
- Хто змінив ціну

---

## 🔒 БЕЗПЕКА ТА АУДИТ

### UserSession (Сесії користувачів)
```sql
User.id → UserSession.userId
```

**Безпека:**
- `sessionToken` - унікальний токен
- `expiresAt` - термін дії
- `isActive` - активність сесії

### AuditLog (Аудит)
```sql
User.id → AuditLog.userId (опціонально)
```

**Відстеження:**
- `tableName`, `recordId` - що змінилося
- `action` - тип дії (CREATE, UPDATE, DELETE)
- `oldValues`, `newValues` - зміни
- IP адреса, User Agent

### SystemLog (Системні логи)
```sql
- level: "INFO", "WARN", "ERROR"
- message: повідомлення
- context: додатковий контекст
```

---

## 🏗️ ДОДАТКОВІ МОДЕЛІ

### PropertyFeature (Характеристики)
```sql
Property.id → PropertyFeature.propertyId (1:1)
```

**Характеристики:**
- `condition` - стан нерухомості
- `furniture` - меблі
- `heating` - опалення
- `multimedia` - медіа система
- `bathroom` - санвузол
- `repairStatus` - стан ремонту
- `security` - безпека

### Amenity ↔ PropertyAmenity
```sql
Amenity.id → PropertyAmenity.amenityId
Property.id → PropertyAmenity.propertyId
```

**Зручності:**
- Категорії зручностей
- Іконки та описи
- Зв'язок з нерухомістю

### Appliance ↔ PropertyAppliance
```sql
Appliance.id → PropertyAppliance.applianceId
Property.id → PropertyAppliance.propertyId
```

**Техніка:**
- Категорії техніки
- Стан техніки
- Нотатки

### PropertyNearby (Навколо)
```sql
Property.id → PropertyNearby.propertyId
```

**Об'єкти поблизу:**
- Тип об'єкта (транспорт, магазин, школа)
- Назва та відстань
- Координати

---

## 🔄 ЛОГІКА РОБОТИ СИСТЕМИ

### 1. **Створення оголошення:**
1. User (agent) створює Property
2. Створюється PropertyAnnouncement
3. Додаються PropertyPhoto
4. Заповнюються PropertyFeature
5. Додаються Amenity та Appliance
6. Створюються PropertyNearby

### 2. **Пошук нерухомості:**
1. Користувач встановлює фільтри
2. Система шукає по Property + PropertyAnnouncement
3. Фільтрація по ціні, району, характеристикам
4. Сортування за релевантністю
5. Збереження фільтра в UserFilter

### 3. **Перегляд оголошення:**
1. Створюється PropertyView
2. Збільшується viewsCount
3. Показуються схожі оголошення
4. Можливість додати в Favorite

### 4. **Рейтингова система:**
1. Користувачі залишають Review
2. Розраховується середній рейтинг
3. Оновлюється User.rating
4. Впливає на рейтинг Agency

### 5. **Аудит та безпека:**
1. Всі дії логуються в AuditLog
2. Сесії користувачів в UserSession
3. Системні події в SystemLog
4. Верифікація користувачів

---

## 📈 ОПТИМІЗАЦІЯ ТА ІНДЕКСИ

### Ключові індекси:
```sql
- User.email (унікальний)
- Property.status, Property.type
- PropertyAnnouncement.status, PropertyAnnouncement.type
- PropertyView.propertyId, PropertyView.viewedAt
- Favorite.userId, Favorite.propertyId (унікальний)
- UserFilter.userId
```

### Пагінація:
- Всі списки підтримують пагінацію
- Ліміт на кількість записів
- Сортування за різними критеріями

---

## 🎯 ВИСНОВКИ

### Сильні сторони архітектури:
1. **Гнучкість** - багато ролей та зв'язків
2. **Масштабованість** - підтримка багатьох користувачів
3. **Безпека** - повний аудит та сесії
4. **Аналітика** - відстеження всіх дій
5. **Мультимовність** - підтримка різних мов
6. **Валютна система** - гнучка робота з валютами

### Рекомендації для розвитку:
1. Додати кешування для популярних запитів
2. Реалізувати повнотекстовий пошук
3. Додати геолокацію для точного пошуку
4. Реалізувати push-повідомлення
5. Додати чат між користувачами та ріелторами 