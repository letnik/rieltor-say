# Rieltor Says - Налаштування Docker

## Швидкий старт з Docker

### 1. Встановлення Docker Desktop
Завантажте та встановіть Docker Desktop з: https://www.docker.com/products/docker-desktop/

### 2. Перший запуск проекту
```bash
# Запуск всіх сервісів (PostgreSQL, Redis, Backend, Frontend)
docker-compose up --build
```

- **Backend автоматично застосує всі міграції Prisma при старті** (див. Dockerfile/backend scripts).
- Не потрібно створювати локальний .env для backend — всі змінні вже прописані в docker-compose.yml.

### 3. Доступ до сервісів

| Сервіс | URL | Опис |
|--------|-----|------|
| Frontend | http://localhost:3003 | Next.js додаток |
| Backend API | http://localhost:8000 | Fastify API сервер |
| Health Check | http://localhost:8000/health | Статус бекенду |
| PostgreSQL | localhost:5432 | База даних |
| Redis | localhost:6379 | Кеш |

### 4. Міграції та Prisma

```bash
# Якщо потрібно вручну застосувати міграції або згенерувати Prisma Client:
docker-compose exec backend npx prisma migrate deploy
docker-compose exec backend npx prisma generate
```

### 5. Очищення

```bash
# Зупинка та видалення контейнерів
docker-compose down

# Видалення volumes (видаляє дані БД!)
docker-compose down -v
```

---

**Після встановлення Docker Desktop просто виконайте:**
```bash
docker-compose up --build
```
і проект буде готовий до роботи! 