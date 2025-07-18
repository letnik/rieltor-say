# 🧪 Тестування проекту Rieltor Says

## 📋 Зміст

- [Структура тестів](#структура-тестів)
- [Типи тестів](#типи-тестів)
- [Команди для тестування](#команди-для-тестування)
- [Автоматизація тестування](#автоматизація-тестування)
- [CI/CD](#cicd)
- [Pre-commit hooks](#pre-commit-hooks)
- [Налаштування](#налаштування)
- [Приклади тестів](#приклади-тестів)
- [Діагностика проблем](#діагностика-проблем)

## 🏗️ Структура тестів

### Frontend тести
```
frontend/src/
├── shared/ui/__tests__/Button.test.tsx          # Unit тести UI компонентів
├── shared/ui/LoadingSpinner.test.tsx            # Unit тести UI компонентів
├── shared/ui/ErrorBoundary.test.tsx             # Unit тести UI компонентів
└── shared/hooks/useApi.test.ts                  # Unit тести хуків
```

### Backend тести
```
backend/src/
├── services/user.service.test.ts                 # Unit тести сервісів
└── routes/                                       # Integration тести роутів (майбутнє)
```

### API/Manual тести
```
backend/tests/
├── test-api.html                                # Ручні API тести
└── README.md                                    # Документація API тестів
```

### Експериментальні тести
```
_sandbox/tests/                                  # Парсингові та інтеграційні тести
```

## 🎯 Типи тестів

### 1. Unit тести (Frontend)
- **Технологія**: Jest + React Testing Library
- **Призначення**: Тестування окремих компонентів та хуків
- **Покриття**: UI логіка, хуки, утиліти
- **Приклади**: Button, LoadingSpinner, ErrorBoundary, useApi

### 2. Unit тести (Backend)
- **Технологія**: Vitest
- **Призначення**: Тестування сервісів та утиліт
- **Покриття**: Business logic, validation, database operations
- **Приклади**: user.service.test.ts

### 3. Integration тести
- **Технологія**: Supertest + Vitest
- **Призначення**: Тестування API endpoints
- **Покриття**: HTTP requests, database integration
- **Приклади**: API endpoints testing

### 4. API/Manual тести
- **Технологія**: HTML + JavaScript
- **Призначення**: Ручне тестування API
- **Покриття**: End-to-end scenarios
- **Приклади**: test-api.html

## 🚀 Команди для тестування

### Основні команди
```bash
# Всі тести
npm test

# Frontend тести
cd frontend && npm test
cd frontend && npm run test:watch
cd frontend && npm run test:coverage

# Backend тести
cd backend && npm test
cd backend && npm run test:watch

# Інтеграційні тести
./scripts/test-all.sh
```

### Детальні команди
```bash
# Frontend
cd frontend && npm test -- --verbose          # Детальний вивід
cd frontend && npm test -- --coverage        # З покриттям
cd frontend && npm test -- --watch           # Режим watch
cd frontend && npm test Button.test.tsx      # Конкретний тест

# Backend
cd backend && npm test -- --reporter=verbose # Детальний вивід
cd backend && npm test -- --coverage         # З покриттям
cd backend && npm test -- --ui               # UI режим
cd backend && npm test user.service.test.ts  # Конкретний тест
```

### Перевірка якості коду
```bash
# Frontend
cd frontend && npm run lint                   # ESLint
cd frontend && npm run lint:fix              # Автофікс
cd frontend && npm run format                # Prettier

# Backend
cd backend && npm run lint                    # ESLint
cd backend && npm run lint:fix               # Автофікс
cd backend && npx tsc --noEmit               # TypeScript
```

## 🤖 Автоматизація тестування

### Pre-commit hooks
**Файл**: `.husky/pre-commit`
**Тригери**: При кожному `git commit`
**Дії**:
- Запуск frontend тестів
- Запуск backend тестів
- Блокування коміту при помилках

### Скрипт test-all.sh
**Файл**: `scripts/test-all.sh`
**Призначення**: Запуск всіх тестів одночасно
**Включає**:
- Frontend unit тести
- Backend unit тести
- API health check
- Інтеграційні тести

### GitHub Actions
**Файл**: `.github/workflows/test.yml`
**Тригери**: `push` та `pull_request` на `main`/`develop`
**Jobs**:
- `test-frontend`: Frontend тести
- `test-backend`: Backend тести
- `test-integration`: Інтеграційні тести

## 🔄 CI/CD

### GitHub Actions Workflow
```yaml
name: Tests
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
    - run: npm ci
    - run: npm run lint
    - run: npm test
    - run: npm run build

  test-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
    - run: npm ci
    - run: npm run lint
    - run: npm test
    - run: npm run build

  test-integration:
    runs-on: ubuntu-latest
    needs: [test-frontend, test-backend]
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
    - run: npm ci
    - run: npm run dev &
    - run: curl -f http://localhost:8000/api/health
```

### Критерії успішного CI/CD
- [ ] **Frontend тести** - всі проходять
- [ ] **Backend тести** - всі проходять
- [ ] **Лінтер** - немає помилок
- [ ] **TypeScript** - немає помилок типів
- [ ] **Збірка** - успішна
- [ ] **API health check** - працює

## 🪝 Pre-commit hooks

### Налаштування
```bash
# Встановлення husky
npm install husky --save-dev

# Ініціалізація
npx husky install

# Додавання pre-commit hook
npx husky add .husky/pre-commit "npm test"
```

### Файл .husky/pre-commit
```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "🧪 Running tests before commit..."

# Frontend tests
echo "Testing frontend..."
cd frontend && npm test -- --passWithNoTests

# Backend tests  
echo "Testing backend..."
cd ../backend && npm test -- --run

echo "✅ All tests passed!"
```

### Поведінка
- **Автоматичний запуск** при кожному `git commit`
- **Блокування коміту** при помилках тестів
- **Детальний вивід** результатів тестування
- **Швидка діагностика** проблем

## ⚙️ Налаштування

### Frontend (Jest)
**Файл**: `frontend/jest.config.js`
```javascript
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.[jt]s?(x)',
    '<rootDir>/src/**/*.{spec,test}.[jt]s?(x)',
  ],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};

module.exports = createJestConfig(customJestConfig);
```

### Backend (Vitest)
**Файл**: `backend/vitest.config.ts` (майбутнє)
```typescript
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        global: {
          branches: 70,
          functions: 70,
          lines: 70,
          statements: 70,
        },
      },
    },
  },
})
```

## 📝 Приклади тестів

### Frontend Unit Test (Button)
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '../Button'

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Backend Unit Test (User Service)
```typescript
import { describe, it, expect } from 'vitest'
import { userService } from './user.service'

describe('userService', () => {
  it('should be defined', () => {
    expect(userService).toBeDefined()
  })

  it('should create user', async () => {
    const userData = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User'
    }
    
    const result = await userService.createUser(userData)
    expect(result).toHaveProperty('id')
    expect(result.email).toBe(userData.email)
  })
})
```

### API Integration Test
```typescript
import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../src/index'

describe('API /api/health', () => {
  it('should return 200 OK', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200)
    
    expect(response.body).toEqual({
      status: 'ok',
      timestamp: expect.any(String)
    })
  })
})
```

## 🔍 Діагностика проблем

### Поширені проблеми

#### 1. Тести не запускаються
```bash
# Перевірка залежностей
npm install

# Перевірка конфігурації
cd frontend && npm test -- --help
cd backend && npm test -- --help
```

#### 2. Pre-commit hooks не працюють
```bash
# Перевірка husky
ls -la .husky/

# Переустановка
npm uninstall husky
npm install husky --save-dev
npx husky install
```

#### 3. CI/CD помилки
```bash
# Локальне тестування
./scripts/test-all.sh

# Перевірка логів
./scripts/logs.sh
```

#### 4. TypeScript помилки
```bash
# Перевірка типів
cd frontend && npx tsc --noEmit
cd backend && npx tsc --noEmit
```

### Команди діагностики
```bash
# Статус сервісів
./scripts/status.sh

# Логи
./scripts/logs.sh

# Перезапуск
./scripts/restart.sh

# Очищення
npm run clean
```

## 📊 Метрики тестування

### Покриття коду
- **Frontend**: 70% мінімум
- **Backend**: 70% мінімум
- **Критичні шляхи**: 90% мінімум

### Швидкість тестів
- **Unit тести**: < 5 секунд
- **Integration тести**: < 30 секунд
- **E2E тести**: < 2 хвилини

### Надійність
- **False positives**: < 1%
- **False negatives**: < 1%
- **Flaky tests**: 0

## 🎯 Наступні кроки

### Планується додати
- [ ] **E2E тести** з Playwright
- [ ] **Performance тести** з Artillery
- [ ] **Security тести** з OWASP ZAP
- [ ] **Visual regression тести**
- [ ] **Accessibility тести**

### Покращення існуючих
- [ ] **Більше unit тестів** для всіх компонентів
- [ ] **Integration тести** для всіх API endpoints
- [ ] **Mock сервіси** для ізоляції тестів
- [ ] **Test data factories** для генерації даних
- [ ] **Parallel тестування** для швидкості

---

**💡 Поради:**
- Завжди пишіть тести разом з кодом
- Використовуйте TDD для критичних функцій
- Регулярно переглядайте покриття коду
- Автоматизуйте все що можна
- Документуйте тестові сценарії 