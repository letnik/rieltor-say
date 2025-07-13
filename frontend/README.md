# Rieltor Says - Frontend

Сучасний фронтенд-додаток для платформи ріелторів, побудований на Next.js 15 з TypeScript та Tailwind CSS.

## 🚀 Технології

- **Next.js 15** - React фреймворк з App Router
- **TypeScript** - Типізація для надійності коду
- **Tailwind CSS** - Utility-first CSS фреймворк
- **React Context API** - Управління станом
- **Jest + Testing Library** - Тестування компонентів
- **ESLint + Prettier** - Якість та форматування коду
- **Husky + lint-staged** - Pre-commit hooks

## 📁 Структура проекту (Feature-Sliced Design)

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Головний layout
│   ├── page.tsx         # Головна сторінка
│   └── globals.css      # Глобальні стилі
├── shared/              # Спільні ресурси
│   ├── types/           # TypeScript типи
│   └── ui/              # Переюзабельні UI компоненти
├── widgets/             # Складні UI блоки
│   ├── layout/          # Layout компоненти
│   └── navigation/      # Навігаційні компоненти
├── features/            # Бізнес-логіка
│   └── search/          # Функціонал пошуку
├── entities/            # Бізнес-сутності
├── contexts/            # React Context провайдери
└── styles/              # Додаткові стилі
```

## 🛠 Встановлення та запуск

### Встановлення залежностей
```bash
npm install
```

### Запуск в режимі розробки
```bash
npm run dev
```

Додаток буде доступний на http://localhost:3000

### Збірка для продакшену
```bash
npm run build
npm run start
```

## 🧪 Тестування

### Запуск тестів
```bash
npm run test
```

### Тести в watch режимі
```bash
npm run test:watch
```

### Покриття коду
```bash
npm run test:coverage
```

## 📋 Скрипти

- `npm run dev` - Запуск в режимі розробки
- `npm run build` - Збірка для продакшену
- `npm run start` - Запуск продакшен збірки
- `npm run lint` - Перевірка коду ESLint
- `npm run lint:fix` - Автоматичне виправлення ESLint помилок
- `npm run format` - Форматування коду Prettier
- `npm run test` - Запуск тестів
- `npm run test:watch` - Тести в watch режимі
- `npm run test:coverage` - Покриття коду

## 🏗 Архітектура

### State Management
Додаток використовує React Context API для управління станом:
- `AppContext` - Головний контекст з навігацією, авторизацією, пошуком
- Централізований стан з useReducer
- Типізовані actions та state

### Компоненти
- **Shared UI** - Переюзабельні компоненти (Button, LoadingSpinner, ErrorBoundary)
- **Widgets** - Складні UI блоки (Sidebar, TopBar, LayoutContent)
- **Features** - Бізнес-логіка (SearchForm)

### Типізація
Всі типи винесені в `src/shared/types/index.ts`:
- User, SearchFilters, Notification
- NavigationSection, Property
- API response types

## 🎨 Стилізація

### Tailwind CSS
- Utility-first підхід
- Responsive дизайн (mobile-first)
- Кастомні компоненти з Tailwind класами

### Адаптивність
- Mobile-first підхід
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Адаптивна навігація з mobile menu

## ♿ Доступність (A11y)

- Семантичні HTML теги
- ARIA labels та roles
- Keyboard navigation
- Focus management
- Screen reader support

## 🔧 Якість коду

### ESLint + Prettier
- Автоматичне форматування коду
- Правила якості коду
- Pre-commit hooks з Husky

### Pre-commit Hooks
- Автоматичний lint та format перед комітом
- Тести на змінених файлах
- Блокування коміту при помилках

## 🧩 Компоненти

### Shared UI Components

#### Button
```tsx
import { Button } from '@/shared/ui';

<Button variant="primary" size="lg" loading={isLoading}>
  Кнопка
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

### Context Usage

```tsx
import { useAppContext } from '@/contexts/AppContext';

const { state, setActiveSection, addNotification } = useAppContext();
```

## 📚 Розробка

### Додавання нового компонента
1. Створіть компонент у відповідній папці (shared/ui, widgets, features)
2. Додайте типи в shared/types
3. Створіть тести в __tests__
4. Експортуйте через index.ts

### Додавання нової фічі
1. Створіть папку в features/
2. Додайте компоненти та логіку
3. Оновіть типи та контекст при потребі
4. Додайте тести

## 🚀 Деплой

### Vercel (рекомендовано)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t rieltor-says-frontend .
docker run -p 3000:3000 rieltor-says-frontend
```

## 📄 Ліцензія

Цей проект є приватним і призначений для внутрішнього використання.

## 🤝 Внесок

1. Форкніть проект
2. Створіть feature branch (`git checkout -b feature/AmazingFeature`)
3. Закомітьте зміни (`git commit -m 'Add some AmazingFeature'`)
4. Запушіть branch (`git push origin feature/AmazingFeature`)
5. Відкрийте Pull Request

## 📞 Підтримка

При виникненні питань зверніться до команди розробки.
