# Rieltor Says

Платформа для ріелторів: сучасна дошка оголошень з унікальними можливостями модерації, об'єднання об'єктів та вибору ріелтора.

## 🚀 Швидкий старт

### Запуск одною командою:
```bash
./scripts/dev.sh
```

### Корисні команди:
📋 **Повний список команд** → [COMMANDS.md](./COMMANDS.md)

**Швидкий старт:**
```bash
./scripts/dev.sh                      # Запуск всього проекту
./scripts/status.sh                   # Статус системи
cd backend && npm run check:schema    # Перевірка схеми БД
```

## 🎯 Що запускається

- **Backend**: http://localhost:8000 (Fastify + Prisma + TypeScript)
- **Frontend**: http://localhost:3000 (Next.js 15 + TypeScript + Tailwind CSS v4)
- **Database**: SQLite з тестовими даними

## 🎮 Тестові дані

**Ріелтор:**
- Email: `realtor@test.com`
- Password: `password123`

**Клієнт:**
- Email: `client@test.com`  
- Password: `password123`

## 📚 Документація

- **Основні інструкції**: [DEVELOPMENT.md](./DEVELOPMENT.md)
- **Команди проекту**: [COMMANDS.md](./COMMANDS.md) - Повний довідник команд
- **Детальна документація**: [instruction/](./instruction/)
  - [architecture/README.md](./instruction/architecture/README.md) — Опис архітектури проекту
  - [architecture/data_to_improve/](./instruction/architecture/data_to_improve/) — Ідеї покращень для різних частин проекту
  - [tasks/](./instruction/tasks/) — Списки задач за напрямками
- **Історія чату**: [logs/_chat_history.md](./logs/_chat_history.md) - Лог всіх важливих розмов та рішень
- **Скрипт логування**: `./scripts/log_tasks.sh` - Інтерактивний скрипт для додавання виконаних завдань
- **Резервні копії**: автоматично зберігаються у _dump/ при видаленні файлів

## Технологічний стек
- **Backend**: Node.js 20, Fastify, Prisma ORM, TypeScript, SQLite (dev) / PostgreSQL (prod)
- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS v4
- **Authentication**: JWT + Refresh tokens
- **Database**: Prisma ORM з міграціями, SQLite (dev), PostgreSQL (prod, Docker)
- **Architecture**: Feature-Sliced Design (Frontend), Layered Architecture (Backend)
- **DevOps**: Docker, Docker Compose, bash-скрипти
- **Логування**: logs/ (історія чату, виконані задачі), інтерактивний скрипт log_tasks.sh
- **Документація**: Markdown (instruction/), окремі файли для архітектури, задач, ідей покращень
- **Резервні копії/видалення**: _dump/ (автоматичне збереження видалених файлів)

## Структура папок
```
rieltor-says/
  ├─ backend/           # Fastify API сервер + Prisma ORM
  ├─ frontend/          # Next.js 15 Web клієнт  
  ├─ instruction/       # Документація та інструкції проекту
  ├─ scripts/           # Скрипти управління розробкою
  ├─ logs/              # Лог файли та історія чату
  ├─ _dump/             # Резервні копії та видалені файли
  ├─ _tmp/              # Тимчасові файли
  └─ docker-compose.yml # Docker оркестрація
```

## Як запустити проект
1. Клонуйте репозиторій
2. Запустіть: `./scripts/dev.sh`
3. Відкрийте: http://localhost:3000
4. Увійдіть з тестовими даними

**Все готово! 🎉** 

## Як відновити видалений файл
1. Знайдіть файл у папці _dump/[дата]/
2. Скопіюйте його назад у потрібну папку
3. За потреби — зверніться до git-історії 