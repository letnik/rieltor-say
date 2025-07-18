# Widgets

[![Widgets](https://img.shields.io/badge/Widgets-Complex-green.svg)](https://github.com/your-username/rieltor-says)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)

> Complex UI blocks composed of features and entities (e.g., Header, Sidebar, ListingCard) for the Rieltor Says frontend project.

## 📁 Structure

```
widgets/
├── layout/              # Layout widgets
│   ├── Header/         # Application header
│   ├── Sidebar/        # Navigation sidebar
│   └── Footer/         # Application footer
├── navigation/          # Navigation widgets
│   ├── Navigation/     # Main navigation
│   ├── Breadcrumbs/    # Breadcrumb navigation
│   └── Pagination/     # Pagination controls
├── content/            # Content widgets
│   ├── ListingCard/    # Property listing card
│   ├── SearchForm/     # Search form widget
│   └── FilterPanel/    # Filter panel widget
└── feedback/           # Feedback widgets
    ├── LoadingSpinner/ # Loading indicator
    ├── ErrorBoundary/  # Error handling
    └── Notification/   # Notification system
```

## 🎯 Purpose

This directory contains complex UI widgets that combine multiple features and entities:

### 🧩 Widget Characteristics

- **Complex composition** - Multiple features and entities
- **Reusable blocks** - Used across different pages
- **Business logic** - Contains business-specific functionality
- **State management** - Internal state and data flow

## 📋 Widget Categories

### Layout Widgets (`layout/`)

- **Header** - Application header with navigation
- **Sidebar** - Navigation sidebar with menu
- **Footer** - Application footer with links
- **Layout** - Page layout containers

### Navigation Widgets (`navigation/`)

- **Navigation** - Main navigation menu
- **Breadcrumbs** - Breadcrumb navigation
- **Pagination** - Page navigation controls
- **Tabs** - Tab navigation components

### Content Widgets (`content/`)

- **ListingCard** - Property listing display
- **SearchForm** - Advanced search functionality
- **FilterPanel** - Filter and sorting controls
- **Gallery** - Image gallery display

### Feedback Widgets (`feedback/`)

- **LoadingSpinner** - Loading state indicator
- **ErrorBoundary** - Error handling component
- **Notification** - User notification system
- **Modal** - Modal dialog components

## 🚀 Usage

### Importing Widgets

```typescript
import { Header, Sidebar, ListingCard } from '@/widgets';
```

### Using Layout Widgets

```typescript
import { Header } from '@/widgets/layout/Header';

const AppLayout = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        {/* Page content */}
      </main>
      <Sidebar />
    </div>
  );
};
```

### Using Content Widgets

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

### Using Navigation Widgets

```typescript
import { Navigation } from '@/widgets/navigation/Navigation';

const MainNavigation = () => {
  return (
    <Navigation
      items={[
        { label: 'Home', href: '/' },
        { label: 'Properties', href: '/properties' },
        { label: 'About', href: '/about' }
      ]}
    />
  );
};
```

## 📝 Development Guidelines

### Widget Structure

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
          Favorite
        </button>
        <button onClick={() => onView?.(property.id)}>
          View Details
        </button>
      </div>
    </div>
  );
};
```

### Widget Composition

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

### State Management

```typescript
// widgets/content/SearchForm/SearchForm.tsx
import { useState } from 'react';
import { useSearch } from '@/features/search/useSearch';

export const SearchForm = () => {
  const [filters, setFilters] = useState({});
  const { search, isLoading } = useSearch();

  const handleSubmit = (formData) => {
    setFilters(formData);
    search(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
};
```

## 🧪 Testing

### Widget Testing

```typescript
// widgets/content/ListingCard/ListingCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ListingCard } from './ListingCard';

const mockProperty = {
  id: '1',
  title: 'Beautiful House',
  price: 250000,
  location: 'Kyiv, Ukraine'
};

describe('ListingCard', () => {
  it('renders property information', () => {
    render(<ListingCard property={mockProperty} />);
    expect(screen.getByText('Beautiful House')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
  });

  it('calls onView when view button is clicked', () => {
    const onView = jest.fn();
    render(<ListingCard property={mockProperty} onView={onView} />);

    fireEvent.click(screen.getByText('View Details'));
    expect(onView).toHaveBeenCalledWith('1');
  });
});
```

### Integration Testing

```typescript
// widgets/layout/Header/Header.test.tsx
import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
  it('renders navigation and search form', () => {
    render(<Header />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('search')).toBeInTheDocument();
  });
});
```

## 📋 Code Quality

### Widget Standards

- **Composition over inheritance** - Use composition patterns
- **Single responsibility** - Each widget has one clear purpose
- **Props interface** - Clear and documented props
- **Error boundaries** - Proper error handling

### Performance Considerations

- **Memoization** - Use React.memo for expensive widgets
- **Lazy loading** - Load widgets on demand
- **Bundle splitting** - Separate widget bundles
- **Image optimization** - Optimize images in widgets

### Accessibility

- **Semantic HTML** - Proper HTML structure
- **ARIA labels** - Accessibility attributes
- **Keyboard navigation** - Full keyboard support
- **Screen reader** - Screen reader compatibility

## 🤝 Contributing

### Widget Development Process

1. **Create widget directory** - `widgets/category/WidgetName/`
2. **Add component file** - `WidgetName.tsx`
3. **Add test file** - `WidgetName.test.tsx`
4. **Add index file** - `index.ts`
5. **Update documentation** - Clear usage examples

### Review Checklist

- [ ] **Composition** - Uses features and entities properly
- [ ] **Props interface** - Clear and documented
- [ ] **Error handling** - Proper error boundaries
- [ ] **Accessibility** - Meets accessibility standards
- [ ] **Performance** - Optimized for production
- [ ] **Testing** - Comprehensive test coverage

## 📄 License

This documentation is part of the Rieltor Says project and follows the same licensing terms.

## 🆘 Support

- **Widget Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **React Documentation**: [React Docs](https://reactjs.org/docs/)
- **TypeScript Documentation**: [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ for the Rieltor Says frontend team**
