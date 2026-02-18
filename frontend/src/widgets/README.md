# Віджети

[![Widgets](https://img.shields.io/badge/Widgets-Complex-green.svg)](https://github.com/your-username/rieltor-says)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)

> Складні UI блоки, що складаються з функцій та сутностей (наприклад, Header, Sidebar, ListingCard) для фронтенд проекту Rieltor Says.

## 📁 Структура

```
widgets/
├── layout/              # Layout віджети
│   ├── Header/         # Заголовок додатку
│   ├── Sidebar/        # Навігаційна панель
│   └── Footer/         # Підвал додатку
├── navigation/          # Навігаційні віджети
│   ├── Navigation/     # Основна навігація
│   ├── Breadcrumbs/    # Навігація хлібними крихтами
│   └── Pagination/     # Елементи керування пагінацією
├── content/            # Контентні віджети
│   ├── ListingCard/    # Картка оголошення нерухомості
│   ├── SearchForm/     # Віджет форми пошуку
│   └── FilterPanel/    # Віджет панелі фільтрів
└── feedback/           # Віджети зворотного зв'язку
    ├── LoadingSpinner/ # Індикатор завантаження
    ├── ErrorBoundary/  # Обробка помилок
    └── Notification/   # Система сповіщень
```

## 🎯 Призначення

Ця директорія містить складні UI віджети, які поєднують кілька функцій та сутностей:

### 🧩 Характеристики віджетів

- **Складна композиція** - Кілька функцій та сутностей
- **Перевикористовувані блоки** - Використовуються на різних сторінках
- **Бізнес логіка** - Містить функціональність специфічну для бізнесу
- **Управління станом** - Внутрішній стан та потік даних

## 📋 Категорії віджетів

### Layout віджети (`layout/`)

- **Header** - Заголовок додатку з навігацією
- **Sidebar** - Навігаційна панель з меню
- **Footer** - Підвал додатку з посиланнями
- **Layout** - Контейнери макету сторінки

### Навігаційні віджети (`navigation/`)

- **Navigation** - Основне навігаційне меню
- **Breadcrumbs** - Навігація хлібними крихтами
- **Pagination** - Елементи керування навігацією сторінок
- **Tabs** - Компоненти навігації вкладок

### Контентні віджети (`content/`)

- **ListingCard** - Відображення оголошення нерухомості
- **SearchForm** - Розширена функціональність пошуку
- **FilterPanel** - Елементи керування фільтрами та сортуванням
- **Gallery** - Відображення галереї зображень

### Віджети зворотного зв'язку (`feedback/`)

- **LoadingSpinner** - Індикатор стану завантаження
- **ErrorBoundary** - Компонент обробки помилок
- **Notification** - Система сповіщень користувача
- **Modal** - Компоненти модальних діалогів

## 🚀 Використання

### Імпорт віджетів

```typescript
import { Header, Sidebar, ListingCard } from '@/widgets';
```

### Використання Layout віджетів

```typescript
import { Header } from '@/widgets/layout/Header';

const AppLayout = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        {/* Контент сторінки */}
      </main>
      <Sidebar />
    </div>
  );
};
```

### Використання контентних віджетів

```typescript
import { ListingCard } from '@/widgets/content/ListingCard';

const PropertyList = ({ properties }) => {
  return (
    <div className="property-grid">
      {properties.map(property => (
        <ListingCard key={property.id} property={property} />
      ))}
    </div>
  );
};
```

### Використання навігаційних віджетів

```typescript
import { Navigation } from '@/widgets/navigation/Navigation';

const MainNavigation = () => {
  return (
    <Navigation
      items={[
        { label: 'Головна', href: '/' },
        { label: 'Нерухомість', href: '/properties' },
        { label: 'Про нас', href: '/about' }
      ]}
    />
  );
};
```

## 📝 Настанови для розробки

### Структура віджета

```typescript
// widgets/content/ListingCard/ListingCard.tsx
import React from 'react';
import { Property } from '@/entities/Property';
import { PropertyImage } from '@/features/PropertyImage';
import { PropertyDetails } from '@/features/PropertyDetails';

interface ListingCardProps {
  property: Property;
  onFavorite?: (id: string) => void;
  onView?: (id: string) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  property,
  onFavorite,
  onView
}) => {
  return (
    <div className="listing-card">
      <PropertyImage property={property} />
      <PropertyDetails property={property} />
      <div className="listing-card-actions">
        <button onClick={() => onFavorite?.(property.id)}>
          Улюблене
        </button>
        <button onClick={() => onView?.(property.id)}>
          Переглянути деталі
        </button>
      </div>
    </div>
  );
};
```

### Композиція віджетів

```typescript
// widgets/layout/Header/Header.tsx
import { Navigation } from '@/widgets/navigation/Navigation';
import { SearchForm } from '@/widgets/content/SearchForm';
import { UserMenu } from '@/features/UserMenu';

export const Header = () => {
  return (
    <header className="app-header">
      <div className="header-brand">
        <Logo />
      </div>
      <div className="header-navigation">
        <Navigation />
      </div>
      <div className="header-search">
        <SearchForm />
      </div>
      <div className="header-user">
        <UserMenu />
      </div>
    </header>
  );
};
```

### Управління станом

```typescript
// widgets/content/SearchForm/SearchForm.tsx
import { useState } from 'react';
import { useSearch } from '@/features/search';

export const SearchForm = () => {
  const [query, setQuery] = useState('');
  const { search, isLoading } = useSearch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Пошук нерухомості..."
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Пошук...' : 'Знайти'}
      </button>
    </form>
  );
};
```

## 🧪 Тестування

### Тестування віджетів

```typescript
// widgets/content/ListingCard/ListingCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ListingCard } from './ListingCard';

const mockProperty = {
  id: '1',
  title: 'Квартира в центрі',
  price: 50000,
  location: 'Київ, центр'
};

describe('ListingCard', () => {
  it('відображає інформацію про нерухомість', () => {
    render(<ListingCard property={mockProperty} />);
    
    expect(screen.getByText('Квартира в центрі')).toBeInTheDocument();
    expect(screen.getByText('50000')).toBeInTheDocument();
    expect(screen.getByText('Київ, центр')).toBeInTheDocument();
  });

  it('викликає onView при натисканні кнопки перегляду', () => {
    const onView = jest.fn();
    render(<ListingCard property={mockProperty} onView={onView} />);
    
    fireEvent.click(screen.getByText('Переглянути деталі'));
    expect(onView).toHaveBeenCalledWith('1');
  });
});
```

## 📋 Якість коду

### Стандарти віджетів

- **Композиція** - Поєднання features та entities
- **Перевикористання** - Використання в різних контекстах
- **Бізнес логіка** - Специфічна функціональність
- **Управління станом** - Внутрішній стан та дані

### Найкращі практики

- **Розділення відповідальності** - Чіткі межі функціональності
- **Композиція замість наслідування** - Гнучкість та перевикористання
- **Типобезпека** - Правильні TypeScript типи
- **Доступність** - ARIA лейбли та навігація

## 🤝 Внесок

### Процес розробки віджетів

1. **Створення feature branch** - `feature/widget-name`
2. **Композиція з features** - Використання існуючих features
3. **Додавання тестів** - Unit та integration тести
4. **Документація** - Приклади використання

### Чек-лист перевірки

- [ ] **Композиція** - Правильне поєднання features та entities
- [ ] **Перевикористання** - Можна використовувати в різних контекстах
- [ ] **Бізнес логіка** - Специфічна функціональність реалізована
- [ ] **Типобезпека** - Правильні TypeScript типи
- [ ] **Доступність** - Відповідає стандартам доступності

## 📄 Ліцензія

Ця документація є частиною проекту Rieltor Says та дотримується тих же ліцензійних умов.

## 🆘 Підтримка

- **Проблеми віджетів**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Frontend документація**: [frontend/README.md](../../README.md)
- **React документація**: [React Docs](https://reactjs.org/docs/)

---

**Створені з ❤️ для команди фронтенд Rieltor Says**
