# Стилі

[![Styles](https://img.shields.io/badge/Styles-Global-green.svg)](https://github.com/your-username/rieltor-says)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![CSS](https://img.shields.io/badge/CSS-Custom-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS)

> Глобальні стилі, змінні та кастомні CSS файли для фронтенд проекту Rieltor Says.

## 📁 Структура

```
styles/
├── globals.css          # Глобальні CSS стилі
├── variables.css        # CSS кастомні властивості
├── components.css       # Стилі для конкретних компонентів
├── utilities.css        # Утилітарні класи
└── themes/             # Конфігурації тем
    ├── light.css       # Світла тема
    └── dark.css        # Темна тема
```

## 🎯 Призначення

Ця директорія містить всі глобальні ресурси стилізації для фронтенд додатку:

### 🎨 Основна стилізація

- **Глобальні стилі** - Базові стилі та скидання
- **CSS змінні** - Кастомні властивості для темізації
- **Стилі компонентів** - Спільна стилізація компонентів
- **Утилітарні класи** - Кастомні утилітарні класи
- **Конфігурації тем** - Світлі та темні теми

## 📋 Компоненти

### Глобальні стилі (`globals.css`)

- **CSS скидання** - Нормалізація відмінностей браузерів
- **Базова типографіка** - Сімейства шрифтів та розміри
- **Layout за замовчуванням** - Box-sizing та відступи
- **Доступність** - Стани фокусу та контраст

### CSS змінні (`variables.css`)

- **Кольорова палітра** - Основні, другорядні, акцентні кольори
- **Типографічна шкала** - Розміри шрифтів та висота рядків
- **Шкала відступів** - Відступи, padding, проміжки
- **Breakpoints** - Breakpoints для адаптивного дизайну

### Стилі компонентів (`components.css`)

- **Стилі кнопок** - Варіанти кнопок та стани
- **Стилі форм** - Стилізація input, select, textarea
- **Layout стилі** - Container, grid, flex layouts
- **Стилі зворотного зв'язку** - Стани завантаження, помилок, успіху

### Утилітарні класи (`utilities.css`)

- **Кастомні утиліти** - Утиліти специфічні для проекту
- **Класи анімацій** - Переходи та анімації
- **Допоміжні класи** - Загальні допоміжні стилі
- **Адаптивні утиліти** - Mobile-first утиліти

### Теми (`themes/`)

- **Світла тема** - За замовчуванням світла кольорова схема
- **Темна тема** - Темна кольорова схема
- **Перемикання тем** - Динамічне застосування тем
- **Кастомні теми** - Теми специфічні для бренду

## 🚀 Використання

### Імпорт глобальних стилів

```css
/* В globals.css */
@import './variables.css';
@import './components.css';
@import './utilities.css';
```

### Використання CSS змінних

```css
/* В компонентах */
.my-component {
  color: var(--color-primary);
  font-size: var(--font-size-lg);
  padding: var(--spacing-md);
}
```

### Перемикання тем

```javascript
// В React компонентах
import { useTheme } from '@/hooks/useTheme';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`theme-${theme}`}>
      <button onClick={toggleTheme}>Перемкнути тему</button>
    </div>
  );
};
```

### Кастомні утиліти

```css
/* В utilities.css */
.text-gradient {
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## 📝 Настанови для розробки

### Додавання нових стилів

1. **Дотримання методології BEM** - Block, Element, Modifier
2. **Використання CSS змінних** - Для послідовної темізації
3. **Mobile-first підхід** - Адаптивний дизайн
4. **Доступність на першому місці** - Відповідність WCAG

### Організація CSS

```css
/* Стилі компонентів */
.component {
  /* Layout */
  display: flex;
  align-items: center;

  /* Відступи */
  padding: var(--spacing-md);

  /* Типографіка */
  font-size: var(--font-size-base);

  /* Кольори */
  color: var(--color-text-primary);
  background: var(--color-bg-primary);

  /* Адаптивність */
  @media (min-width: 768px) {
    padding: var(--spacing-lg);
  }
}

/* Модифікатори */
.component--large {
  font-size: var(--font-size-lg);
}

.component--disabled {
  opacity: 0.5;
  pointer-events: none;
}
```

### Розробка тем

```css
/* Світла тема */
:root {
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  --color-bg-primary: #ffffff;
  --color-text-primary: #1f2937;
}

/* Темна тема */
[data-theme='dark'] {
  --color-primary: #60a5fa;
  --color-secondary: #94a3b8;
  --color-bg-primary: #1f2937;
  --color-text-primary: #f9fafb;
}
```

## 🧪 Тестування

### Тестування стилів

```javascript
// styles.test.js
import { render } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('Стилі компонента', () => {
  it('застосовує правильні CSS класи', () => {
    const { container } = render(<MyComponent />);
    expect(container.firstChild).toHaveClass('my-component');
  });

  it('застосовує стилі теми', () => {
    const { container } = render(<MyComponent theme="dark" />);
    expect(container.firstChild).toHaveClass('theme-dark');
  });
});
```

### Візуальне тестування

- **Storybook** - Історії компонентів з різними темами
- **Скріншот тестування** - Візуальне тестування регресії
- **Кросбраузерне тестування** - Комфортність у всіх браузерах
- **Тестування доступності** - Контраст кольорів та стани фокусу

## 📋 Якість коду

### Стандарти CSS

- **Постійна нумерація** - Дотримання назв проекту
- **Модульна структура** - Організація на основі компонентів
- **Продуктивність** - Оптимізація розміру пакунка
- **Зберігаємість** - Ясні та документаційні стилі

### Найкращі практики

- **CSS кастомні властивості** - Для динамічної темізації
- **Логічні властивості** - Сучасні CSS макети
- **CSS Grid та Flexbox** - Сучасні макети
- **Альтернативні CSS-in-JS** - Коли це необхідно

### Врахування продуктивності

- **Критичні CSS** - Вбудовані критичні стилі
- **CSS очищення** - Видалення невикористовуваних стилів
- **Мініфікація** - Стискання CSS для виробництва
- **Кешування** - Відповідні заголовки кешу

## 🤝 Внесок

### Процес розробки стилів

1. **Створюйте гілку функціоналу** - `feature/style-component-name`
2. **Дотримуйтесь дизайну системи** - Відповідність існуючим стилям
3. **Додайте адаптивне проектування** - Mobile-first підхід
4. **Тестуйте по всіх темах** - Світла та темна мода

### Перевірка чек-листу

- [ ] **Консистентність дизайну** - Відповідає дизайну системи
- [ ] **Адаптивне проектування** - Працює на всіх розмірах екрану
- [ ] **Доступність** - Відповідає WCAG
- [ ] **Продуктивність** - Оптимізовано для виробництва
- [ ] **Кросбраузерність** - Працює у всіх цільових браузерах

## 📄 Ліцензія

Ця документація є частиною проекту Rieltor Says та дотримується тих самих ліцензійних умов.

## 🆘 Підтримка

- **Стильові проблеми**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Документація Tailwind**: [Tailwind CSS Docs](https://tailwindcss.com/docs)
- **Ресурси CSS**: [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

**Стилізовані з ❤️ для команди фронтенд Rieltor Says**
