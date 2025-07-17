# Корисні команди проекту Rieltor Says

## 🚀 Основні скрипти управління

```bash
./scripts/status.sh    # Статус системи
./scripts/stop.sh      # Зупинити все
./scripts/restart.sh   # Перезапустити
./scripts/logs.sh      # Переглянути логи
./scripts/log_tasks.sh # Логування виконаних завдань
```

## 🗄️ Робота з базою даних

```bash
cd backend && npm run check:schema    # Перевірка відповідності коду схемі БД
cd backend && npx prisma validate     # Валідація схеми Prisma
cd backend && npx prisma studio       # Відкрити Prisma Studio (http://localhost:5555)
cd backend && npx prisma generate     # Генерація Prisma Client
cd backend && npm run db:seed         # Заповнити БД тестовими даними
```

## 🔍 Перевірка якості коду

```bash
cd backend && npm run lint            # Перевірка коду ESLint (backend)
cd backend && npm run lint:fix        # Автоматичне виправлення ESLint
cd frontend && npm run lint           # Перевірка коду ESLint (frontend)
cd frontend && npm run lint:fix       # Автоматичне виправлення ESLint
cd frontend && npm run format         # Форматування коду Prettier
```

## 🧪 Тестування

```bash
cd backend && npm run test            # Запуск тестів (backend)
cd frontend && npm run test           # Запуск тестів (frontend)
cd frontend && npm run test:watch     # Тести в режимі watch
cd frontend && npm run test:coverage  # Тести з покриттям
```

## 💻 Розробка

```bash
npm run dev                           # Запуск backend + frontend
npm run dev:backend                   # Тільки backend
npm run dev:frontend                  # Тільки frontend
npm run build                         # Збірка проекту
npm run start                         # Запуск продакшн версії
```

## 🧹 Очищення та перезапуск

```bash
npm run clean                         # Очистити node_modules
npm run restart                       # Перезапустити всі сервіси
npm run health                        # Перевірити здоров'я сервісів
```

## 📊 Перевірка здоров'я системи

```bash
# Перевірка статусу всіх сервісів
./scripts/status.sh

# Перевірка доступності API
curl http://localhost:8000/health

# Перевірка frontend
curl http://localhost:3000

# Перевірка Prisma Studio
curl http://localhost:5555
```

## 🔧 Діагностика проблем

```bash
# Переглянути логи backend
./scripts/logs.sh backend

# Переглянути логи frontend  
./scripts/logs.sh frontend

# Переглянути всі логи
./scripts/logs.sh

# Перезапустити сервіси при проблемах
./scripts/restart.sh
```

## 📝 Логування роботи

```bash
# Додати виконане завдання
./scripts/log_tasks.sh

# Додати ідею для покращення
./scripts/log_tasks.sh idea

# Переглянути історію чату
cat logs/_chat_history.md
```

## 🐳 Docker команди (якщо використовується)

```bash
# Запуск через Docker
docker-compose up -d

# Зупинка Docker сервісів
docker-compose down

# Перегляд логів Docker
docker-compose logs -f

# Перебудова образів
docker-compose build --no-cache
```

## 📋 Швидкі команди для розробки

```bash
# Запуск тільки backend для API розробки
npm run dev:backend

# Запуск тільки frontend для UI розробки  
npm run dev:frontend

# Перевірка схеми БД перед змінами
cd backend && npm run check:schema

# Форматування коду
cd frontend && npm run format

# Тести в режимі watch
cd frontend && npm run test:watch
```

---

**💡 Поради:**
- Використовуйте `./scripts/status.sh` для швидкої перевірки стану всіх сервісів
- Завжди запускайте `npm run check:schema` перед внесенням змін в backend
- Використовуйте `./scripts/log_tasks.sh` для ведення історії роботи
- При проблемах спочатку перевірте логи через `./scripts/logs.sh` 