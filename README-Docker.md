# Rieltor Says - Налаштування Docker

## Швидкий старт з Docker

### 1. Встановлення Docker Desktop
Завантажте та встановіть Docker Desktop з: https://www.docker.com/products/docker-desktop/

### 2. Запуск всього проекту
```bash
# Запуск всіх сервісів (PostgreSQL, Redis, Backend, Frontend)
docker-compose up -d

# Перегляд логів
docker-compose logs -f

# Зупинка всіх сервісів
docker-compose down
```

### 3. Ініціальна міграція бази даних
```bash
# Після запуску контейнерів виконайте міграцію
docker-compose exec backend npm run db:migrate

# Або увійдіть в контейнер бекенду
docker-compose exec backend sh
npm run db:migrate
npm run db:seed  # якщо є seed файли
```

### 4. Доступ до сервісів

| Сервіс | URL | Опис |
|--------|-----|------|
| Frontend | http://localhost:3003 | Next.js додаток |
| Backend API | http://localhost:8000 | Fastify API сервер |
| Health Check | http://localhost:8000/health | Статус бекенду |
| PostgreSQL | localhost:5432 | База даних |
| Redis | localhost:6379 | Кеш |

### 5. Розробка

#### Режим розробки (з hot reload)
```bash
# Запуск в режимі розробки
docker-compose up

# Перезбудова образів після змін
docker-compose up --build
```

#### Перегляд логів
```bash
# Всі сервіси
docker-compose logs -f

# Конкретний сервіс
docker-compose logs -f backend
docker-compose logs -f frontend
```

#### Доступ до контейнерів
```bash
# Backend
docker-compose exec backend sh

# Frontend  
docker-compose exec frontend sh

# PostgreSQL
docker-compose exec postgres psql -U postgres -d rieltor_says_db
```

### 6. База даних

#### Підключення до PostgreSQL
```
Host: localhost
Port: 5432
Database: rieltor_says_db
Username: postgres
Password: postgres123
```

#### Prisma команди в контейнері
```bash
docker-compose exec backend npm run db:generate
docker-compose exec backend npm run db:push
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:studio
```

### 7. Очищення

```bash
# Зупинка та видалення контейнерів
docker-compose down

# Видалення volumes (видаляє дані БД!)
docker-compose down -v

# Видалення образів
docker-compose down --rmi all

# Повне очищення
docker system prune -a
```

### 8. Змінні середовища

Змінні визначені в `docker-compose.yml`. Для кастомізації створіть `.env` файл:

```env
# Database
POSTGRES_DB=rieltor_says_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password

# Ports
FRONTEND_PORT=3003
BACKEND_PORT=8000
POSTGRES_PORT=5432
REDIS_PORT=6379
```

### 9. Trouble shooting

#### Проблеми з портами
```bash
# Перевірка зайнятих портів
lsof -i :3003
lsof -i :8000
lsof -i :5432

# Зміна портів в docker-compose.yml
```

#### Проблеми з volumes
```bash
# Пересоздание volumes
docker-compose down -v
docker-compose up
```

#### Проблеми з правами доступу
```bash
# Для Mac/Linux
sudo chown -R $(whoami) ./backend/uploads
sudo chown -R $(whoami) ./frontend/.next
``` 