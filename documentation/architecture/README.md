# 🏗️ Архітектура проекту Rieltor Says

## 📋 Огляд

Rieltor Says - це сучасна платформа для нерухомості, побудована на основі **мікросервісної архітектури** з використанням **Docker контейнерів**. Проект має гнучку архітектуру, що дозволяє розробникам вибирати між Docker та локальним середовищем.

## 🐳 Docker Architecture (Рекомендовано)

### Контейнери та сервіси

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   PostgreSQL    │    │     Redis       │
│   (Next.js)     │◄──►│   (Fastify)     │◄──►│   (Database)    │◄──►│    (Cache)      │
│   Port: 3003    │    │   Port: 8000    │    │   Port: 5432    │    │   Port: 6379    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Docker Compose структура

```yaml
services:
  postgres:     # База даних PostgreSQL
  redis:        # Кеш Redis
  backend:      # Fastify API сервер
  frontend:     # Next.js додаток
```

### Переваги Docker архітектури

- ✅ **Повна ізоляція** середовища
- ✅ **PostgreSQL** замість SQLite
- ✅ **Redis кеш** для продуктивності
- ✅ **Health checks** та автоматичне відновлення
- ✅ **Легке розгортання** та масштабування
- ✅ **Консистентне середовище** на всіх машинах

## 💻 Local Development Architecture

### Локальні сервіси

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Prisma        │
│   (Next.js)     │◄──►│   (Fastify)     │◄──►│   Studio        │
│   Port: 3000    │    │   Port: 8000    │    │   Port: 5555    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Переваги локальної розробки

- ⚡ **Швидкий запуск** без Docker build
- ⚡ **Hot-reload** для миттєвих змін
- ⚡ **Прямий доступ** до логів та файлів
- ⚡ **Гнучкість** налаштування

## 🔄 Гібридна архітектура

Проект підтримує **обидва режими** одночасно:

### Запуск з вибором режиму
```bash
./scripts/dev.sh
# Пропонує вибір:
# 1. 🐳 Docker Environment
# 2. 💻 Local Environment
# 3. 🚪 Вихід
```

### Прямий запуск
```bash
# Docker
./scripts/docker-dev.sh

# Local
./scripts/dev.sh  # вибір опції 2
```

## 🏗️ Детальна архітектура

### Frontend Architecture
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API
- **TypeScript**: Строга типізація

### Backend Architecture
- **Runtime**: Node.js 20
- **Framework**: Fastify 4.0
- **Database**: Prisma ORM
- **Authentication**: JWT + Refresh tokens

### Database Architecture
- **Primary**: PostgreSQL 16
- **Cache**: Redis 7
- **ORM**: Prisma
- **Migrations**: Автоматичні при Docker запуску

## 📁 Структура проекту

```
rieltor-says/
├── backend/                 # Fastify API сервер
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Custom middleware
│   │   └── prisma/         # Database schema
│   ├── Dockerfile          # Multi-stage Docker build
│   └── .dockerignore       # Docker exclusions
├── frontend/               # Next.js web client
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── shared/        # Shared utilities
│   │   ├── entities/      # Business entities
│   │   ├── features/      # Business features
│   │   └── widgets/       # UI widgets
│   ├── Dockerfile         # Multi-stage Docker build
│   └── .dockerignore      # Docker exclusions
├── scripts/               # Management scripts
│   ├── dev.sh             # Launcher з вибором режиму
│   ├── docker-dev.sh      # Docker запуск
│   ├── docker-stop.sh     # Docker зупинка
│   ├── docker-status.sh   # Docker статус
│   └── docker-cleanup.sh  # Docker очищення
├── docker-compose.yml     # Docker orchestration
├── .gitignore            # Git exclusions
└── documentation/         # Project documentation
```

## 🚀 Deployment Architecture

### Development
- **Docker Compose** для локальної розробки
- **Volume mounts** для hot-reload
- **Health checks** для моніторингу

### Production (Планується)
- **Docker Swarm** або **Kubernetes**
- **Load balancing** та **auto-scaling**
- **Monitoring** та **logging**
- **CI/CD** pipeline

## 🔧 Технологічний стек

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Reverse Proxy**: Nginx (планується)

### Development Tools
- **Package Manager**: npm
- **Build Tools**: TypeScript, Webpack
- **Testing**: Jest, React Testing Library
- **Linting**: ESLint, Prettier

### Monitoring & Logging
- **Health Checks**: Docker health checks
- **Logging**: Structured logging
- **Metrics**: Prometheus (планується)
- **Tracing**: OpenTelemetry (планується)

## 📊 Performance & Scalability

### Current Performance
- **Backend**: Fastify (high-performance)
- **Database**: PostgreSQL з оптимізацією
- **Cache**: Redis для швидкого доступу
- **Frontend**: Next.js з оптимізацією

### Scalability Features
- **Horizontal scaling** через Docker
- **Database connection pooling**
- **Redis clustering** (планується)
- **CDN integration** (планується)

## 🔒 Security Architecture

### Authentication & Authorization
- **JWT tokens** з refresh механізмом
- **Role-based access control** (RBAC)
- **Secure password hashing**
- **Rate limiting** та **CORS**

### Data Protection
- **Database encryption** (планується)
- **API rate limiting**
- **Input validation** та **sanitization**
- **HTTPS enforcement**

## 📈 Monitoring & Observability

### Health Monitoring
- **Docker health checks** для всіх сервісів
- **API health endpoints**
- **Database connection monitoring**
- **Service availability tracking**

### Logging Strategy
- **Structured logging** (JSON format)
- **Log levels** (ERROR, WARN, INFO, DEBUG)
- **Centralized logging** (планується)
- **Log rotation** та **retention**

## 🚀 Getting Started

### Prerequisites
- Docker Desktop
- Node.js 20+ (для локальної розробки)
- Git

### Quick Start
```bash
# Clone repository
git clone <repository-url>
cd rieltor-says

# Docker (рекомендовано)
./scripts/docker-dev.sh

# Local
./scripts/dev.sh  # вибір опції 2
```

### Development Workflow
1. **Choose environment** (Docker/Local)
2. **Make changes** в коді
3. **Hot-reload** автоматично оновлює зміни
4. **Test** функціональність
5. **Commit** змін

## 🔄 Migration History

### Docker Migration (Август 2025)
- ✅ Перехід на Docker контейнери
- ✅ PostgreSQL замість SQLite
- ✅ Redis кеш інтеграція
- ✅ Health checks та моніторинг
- ✅ Multi-stage Docker builds
- ✅ Централізоване управління скриптами

### Previous Architecture
- ❌ Локальні сервіси
- ❌ SQLite база даних
- ❌ Розкидані логи та PID файли
- ❌ Складність налаштування

## 📚 Додаткова документація

- [Frontend Architecture](frontend_architecture.md)
- [Backend Architecture](backend_architecture.md)
- [Database Architecture](database_architecture.md)
- [SEO Architecture](seo_architecture.md)
- [AI Instructions](../instruction_ai/README.md)
- [Project Tasks](../tasks/README.md)

## 🤝 Contributing

### Development Guidelines
1. **Choose appropriate environment** для завдання
2. **Follow coding standards** та **TypeScript** правила
3. **Write tests** для нової функціональності
4. **Update documentation** при зміні архітектури
5. **Use conventional commits** для Git

### Architecture Decisions
- **Document changes** в архітектурі
- **Consider trade-offs** між Docker та Local
- **Plan for scalability** та **maintainability**
- **Follow microservices principles**

---

**🎯 Рекомендація**: Використовуйте Docker для стабільної роботи та локальне середовище для швидкої розробки. Обидва режими підтримуються та мають свої переваги. 