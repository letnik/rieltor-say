# Rieltor Says

Платформа для ріелторів: сучасна дошка оголошень з унікальними можливостями модерації, об'єднання об'єктів та вибору ріелтора.

## 🚀 Швидкий старт

### Запуск одною командою:
```bash
./scripts/dev.sh
```

### Корисні команди:
```bash
./scripts/status.sh    # Статус системи
./scripts/stop.sh      # Зупинити все
./scripts/restart.sh   # Перезапустити
./scripts/logs.sh      # Переглянути логи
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
- **Детальна документація**: [instruction/](./instruction/)
  - [main_instruction.md](./instruction/main_instruction.md) - Основні інструкції розробки
  - [database_architecture.md](./instruction/database_architecture.md) - Архітектура бази даних
  - [development_architecture.md](./instruction/development_architecture.md) - Архітектура розробки
  - [integration_plan.md](./instruction/integration_plan.md) - План інтеграції

## Технологічний стек
- **Backend**: Node.js 20, Fastify, Prisma ORM, TypeScript, SQLite/PostgreSQL
- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS v4
- **Authentication**: JWT + Refresh tokens
- **Database**: Prisma ORM з міграціями
- **Architecture**: Feature-Sliced Design (Frontend) + Layered Architecture (Backend)
- **Deployment**: Docker + Docker Compose
- **Documentation**: Markdown в папці instruction/

## Структура папок
```
rieltor-says/
  ├─ backend/           # Fastify API сервер + Prisma ORM
  ├─ frontend/          # Next.js 15 Web клієнт  
  ├─ instruction/       # Документація та інструкції проекту
  ├─ scripts/           # Скрипти управління розробкою
  ├─ logs/              # Лог файли та історія чату
  ├─ _tmp/              # Тимчасові файли
  └─ docker-compose.yml # Docker оркестрація
```

## Як запустити проект
1. Клонуйте репозиторій
2. Запустіть: `./scripts/dev.sh`
3. Відкрийте: http://localhost:3000
4. Увійдіть з тестовими даними

**Все готово! 🎉** 