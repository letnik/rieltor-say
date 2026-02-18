# Rieltor Says — Початок роботи

> Цей файл для тих, хто щойно клонував репозиторій. Покрокова інструкція від `git clone` до працюючого застосунку.

---

## Вимоги

Перед початком переконайся, що встановлено:

| Інструмент | Версія | Перевірка |
|-----------|--------|-----------|
| Node.js | >= 20 | `node -v` |
| npm | >= 8 | `npm -v` |
| Git | будь-яка | `git --version` |
| Docker | >= 24 | `docker -v` *(тільки для Docker-режиму)* |
| Docker Compose | >= 2 | `docker compose version` *(тільки для Docker-режиму)* |

---

## Спосіб 1: Docker (рекомендовано)

Найпростіший варіант — усе підіймається однією командою, нічого не треба налаштовувати вручну.

### 1. Клонуй репозиторій

```bash
git clone <repo-url>
cd rieltor-says
```

### 2. Запусти всі сервіси

```bash
docker compose up -d
```

Docker автоматично:
- підніме PostgreSQL (порт 5432) та Redis (порт 6379)
- побудує та запустить backend (порт 8000)
- побудує та запустить frontend (порт 3003)
- виконає міграції бази даних

### 3. Перевір що все запустилось

```bash
docker compose ps
```

Всі 4 контейнери мають бути зі статусом `healthy` або `running`:
```
rieltor-postgres   healthy
rieltor-redis      healthy
rieltor-backend    running
rieltor-frontend   running
```

### 4. Відкрий застосунок

| Сервіс | URL |
|--------|-----|
| Frontend | http://localhost:3003 |
| Backend API | http://localhost:8000 |
| Health check | http://localhost:8000/health |

### 5. Заповни базу тестовими даними (опційно)

```bash
docker compose exec backend npm run db:seed
```

---

## Спосіб 2: Локально (без Docker)

Підходить якщо Docker не встановлений або потрібна Prisma Studio для роботи з БД.

### 1. Клонуй репозиторій

```bash
git clone <repo-url>
cd rieltor-says
```

### 2. Встанови залежності

```bash
# Встановити залежності для backend і frontend одночасно
npm install

# Або окремо:
cd backend && npm install
cd ../frontend && npm install
```

### 3. Налаштуй змінні середовища

**Backend:**
```bash
cp backend/.env.example backend/.env
```

Відкрий `backend/.env` і перевір параметри. Для локальної розробки SQLite вже налаштований за замовчуванням:
```env
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="local-dev-secret"
PORT=8000
CORS_ORIGIN="http://localhost:3000"
```

**Frontend:**
```bash
cp frontend/env.example frontend/.env.local
```

Для локального режиму в `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Налаштуй базу даних

```bash
cd backend

# Застосувати міграції і створити SQLite базу
npx prisma migrate dev

# Заповнити тестовими даними
npm run db:seed
```

### 5. Запусти сервіси

```bash
# Повернутись в корінь проекту
cd ..

# Запустити backend + frontend одночасно
./scripts/dev.sh
```

Або окремо в різних терміналах:
```bash
# Термінал 1 — backend
cd backend && npm run dev

# Термінал 2 — frontend
cd frontend && npm run dev
```

### 6. Відкрий застосунок

| Сервіс | URL |
|--------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Prisma Studio | http://localhost:5555 *(запустити окремо: `cd backend && npx prisma studio`)* |

---

## Тестові облікові дані

Після запуску сідера є два готові акаунти:

| Роль | Email | Пароль |
|------|-------|--------|
| Ріелтор | `realtor@test.com` | `password123` |
| Клієнт | `client@test.com` | `password123` |

---

## Перевірка що все працює

```bash
# Backend health check
curl http://localhost:8000/health

# Очікувана відповідь:
# {"status":"ok","timestamp":"...","uptime":...}
```

Зайди на http://localhost:3000 (або 3003 для Docker) — має відкритись головна сторінка платформи.

---

## Управління сервісами

```bash
./scripts/status.sh     # Перевірити стан всіх сервісів
./scripts/stop.sh       # Зупинити сервіси
./scripts/restart.sh    # Перезапустити сервіси
./scripts/logs.sh       # Переглянути логи
```

---

## Типові проблеми

### Порт вже зайнятий

```bash
# Звільнити порт 3000
lsof -ti :3000 | xargs kill -9

# Звільнити порт 8000
lsof -ti :8000 | xargs kill -9
```

### Docker не запускається

```bash
# Перевірити чи запущений Docker
docker info

# Перебудувати образи з нуля
docker compose down
docker compose up -d --build
```

### База даних не ініціалізована (локально)

```bash
cd backend

# Видалити стару БД і створити заново
rm -f prisma/dev.db
npx prisma migrate dev
npm run db:seed
```

### Залежності встановились з помилками

```bash
# Очистити і перевстановити
rm -rf backend/node_modules frontend/node_modules node_modules
npm install
```

---

## Структура проекту (коротко)

```
rieltor-says/
├── backend/              # Fastify API (порт 8000)
│   ├── src/
│   │   ├── routes/       # API ендпоінти
│   │   ├── services/     # Бізнес-логіка
│   │   └── middleware/   # Авторизація
│   └── prisma/           # Схема БД + міграції
│
├── frontend/             # Next.js додаток (порт 3000/3003)
│   └── src/
│       ├── app/          # Сторінки (App Router)
│       ├── features/     # Функціональні модулі
│       ├── entities/     # UI компоненти сутностей
│       └── shared/       # Спільні утиліти, типи, хуки
│
├── scripts/              # Скрипти управління сервісами
├── documentation/        # Документація проекту
├── tests/                # Тести (backend, frontend, integration)
└── docker-compose.yml    # Docker конфігурація
```

---

## Наступні кроки

- [COMMANDS.md](./COMMANDS.md) — повний список команд для розробки
- [backend/README.md](./backend/README.md) — API документація
- [frontend/README.md](./frontend/README.md) — Frontend документація
- [documentation/PROJECT_OVERVIEW.md](./documentation/PROJECT_OVERVIEW.md) — бачення та цілі проекту
- [documentation/architecture/](./documentation/architecture/) — архітектурні рішення
