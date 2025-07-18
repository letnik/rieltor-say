# Styles

[![Styles](https://img.shields.io/badge/Styles-Global-green.svg)](https://github.com/your-username/rieltor-says)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![CSS](https://img.shields.io/badge/CSS-Custom-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS)

> Global styles, variables, and custom CSS files for the Rieltor Says frontend project.

## 📁 Structure

```
styles/
├── globals.css          # Global CSS styles
├── variables.css        # CSS custom properties
├── components.css       # Component-specific styles
├── utilities.css        # Utility classes
└── themes/             # Theme configurations
    ├── light.css       # Light theme
    └── dark.css        # Dark theme
```

## 🎯 Purpose

This directory contains all global styling resources for the frontend application:

### 🎨 Core Styling

- **Global styles** - Base styles and resets
- **CSS variables** - Custom properties for theming
- **Component styles** - Shared component styling
- **Utility classes** - Custom utility classes
- **Theme configurations** - Light and dark themes

## 📋 Components

### Global Styles (`globals.css`)

- **CSS resets** - Normalize browser differences
- **Base typography** - Font families and sizes
- **Layout defaults** - Box-sizing and margins
- **Accessibility** - Focus states and contrast

### CSS Variables (`variables.css`)

- **Color palette** - Primary, secondary, accent colors
- **Typography scale** - Font sizes and line heights
- **Spacing scale** - Margins, padding, gaps
- **Breakpoints** - Responsive design breakpoints

### Component Styles (`components.css`)

- **Button styles** - Button variants and states
- **Form styles** - Input, select, textarea styling
- **Layout styles** - Container, grid, flex layouts
- **Feedback styles** - Loading, error, success states

### Utility Classes (`utilities.css`)

- **Custom utilities** - Project-specific utilities
- **Animation classes** - Transitions and animations
- **Helper classes** - Common styling helpers
- **Responsive utilities** - Mobile-first utilities

### Themes (`themes/`)

- **Light theme** - Default light color scheme
- **Dark theme** - Dark mode color scheme
- **Theme switching** - Dynamic theme application
- **Custom themes** - Brand-specific themes

## 🚀 Usage

### Importing Global Styles

```css
/* In globals.css */
@import './variables.css';
@import './components.css';
@import './utilities.css';
```

### Using CSS Variables

```css
/* In components */
.my-component {
  color: var(--color-primary);
  font-size: var(--font-size-lg);
  padding: var(--spacing-md);
}
```

### Theme Switching

```javascript
// In React components
import { useTheme } from '@/hooks/useTheme';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`theme-${theme}`}>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};
```

### Custom Utilities

```css
/* In utilities.css */
.text-gradient {
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## 📝 Development Guidelines

### Adding New Styles

1. **Follow BEM methodology** - Block, Element, Modifier
2. **Use CSS variables** - For consistent theming
3. **Mobile-first approach** - Responsive design
4. **Accessibility first** - WCAG compliance

### CSS Organization

```css
/* Component styles */
.component {
  /* Layout */
  display: flex;
  align-items: center;

  /* Spacing */
  padding: var(--spacing-md);

  /* Typography */
  font-size: var(--font-size-base);

  /* Colors */
  color: var(--color-text-primary);
  background: var(--color-bg-primary);

  /* Responsive */
  @media (min-width: 768px) {
    padding: var(--spacing-lg);
  }
}

/* Modifiers */
.component--large {
  font-size: var(--font-size-lg);
}

.component--disabled {
  opacity: 0.5;
  pointer-events: none;
}
```

### Theme Development

```css
/* Light theme */
:root {
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  --color-bg-primary: #ffffff;
  --color-text-primary: #1f2937;
}

/* Dark theme */
[data-theme='dark'] {
  --color-primary: #60a5fa;
  --color-secondary: #94a3b8;
  --color-bg-primary: #1f2937;
  --color-text-primary: #f9fafb;
}
```

## 🧪 Testing

### Style Testing

```javascript
// styles.test.js
import { render } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('Component Styles', () => {
  it('applies correct CSS classes', () => {
    const { container } = render(<MyComponent />);
    expect(container.firstChild).toHaveClass('my-component');
  });

  it('applies theme styles', () => {
    const { container } = render(<MyComponent theme="dark" />);
    expect(container.firstChild).toHaveClass('theme-dark');
  });
});
```

### Visual Testing

- **Storybook** - Component stories with different themes
- **Screenshot testing** - Visual regression testing
- **Cross-browser testing** - Browser compatibility
- **Accessibility testing** - Color contrast and focus states

## 📋 Code Quality

### CSS Standards

- **Consistent naming** - Follow project naming conventions
- **Modular structure** - Component-based organization
- **Performance** - Optimize for bundle size
- **Maintainability** - Clear and documented styles

### Best Practices

- **CSS custom properties** - For dynamic theming
- **Logical properties** - Modern CSS layout
- **CSS Grid and Flexbox** - Modern layout techniques
- **CSS-in-JS alternatives** - When appropriate

### Performance Considerations

- **Critical CSS** - Inline critical styles
- **CSS purging** - Remove unused styles
- **Minification** - Compress CSS for production
- **Caching** - Proper cache headers

## 🤝 Contributing

### Style Development Process

1. **Create feature branch** - `feature/style-component-name`
2. **Follow design system** - Consistent with existing styles
3. **Add responsive design** - Mobile-first approach
4. **Test across themes** - Light and dark mode

### Review Checklist

- [ ] **Design consistency** - Matches design system
- [ ] **Responsive design** - Works on all screen sizes
- [ ] **Accessibility** - Meets WCAG guidelines
- [ ] **Performance** - Optimized for production
- [ ] **Cross-browser** - Works in all target browsers

## 📄 License

This documentation is part of the Rieltor Says project and follows the same licensing terms.

## 🆘 Support

- **Style Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Tailwind Documentation**: [Tailwind CSS Docs](https://tailwindcss.com/docs)
- **CSS Resources**: [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

**Styled with ❤️ for the Rieltor Says frontend team**
