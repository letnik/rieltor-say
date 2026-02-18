# 🔄 Workflow Instructions - Rieltor Says

## 📋 Загальний огляд

Цей документ описує робочі процеси та workflow для проекту **Rieltor Says** після міграції на Docker архітектуру.

## 🐳 Docker Workflow

### Запуск середовища розробки

#### 1. Запуск з вибором режиму (Рекомендовано)
```bash
./scripts/dev.sh
# Пропонує вибір:
# 1. 🐳 Docker Environment
# 2. 💻 Local Environment
# 3. 🚪 Вихід
```

#### 2. Прямий запуск Docker
```bash
./scripts/docker-dev.sh
```

#### 3. Ручний запуск Docker
```bash
docker compose up --build
```

### Управління Docker сервісами

#### Перегляд статусу
```bash
./scripts/docker-status.sh
# Або
docker compose ps
```

#### Зупинка сервісів
```bash
./scripts/docker-stop.sh
# Або
docker compose down
```

#### Перезапуск сервісів
```bash
docker compose restart
# Або конкретний сервіс
docker compose restart backend
```

#### Повне очищення
```bash
./scripts/docker-cleanup.sh
# Видаляє всі контейнери, образи, volumes
```

### Моніторинг та логування

#### Перегляд логів
```bash
# Всі сервіси
docker compose logs -f

# Конкретний сервіс
docker compose logs -f backend
docker compose logs -f frontend

# Останні N рядків
docker compose logs --tail=100
```

#### Health checks
```bash
# Перевірка health статусу
docker compose ps

# API health check
curl http://localhost:8000/health
```

## 💻 Local Development Workflow

### Запуск локального середовища
```bash
./scripts/dev.sh
# Виберіть опцію 2: 💻 Local Environment
```

### Управління локальними сервісами
```bash
# Статус
./scripts/status.sh

# Зупинка
./scripts/stop.sh
```

### Перевірка залежностей
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

## 🔄 Development Workflow

### 1. Підготовка середовища
```bash
# Вибір режиму
./scripts/dev.sh

# Перевірка статусу
./scripts/docker-status.sh  # для Docker
./scripts/status.sh         # для Local
```

### 2. Розробка
- **Внесення змін** в код
- **Hot-reload** автоматично оновлює зміни
- **Моніторинг логів** для діагностики

### 3. Тестування
```bash
# Backend тести
cd backend && npm test

# Frontend тести
cd frontend && npm test

# TypeScript перевірка
cd backend && npm run lint
cd frontend && npm run lint
```

### 4. Збереження змін
```bash
# Conventional commits
git add .
git commit -m "feat: add new feature"
git commit -m "fix: resolve issue with Docker"
git commit -m "docs: update documentation"
```

## 🗄️ Database Workflow

### Prisma Studio (тільки для Local)
```bash
# Локальне середовище
cd backend && npx prisma studio

# Docker середовище
docker compose exec backend npx prisma studio
```

### Database міграції
```bash
# Docker (автоматично при запуску)
docker compose up --build

# Локальне середовище
cd backend && npx prisma migrate dev
cd backend && npx prisma generate
```

### Database seed
```bash
# Docker
docker compose exec backend npm run db:seed

# Local
cd backend && npm run db:seed
```

### Database reset (обережно!)
```bash
# Docker
docker compose down -v  # видаляє volumes
docker compose up --build

# Local
cd backend && npx prisma migrate reset
```

## 🔧 Troubleshooting Workflow

### Docker проблеми

#### 1. Сервіси не запускаються
```bash
# Перевірка статусу
./scripts/docker-status.sh

# Перегляд логів
docker compose logs -f

# Перезапуск
docker compose restart
```

#### 2. Проблеми з портами
```bash
# Очищення
./scripts/docker-cleanup.sh

# Перезапуск
./scripts/docker-dev.sh
```

#### 3. Проблеми з базою даних
```bash
# Перезапуск тільки БД
docker compose restart postgres

# Перевірка з'єднання
docker compose exec postgres psql -U postgres -d rieltor_says_db
```

### Local проблеми

#### 1. Залежності
```bash
# Очищення та перевстановлення
cd backend && rm -rf node_modules package-lock.json && npm install
cd frontend && rm -rf node_modules package-lock.json && npm install
```

#### 2. Порти зайняті
```bash
# Зупинка всіх сервісів
./scripts/stop.sh

# Перевірка портів
lsof -i :8000
lsof -i :3000
```

## 📊 Monitoring Workflow

### Performance monitoring
```bash
# Docker stats
docker stats

# Resource usage
docker system df
```

### Log analysis
```bash
# Структуровані логи
docker compose logs -f --tail=1000 | grep "ERROR"
docker compose logs -f --tail=1000 | grep "WARN"
```

### Health monitoring
```bash
# API health
curl -s http://localhost:8000/health | jq

# Frontend availability
curl -s http://localhost:3003 | head -5
```

## 🚀 Deployment Workflow

### Development deployment
```bash
# Запуск
./scripts/docker-dev.sh

# Перевірка
./scripts/docker-status.sh

# Моніторинг
docker compose logs -f
```

### Production deployment (планується)
```bash
# Build production images
docker compose -f docker-compose.prod.yml build

# Deploy
docker compose -f docker-compose.prod.yml up -d

# Health check
./scripts/docker-status.sh
```

## 📚 Documentation Workflow

### Оновлення документації
1. **Внесення змін** в код
2. **Оновлення** відповідних документів
3. **Перевірка** актуальності
4. **Commit** змін

### Створення нової документації
1. **Визначення** потреби
2. **Створення** файлу
3. **Документування** функціональності
4. **Додавання** в навігацію

## 🔒 Security Workflow

### Environment variables
```bash
# Docker (в docker-compose.yml)
environment:
  JWT_SECRET: ${JWT_SECRET}
  DATABASE_URL: ${DATABASE_URL}

# Local (.env файли)
cp .env.example .env
# Редагування .env файлу
```

### Access control
```bash
# Database access
docker compose exec postgres psql -U postgres -d rieltor_says_db

# Backend shell
docker compose exec backend sh

# Frontend shell
docker compose exec frontend sh
```

## 📈 Performance Optimization Workflow

### Database optimization
```bash
# Query analysis
docker compose exec postgres psql -U postgres -d rieltor_says_db -c "EXPLAIN ANALYZE SELECT * FROM properties;"

# Index creation
docker compose exec postgres psql -U postgres -d rieltor_says_db -c "CREATE INDEX idx_properties_price ON properties(price);"
```

### Cache optimization
```bash
# Redis monitoring
docker compose exec redis redis-cli monitor

# Cache statistics
docker compose exec redis redis-cli info memory
```

## 🔄 Backup & Recovery Workflow

### Database backup
```bash
# PostgreSQL backup
docker compose exec postgres pg_dump -U postgres rieltor_says_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Redis backup
docker compose exec redis redis-cli BGSAVE
```

### Recovery
```bash
# PostgreSQL restore
docker compose exec -T postgres psql -U postgres -d rieltor_says_db < backup_file.sql

# Redis restore
docker compose exec redis redis-cli FLUSHALL
```

## 🎯 Best Practices

### Docker best practices
1. **Завжди використовуйте скрипти** замість прямих Docker команд
2. **Перевіряйте статус** перед операціями
3. **Моніторте логи** для діагностики
4. **Використовуйте health checks**

### Development best practices
1. **Виберіть правильне середовище** для завдання
2. **Дотримуйтесь** існуючих патернів
3. **Напишіть тести** для нової функціональності
4. **Оновлюйте документацію**

### Database best practices
1. **НЕ змінюйте схему** без дозволу
2. **Використовуйте міграції** для змін
3. **Тестуйте запити** перед production
4. **Моніторте performance**

---

**🎯 Головна мета**: Забезпечити ефективний workflow для розробки, використовуючи сучасну Docker архітектуру та зберігаючи можливість локальної розробки.

**🐳 Рекомендація**: Використовуйте Docker для стабільної роботи та локальне середовище для швидкої розробки. 