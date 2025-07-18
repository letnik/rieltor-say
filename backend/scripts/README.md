# Backend Scripts

Ця папка містить скрипти для роботи з backend та базою даних.

## Скрипти:

### 🗄️ База даних:
- `create-db.js` - Створення тестової бази даних
- `verify-data.ts` - Перевірка тестових даних

### 🔧 Діагностика та виправлення:
- `check-schema.ts` - Перевірка відповідності схеми БД
- `check-foreign-keys.cjs` - Перевірка зовнішніх ключів
- `fix-ids.cjs` - Базове виправлення ID
- `fix-ids-improved.cjs` - Покращене виправлення ID
- `fix-remaining-ids.cjs` - Виправлення залишкових ID

## Використання:

```bash
# Створення БД
cd backend/scripts && node create-db.js

# Перевірка даних
cd backend/scripts && npx tsx verify-data.ts

# Перевірка схеми
cd backend/scripts && npx tsx check-schema.ts

# Виправлення ID
cd backend/scripts && node fix-ids-improved.cjs
```

## Примітки:
- Скрипти ізольовані в окремій папці
- Використовуються для діагностики та тестування
- Не впливають на основний код backend 