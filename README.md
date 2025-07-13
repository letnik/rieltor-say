# Rieltor Says

Платформа для ріелторів: сучасна дошка оголошень з унікальними можливостями модерації, об'єднання об'єктів та вибору ріелтора.

## Технологічний стек
- Next.js (React, App Router)
- TypeScript
- Tailwind CSS
- ESLint + Prettier

## Структура папок
```
frontend/
  ├─ src/
  │   ├─ app/                # Next.js App Router (сторінки, layout, loading, error)
  │   ├─ components/         # Універсальні UI-компоненти
  │   ├─ features/           # Фічі (логіка, що складається з кількох компонентів)
  │   ├─ entities/           # Базові сутності (User, Listing, Realtor)
  │   ├─ shared/             # Спільні утиліти, хелпери, типи
  │   ├─ widgets/            # Складніші блоки (Header, Sidebar)
  │   └─ styles/             # Глобальні стилі, змінні
  ├─ public/                 # Статичні файли
  ├─ tailwind.config.js
  ├─ postcss.config.mjs
  ├─ .prettierrc
  ├─ .prettierignore
  ├─ eslint.config.mjs
  └─ ...
```

## Як запустити проект
1. Перейдіть у папку frontend:
   ```sh
   cd frontend
   ```
2. Встановіть залежності:
   ```sh
   npm install
   ```
3. Запустіть dev-сервер:
   ```sh
   npm run dev
   ```
4. Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

---

## План розробки
Детальний план — у файлі `_tmp/development_plan.md`. 