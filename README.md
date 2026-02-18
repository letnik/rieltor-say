# Rieltor Says

Сучасна платформа для управління нерухомістю з інтелектуальним пошуком та аналітикою.

## 🚀 Швидкий старт

### Запуск через Local Environment (рекомендовано для розробки)

```bash
# Запуск всіх сервісів
./scripts/dev.sh

# Або окремо:
cd backend && npm run dev    # Backend на порту 8000
cd frontend && npm run dev   # Frontend на порту 3000
npx prisma studio           # Prisma Studio на порту 5555
```

### Запуск через Docker

```bash
# Запуск всіх сервісів
docker compose up -d

# Перевірка статусу
docker compose ps
```

## 🛠️ Управління сервісами

### Універсальні скрипти (автоматично визначають середовище)

```bash
# Перевірка статусу (автоматично визначає Docker або Local)
./scripts/status.sh

# Зупинка сервісів (автоматично визначає режим)
./scripts/stop.sh

# Перезапуск сервісів (автоматично визначає режим)
./scripts/restart.sh

# Перегляд логів
./scripts/logs.sh
```

### Універсальний менеджер

```bash
# Основні команди
./scripts/manage.sh status      # Перевірка статусу
./scripts/manage.sh start       # Запуск сервісів
./scripts/manage.sh stop        # Зупинка сервісів
./scripts/manage.sh restart     # Перезапуск сервісів
./scripts/manage.sh logs        # Показ логів
./scripts/manage.sh cleanup     # Очищення

# Короткі команди
./scripts/manage.sh s           # status
./scripts/manage.sh up          # start
./scripts/manage.sh down        # stop
./scripts/manage.sh r           # restart
./scripts/manage.sh l           # logs
./scripts/manage.sh c           # cleanup
```

## 🎯 Особливості

- **Автоматичне визначення середовища**: Скрипти автоматично визначають чи запущено Docker або Local Environment
- **Універсальність**: Один скрипт для обох режимів роботи
- **Спрощене управління**: Єдиний інтерфейс для всіх операцій
- **Детальна діагностика**: Повна інформація про стан сервісів

## 📁 Структура проекту

```
rieltor-says/
├── backend/                 # Fastify API сервер
├── frontend/               # Next.js додаток
├── scripts/                # Скрипти управління
│   ├── status.sh          # Універсальна перевірка статусу
│   ├── stop.sh            # Універсальна зупинка сервісів
│   ├── restart.sh         # Універсальний перезапуск
│   ├── logs.sh            # Перегляд логів
│   ├── manage.sh          # Універсальний менеджер
│   └── dev.sh             # Запуск розробки
├── prisma/                 # Схема бази даних
└── docker-compose.yml      # Docker конфігурація
```

## 🔧 Технології

- **Backend**: Fastify, TypeScript, Prisma
- **Frontend**: Next.js, React, TypeScript
- **База даних**: PostgreSQL (Docker) / SQLite (Local)
- **Кешування**: Redis
- **Контейнеризація**: Docker & Docker Compose

## 📚 Документація

- [Детальна документація скриптів](./scripts/README.md)
- [API документація](./backend/README.md)
- [Frontend документація](./frontend/README.md)

## 🌐 Доступні сервіси

| Сервіс | Local | Docker | Опис |
|--------|-------|--------|------|
| Frontend | http://localhost:3000 | http://localhost:3003 | Next.js додаток |
| Backend | http://localhost:8000 | http://localhost:8000 | Fastify API |
| Prisma Studio | http://localhost:5555 | http://localhost:5555 | Управління БД |
| PostgreSQL | - | localhost:5432 | База даних |
| Redis | - | localhost:6379 | Кеш |

## 🚨 Вирішення проблем

### Перевірка статусу
```bash
./scripts/status.sh
```

### Перегляд логів
```bash
./scripts/logs.sh
```

### Перезапуск сервісів
```bash
./scripts/restart.sh
```

### Повна зупинка
```bash
./scripts/stop.sh
```

## 📝 Ліцензія

MIT License 