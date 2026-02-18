# 🐳 Rieltor Says - Docker Environment

## 📋 Загальний огляд

**Rieltor Says** має сучасну **гібридну архітектуру** з повною підтримкою Docker контейнерів. Docker Environment є **рекомендованим** способом запуску для стабільної роботи та production-ready середовища.

## 🚀 Швидкий старт з Docker

### 1. **Встановлення Docker Desktop**
Завантажте та встановіть Docker Desktop:
- **macOS/Windows**: https://www.docker.com/products/docker-desktop/
- **Linux**: `./scripts/install-docker.sh` (автоматичне встановлення)

### 2. **Запуск проекту (РЕКОМЕНДОВАНО)**
```bash
# Головний launcher з вибором режиму
./scripts/dev.sh
# Виберіть опцію 1: 🐳 Docker Environment

# АБО прямий запуск Docker
./scripts/docker-dev.sh
```

### 3. **Альтернативні способи запуску**
```bash
# Автоматичний вибір режиму
./scripts/dev.sh --auto

# Прямий запуск Docker з опціями
./scripts/docker-dev.sh --build    # Примусова перебудова
./scripts/docker-dev.sh --clean    # Очищення перед запуском
```

## 🏗️ Архітектура Docker Environment

### Сервіси та контейнери:
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   PostgreSQL    │    │     Redis       │
│   (Next.js)     │◄──►│   (Fastify)     │◄──►│   (Database)    │◄──►│    (Cache)      │
│   Port: 3003    │    │   Port: 8000    │    │   Port: 5432    │    │   Port: 6379    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Docker Compose структура:
```yaml
services:
  postgres:     # PostgreSQL 16 база даних
  redis:        # Redis 7 кеш та сесії
  backend:      # Fastify API сервер
  frontend:     # Next.js додаток
```

## 📊 Доступ до сервісів

| Сервіс | URL | Порт | Опис | Статус |
|--------|-----|------|------|--------|
| **Frontend** | http://localhost:3003 | 3003 | Next.js додаток | ✅ Готовий |
| **Backend API** | http://localhost:8000 | 8000 | Fastify API сервер | ✅ Готовий |
| **API Health** | http://localhost:8000/health | 8000 | Статус бекенду | ✅ Готовий |
| **PostgreSQL** | localhost:5432 | 5432 | База даних | ✅ Готовий |
| **Redis** | localhost:6379 | 6379 | Кеш та сесії | ✅ Готовий |

## 🔧 Управління Docker сервісами

### Основні команди:
```bash
# Запуск
./scripts/docker-dev.sh            # Запуск всіх сервісів

# Статус
./scripts/docker-status.sh         # Статус всіх сервісів
./scripts/docker-status.sh --live # Живий моніторинг

# Перезапуск
./scripts/docker-restart.sh           # Граціозний перезапуск
./scripts/docker-restart.sh --force  # Примусовий перезапуск
./scripts/docker-restart.sh --clean  # Очищення + перезапуск

# Зупинка
./scripts/docker-stop.sh           # Зупинка всіх сервісів
./scripts/docker-stop.sh --force  # Примусова зупинка

# Очищення
./scripts/docker-cleanup.sh       # Очищення контейнерів
./scripts/docker-cleanup.sh --all # Очищення + образи
```

### Прямі Docker команди:
```bash
# Запуск
docker compose up -d

# Статус
docker compose ps

# Логи
docker compose logs -f
docker compose logs backend
docker compose logs frontend

# Зупинка
docker compose stop
docker compose down

# Повне очищення (УВАГА: видаляє дані БД!)
docker compose down -v
```

## 🗄️ Робота з базою даних

### Автоматичні міграції:
- **Міграції застосовуються автоматично** при запуску backend контейнера
- **Prisma Client генерується** автоматично
- **Health checks** перевіряють готовність БД

### Ручне управління:
```bash
# Перевірка статусу БД
docker compose exec postgres pg_isready -U postgres

# Prisma команди
docker compose exec backend npx prisma migrate deploy
docker compose exec backend npx prisma generate
docker compose exec backend npx prisma studio

# Прямий доступ до БД
docker compose exec postgres psql -U postgres -d rieltor_says_db
```

## 🔍 Моніторинг та діагностика

### Перевірка статусу:
```bash
# Загальний статус
./scripts/status.sh

# Тільки Docker
./scripts/status.sh --docker

# Детальні health checks
./scripts/status.sh --health
```

### Логи та відладка:
```bash
# Перегляд логів
./scripts/logs.sh                  # Всі логи
./scripts/logs.sh -f               # Живий перегляд
docker compose logs -f             # Docker логи

# Відладка конкретного сервіса
docker compose logs backend
docker compose logs frontend
docker compose logs postgres
docker compose logs redis
```

## 🧹 Очищення та обслуговування

### Регулярне очищення:
```bash
# Очищення Docker ресурсів
./scripts/docker-cleanup.sh

# Очищення логів
./scripts/logs.sh --clear

# Повне очищення (УВАГА: видаляє всі дані!)
./scripts/docker-cleanup.sh --volumes
```

### Відновлення після проблем:
```bash
# При проблемах з контейнерами
./scripts/docker-restart.sh --clean

# При проблемах з базою даних
docker compose restart postgres

# При проблемах з кешем
docker compose restart redis
```

## ✅ Переваги Docker Environment

### Стабільність:
- ✅ **Повна ізоляція** середовища
- ✅ **Консистентне середовище** на всіх машинах
- ✅ **Production-ready** архітектура
- ✅ **Health checks** та автоматичне відновлення

### Функціональність:
- ✅ **PostgreSQL** замість SQLite
- ✅ **Redis кеш** для продуктивності
- ✅ **Автоматичні міграції** БД
- ✅ **Multi-stage builds** для оптимізації

### Зручність:
- ✅ **Легке розгортання** одною командою
- ✅ **Автоматичне налаштування** всіх залежностей
- ✅ **Централізоване управління** скриптами
- ✅ **Детальний моніторинг** та логування

## 🚨 Розв'язання проблем

### Поширені проблеми:

#### 1. **Docker не запущений**
```bash
# Перевірте статус
docker info

# Запустіть Docker Desktop
# Перезапустіть скрипт
./scripts/docker-dev.sh
```

#### 2. **Контейнери не запускаються**
```bash
# Перевірте логи
docker compose logs

# Очистіть та перезапустіть
./scripts/docker-cleanup.sh
./scripts/docker-dev.sh
```

#### 3. **База даних недоступна**
```bash
# Перевірте статус PostgreSQL
docker compose exec postgres pg_isready -U postgres

# Перезапустіть базу даних
docker compose restart postgres
```

#### 4. **Порти зайняті**
```bash
# Перевірте зайняті порти
lsof -i :3003
lsof -i :8000
lsof -i :5432

# Зупиніть конфліктуючі процеси
./scripts/stop.sh
./scripts/docker-stop.sh
```

## 🔗 Додаткові ресурси

### Документація:
- **[README.md](README.md)** - загальний огляд проекту
- **[DOCKER_MIGRATION.md](DOCKER_MIGRATION.md)** - деталі міграції на Docker
- **[scripts/README.md](scripts/README.md)** - документація всіх команд

### Архітектура:
- **[documentation/architecture/README.md](documentation/architecture/README.md)** - детальна архітектура
- **[documentation/instruction_ai/README.md](documentation/instruction_ai/README.md)** - AI інструкції

## 🎯 Рекомендації

### Для розробки:
1. **Використовуйте Docker** для стабільної роботи
2. **Перевіряйте статус** регулярно: `./scripts/docker-status.sh`
3. **Переглядайте логи** при проблемах: `docker compose logs -f`
4. **Очищайте ресурси** періодично: `./scripts/docker-cleanup.sh`

### Для production:
1. **Docker Environment** готовий для production
2. **Health checks** забезпечують надійність
3. **PostgreSQL** та **Redis** готові для навантаження
4. **Моніторинг** та **логування** налаштовані

---

## 📋 ШВИДКА ПЕРЕВІРКА

**Перед початком роботи:**

- [ ] **Docker Desktop** встановлений та запущений
- [ ] **Порти вільні**: 3003, 8000, 5432, 6379
- [ ] **Достатньо ресурсів**: RAM 4GB+, диск 10GB+

**Для запуску:**
```bash
./scripts/dev.sh  # Виберіть 🐳 Docker Environment
```

---

**🐳 Docker Environment - стабільний, потужний та готовий до production!**

**📅 Останнє оновлення**: 2025-01-16  
**📋 Статус**: Повністю готовий до використання  
**🎯 Рекомендація**: Використовуйте Docker для всіх завдань розробки та production 