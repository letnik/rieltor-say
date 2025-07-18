# Shared Utilities

[![Shared](https://img.shields.io/badge/Shared-Utilities-green.svg)](https://github.com/your-username/rieltor-says)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)

> Shared utilities, helpers, constants, and types used across different parts of the Rieltor Says frontend project.

## 📁 Structure

```
shared/
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
├── constants/       # Application constants
├── hooks/           # Custom React hooks
├── ui/              # Reusable UI components
└── helpers/         # Helper functions
```

## 🎯 Purpose

This directory contains shared resources that are used across multiple components and features in the frontend application:

### 🔧 Core Utilities

- **Type definitions** - TypeScript interfaces and types
- **Utility functions** - Common helper functions
- **Constants** - Application-wide constants
- **Custom hooks** - Reusable React hooks
- **UI components** - Shared UI elements

## 📋 Components

### Types (`types/`)

- **API types** - Backend API response types
- **Component types** - React component prop types
- **State types** - Application state types
- **Utility types** - Generic utility types

### Utils (`utils/`)

- **Formatting functions** - Date, number, text formatting
- **Validation functions** - Input validation utilities
- **Transformation functions** - Data transformation helpers
- **Calculation functions** - Mathematical and business logic

### Constants (`constants/`)

- **API endpoints** - Backend API URLs
- **Application settings** - App configuration
- **UI constants** - Design system constants
- **Business rules** - Domain-specific constants

### Hooks (`hooks/`)

- **Custom hooks** - Reusable React hooks
- **State management** - Local state hooks
- **API hooks** - Data fetching hooks
- **Utility hooks** - Common functionality hooks

### UI (`ui/`)

- **Basic components** - Button, Input, Modal, etc.
- **Layout components** - Container, Grid, Flex, etc.
- **Feedback components** - Loading, Error, Success, etc.
- **Form components** - Form elements and validation

## 🚀 Usage

### Importing Types

```typescript
import { User, Property, SearchFilters } from '@/shared/types';
```

### Using Utilities

```typescript
import { formatDate, validateEmail, calculatePrice } from '@/shared/utils';
```

### Using Constants

```typescript
import { API_ENDPOINTS, APP_CONFIG, UI_CONSTANTS } from '@/shared/constants';
```

### Using Hooks

```typescript
import { useLocalStorage, useApiCall, useDebounce } from '@/shared/hooks';
```

### Using UI Components

```typescript
import { Button, Input, LoadingSpinner } from '@/shared/ui';
```

## 📝 Development Guidelines

### Adding New Types

1. **Create type file** - `types/newType.ts`
2. **Export from index** - `types/index.ts`
3. **Document usage** - Add JSDoc comments
4. **Test with components** - Verify type usage

### Adding New Utils

1. **Create utility file** - `utils/newUtil.ts`
2. **Add tests** - Unit tests for utilities
3. **Document parameters** - Clear parameter documentation
4. **Export from index** - `utils/index.ts`

### Adding New Constants

1. **Group by category** - API, UI, Business, etc.
2. **Use descriptive names** - Clear and meaningful
3. **Add comments** - Explain purpose and usage
4. **Type safety** - Use TypeScript for constants

### Adding New Hooks

1. **Follow React patterns** - Use standard hook patterns
2. **Add dependencies** - Proper dependency arrays
3. **Handle errors** - Error handling and cleanup
4. **Test thoroughly** - Hook testing with React Testing Library

### Adding New UI Components

1. **Follow design system** - Consistent styling
2. **Add TypeScript** - Proper prop types
3. **Include accessibility** - ARIA labels and roles
4. **Add stories** - Storybook stories for components

## 🧪 Testing

### Testing Utilities

```typescript
// utils/formatDate.test.ts
import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('15.01.2024');
  });
});
```

### Testing Hooks

```typescript
// hooks/useLocalStorage.test.ts
import { renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  it('stores and retrieves values', () => {
    const { result } = renderHook(() => useLocalStorage('test', 'default'));
    expect(result.current[0]).toBe('default');
  });
});
```

### Testing UI Components

```typescript
// ui/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

## 📋 Code Quality

### TypeScript Standards

- **Strict mode** - Enable all strict TypeScript options
- **Proper typing** - Avoid `any` type usage
- **Interface over type** - Prefer interfaces for objects
- **Generic types** - Use generics for reusable types

### Performance Considerations

- **Memoization** - Use React.memo for expensive components
- **Lazy loading** - Import utilities on demand
- **Bundle size** - Keep utilities lightweight
- **Tree shaking** - Enable proper tree shaking

### Accessibility

- **ARIA labels** - Proper accessibility attributes
- **Keyboard navigation** - Support keyboard interactions
- **Screen readers** - Test with screen readers
- **Color contrast** - Meet WCAG guidelines

## 🤝 Contributing

### Development Process

1. **Create feature branch** - `feature/shared-utility-name`
2. **Add comprehensive tests** - Unit and integration tests
3. **Update documentation** - Clear usage examples
4. **Follow naming conventions** - Consistent naming patterns

### Review Checklist

- [ ] **TypeScript compliance** - No type errors
- [ ] **Test coverage** - Adequate test coverage
- [ ] **Documentation** - Clear usage documentation
- [ ] **Performance** - No performance regressions
- [ ] **Accessibility** - Meets accessibility standards

## 📄 License

This documentation is part of the Rieltor Says project and follows the same licensing terms.

## 🆘 Support

- **Shared Utilities Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Frontend Documentation**: [frontend/README.md](../../README.md)
- **TypeScript Documentation**: [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ for the Rieltor Says frontend team**
