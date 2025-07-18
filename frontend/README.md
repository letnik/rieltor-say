# Rieltor Says - Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![Jest](https://img.shields.io/badge/Jest-Testing-orange.svg)](https://jestjs.io/)
[![ESLint](https://img.shields.io/badge/ESLint-Linting-red.svg)](https://eslint.org/)

> Сучасний фронтенд-додаток для платформи ріелторів, побудований на Next.js 15 з TypeScript та Tailwind CSS.

## ✨ Можливості

- 🏠 **Управління нерухомістю** - Перегляд, пошук та управління оголошеннями
- 🔍 **Розширений пошук** - Фільтри, геолокація, збережені запити
- 👤 **Аутентифікація користувачів** - Безпечний вхід/реєстрація з JWT
- 💬 **Повідомлення в реальному часі** - Внутрішня система комунікації
- 📱 **Адаптивний дизайн** - Mobile-first підхід
- 🎨 **Сучасний UI/UX** - Чистий, інтуїтивний інтерфейс
- ⚡ **Оптимізована продуктивність** - Швидке завантаження та плавні взаємодії

## 🚀 Швидкий старт

### Вимоги
- Node.js 20+
- npm 8+

### Встановлення
```bash
# Встановлення залежностей
npm install

# Запуск сервера розробки
npm run dev
```

Додаток буде доступний за адресою http://localhost:3000

## 🛠️ Технологічний стек

### Основні технології
- **Framework**: Next.js 15 (App Router)
- **Мова**: TypeScript 5.0
- **Стилізація**: Tailwind CSS v4
- **Управління станом**: React Context API
- **Тестування**: Jest + React Testing Library

### Інструменти розробки
- **Лінтер**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged
- **Збірка**: Next.js built-in bundler
- **Менеджер пакетів**: npm

## 📁 Структура проекту (Feature-Sliced Design)

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Кореневий layout
│   ├── page.tsx         # Головна сторінка
│   └── globals.css      # Глобальні стилі
├── shared/              # Спільні ресурси
│   ├── types/           # TypeScript типи
│   ├── ui/              # Перевикористовувані UI компоненти
│   ├── hooks/           # Кастомні React хуки
│   ├── utils/           # Утилітарні функції
│   └── constants/       # Константи додатку
├── entities/            # Бізнес-сутності
│   ├── Property/        # Компоненти нерухомості
│   ├── User/            # Компоненти користувачів
│   └── Listing/         # Компоненти оголошень
├── features/            # Бізнес-функції
│   ├── auth/            # Аутентифікація
│   ├── search/          # Функціональність пошуку
│   └── favorites/       # Управління улюбленими
├── widgets/             # Складні UI блоки
│   ├── layout/          # Layout компоненти
│   └── navigation/      # Навігаційні компоненти
├── contexts/            # React Context провайдери
└── styles/              # Додаткові стилі
```

## 🧪 Тестування

### Структура тестів
- **Unit/Integration тести**: Розташовані поруч з компонентами (`Component.test.tsx`)
- **Тестові файли**: `frontend/src/Component.test.tsx` або `frontend/src/Component/__tests__/Component.test.tsx`

### Запуск тестів
```bash
# Запуск всіх тестів
npm test

# Запуск тестів у режимі watch
npm run test:watch

# Запуск тестів з покриттям
npm run test:coverage

# Запуск тестів для конкретного файлу
npm test -- Component.test.tsx
```

### Приклади тестів
```tsx
// Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('рендериться правильно', () => {
    render(<Button>Натисни мене</Button>);
    expect(screen.getByText('Натисни мене')).toBeInTheDocument();
  });
});
```

## 📝 Логування

### Структура логів
- **Frontend логи**: `frontend/logs/` (ui.log, errors.log, тощо)
- **Рівні логів**: ERROR, WARN, INFO, DEBUG
- **Браузер**: Логи в консоль
- **SSR**: Логи в файли

### Використання
```tsx
import { logFrontend } from '@/shared/logger';

// Логування UI подій
logFrontend('info', 'ui', 'Компонент змонтовано');

// Логування помилок
logFrontend('error', 'ui', 'Помилка компонента', { error });
```

## 🎨 Стилізація

### Tailwind CSS
- **Utility-first підхід**
- **Адаптивний дизайн** (mobile-first)
- **Кастомні компоненти** з Tailwind класами
- **Підтримка темної/світлої теми**

### Адаптивні breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## ♿ Доступність (A11y)

- **Семантичні HTML** теги
- **ARIA лейбли** та ролі
- **Підтримка навігації з клавіатури**
- **Управління фокусом**
- **Сумісність зі скрін-рідерами**
- **Відповідність контрасту кольорів**

## 🔧 Розробка

### Доступні скрипти
```bash
npm run dev              # Запуск сервера розробки
npm run build            # Збірка для production
npm run start            # Запуск production сервера
npm run lint             # Запуск ESLint
npm run lint:fix         # Виправлення помилок ESLint
npm run format           # Форматування з Prettier
npm run test             # Запуск тестів
npm run test:watch       # Запуск тестів у режимі watch
npm run test:coverage    # Запуск тестів з покриттям
```

### Якість коду
- **ESLint**: Правила якості коду
- **Prettier**: Форматування коду
- **TypeScript**: Строга перевірка типів
- **Husky**: Pre-commit хуки

### Pre-commit хуки
- Автоматичне лінтування та форматування
- Тести на змінені файли
- Блокування комітів при помилках

## 🧩 Компоненти

### Спільні UI компоненти

#### Button
```tsx
import { Button } from '@/shared/ui';

<Button variant="primary" size="lg" loading={isLoading}>
  Натисни мене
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

### Використання Context
```tsx
import { useAppContext } from '@/contexts/AppContext';

const { state, setActiveSection, addNotification } = useAppContext();
```

## 🚀 Деплой

### Vercel (Рекомендовано)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t rieltor-says-frontend .
docker run -p 3000:3000 rieltor-says-frontend
```

### Змінні середовища
```bash
# Розробка
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Rieltor Says

# Production
NEXT_PUBLIC_API_URL=https://api.rieltor-says.com
NEXT_PUBLIC_APP_NAME=Rieltor Says
```

## 🤝 Внесок

1. Форк репозиторію
2. Створення feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb config
- **Prettier**: Consistent formatting
- **Commits**: Conventional Commits

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 🆘 Support

- **Documentation**: [instruction/](../instruction/)
- **Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Chat History**: [logs/_chat_history.md](../logs/_chat_history.md)

---

**Built with ❤️ using Next.js and TypeScript**
