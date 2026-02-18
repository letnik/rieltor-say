# 🐳 Міграція на Docker - Rieltor Says

## 📋 Що було зроблено

### ✅ Очищення артефактів
- Видалено всі `.pid` файли
- Очищено логи розробки
- Оновлено `.gitignore` для Docker
- Створено `.dockerignore` файли

### 🆕 Нові Docker скрипти
- `./scripts/docker-dev.sh` - Запуск Docker середовища
- `./scripts/docker-stop.sh` - Зупинка Docker сервісів
- `./scripts/docker-status.sh` - Статус Docker сервісів
- `./scripts/docker-cleanup.sh` - Повне очищення Docker

### 🔄 Оновлені існуючі скрипти
- `./scripts/dev.sh` - Тепер пропонує вибір між Docker та Local
- `./scripts/status.sh` - Статус локальних сервісів
- `./scripts/stop.sh` - Зупинка локальних сервісів

### 🏗️ Оновлена архітектура
- Multi-stage Dockerfile'и для backend та frontend
- Покращений docker-compose.yml з health checks
- Автоматичні міграції Prisma
- Redis для кешування

## 🚀 Як використовувати

### 1. Запуск Docker середовища
```bash
# Запуск з вибором режиму
./scripts/dev.sh

# Або прямий запуск Docker
./scripts/docker-dev.sh

# Або вручну
docker compose up --build
```

### 2. Управління Docker сервісами
```bash
# Статус
./scripts/docker-status.sh

# Зупинка
./scripts/docker-stop.sh

# Повне очищення
./scripts/docker-cleanup.sh
```

### 3. Корисні Docker команди
```bash
# Перегляд логів
docker compose logs -f

# Перезапуск
docker compose restart

# Доступ до контейнерів
docker compose exec backend sh
docker compose exec postgres psql -U postgres -d rieltor_says_db
```

## 🌐 Порти та сервіси

| Сервіс | Порт | Опис |
|--------|------|------|
| Frontend | 3003 | Next.js додаток |
| Backend | 8000 | Fastify API |
| PostgreSQL | 5432 | База даних |
| Redis | 6379 | Кеш |

## ⚠️ Важливо

### Docker Desktop
**Обов'язково запустіть Docker Desktop** перед використанням Docker скриптів!

### Перший запуск
При першому запуску Docker:
1. Завантажить базові образи (може зайняти час)
2. Створить volumes для бази даних
3. Застосує міграції Prisma автоматично

### Дані
- PostgreSQL дані зберігаються в Docker volume
- Redis дані зберігаються в Docker volume
- При видаленні volumes дані будуть втрачені!

## 🔄 Перехід з локального режиму

### Якщо раніше використовували локальні сервіси:
1. Зупиніть локальні сервіси: `./scripts/stop.sh`
2. Запустіть Docker: `./scripts/docker-dev.sh`
3. Перевірте статус: `./scripts/docker-status.sh`

### Переваги Docker:
- ✅ Ізольоване середовище
- ✅ PostgreSQL замість SQLite
- ✅ Redis кеш
- ✅ Легке розгортання
- ✅ Консистентне середовища

### Переваги локального режиму:
- ⚡ Швидкий запуск
- ⚡ Hot-reload
- ⚡ Прямий доступ до логів
- ⚡ Легше дебагити

## 🧪 Тестування

### 1. Перевірка Docker
```bash
./scripts/docker-status.sh
```

### 2. Запуск середовища
```bash
./scripts/docker-dev.sh
```

### 3. Перевірка сервісів
- Frontend: http://localhost:3003
- Backend: http://localhost:8000/health
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## 🆘 Вирішення проблем

### Docker не запущений
```bash
# Запустіть Docker Desktop
# Перевірте статус
docker info
```

### Помилки портів
```bash
# Очистіть порти
./scripts/docker-cleanup.sh
# Перезапустіть
./scripts/docker-dev.sh
```

### Проблеми з базою даних
```bash
# Перезапустіть тільки базу
docker compose restart postgres

# Або повний перезапуск
docker compose down && docker compose up --build
```

## 📚 Додаткова інформація

- [README.md](README.md) - Основна документація
- [README-Docker.md](README-Docker.md) - Docker документація
- [docker-compose.yml](docker-compose.yml) - Docker конфігурація

---

**🎯 Рекомендація**: Використовуйте Docker для стабільної роботи та локальне середовище для швидкої розробки.
