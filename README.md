# Rieltor Says

[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![Fastify](https://img.shields.io/badge/Fastify-4.0-orange.svg)](https://fastify.io/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-purple.svg)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)

> Платформа для ріелторів: сучасна дошка оголошень з унікальними можливостями модерації, об'єднання об'єктів та вибору ріелтора.

## ✨ Features

- 🏠 **Управління оголошеннями** - Створення, редагування, модерація
- 🔍 **Розширений пошук** - Фільтри, геолокація, збереження запитів
- 👥 **Система ролей** - Ріелтори, клієнти, адміністратори
- 💬 **Внутрішні повідомлення** - Комунікація між користувачами
- 📊 **Аналітика та звіти** - Статистика, метрики, експорт
- 🔐 **Безпечна авторизація** - JWT + Refresh tokens
- 📱 **Responsive дизайн** - Адаптивність для всіх пристроїв

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 8+
- Git

### Installation
```bash
# Clone repository
git clone https://github.com/your-username/rieltor-says.git
cd rieltor-says

# Install dependencies
npm run install:all

# Start development environment
./scripts/dev.sh
```

### Development Commands
```bash
./scripts/dev.sh                      # Start all services
./scripts/status.sh                   # Check system status
./scripts/logs.sh                     # View logs
./scripts/stop.sh                     # Stop all services
```

## 🎯 Services

| Service | URL | Technology |
|---------|-----|------------|
| **Frontend** | http://localhost:3000 | Next.js 15 + TypeScript + Tailwind CSS |
| **Backend** | http://localhost:8000 | Fastify + Prisma + TypeScript |
| **Database** | SQLite | Prisma ORM |
| **Prisma Studio** | http://localhost:5555 | Database GUI |

## 🎮 Test Data

### Default Users
| Role | Email | Password |
|------|-------|----------|
| **Realtor** | `realtor@test.com` | `password123` |
| **Client** | `client@test.com` | `password123` |

## 🏗️ Architecture

### Frontend (Feature-Sliced Design)
```
frontend/src/
├── app/                 # Next.js App Router
├── shared/              # Shared utilities, types, UI components
├── entities/            # Business entities (User, Property, etc.)
├── features/            # Business features (auth, search, etc.)
├── widgets/             # Complex UI blocks
└── styles/              # Global styles
```

### Backend (Layered Architecture)
```
backend/src/
├── routes/              # API endpoints
├── services/            # Business logic
├── middleware/          # Custom middleware
├── utils/               # Utilities (logger, validators)
├── types/               # TypeScript types
└── prisma/              # Database schema & migrations
```

## 🧪 Testing

### Test Structure
- **Frontend unit/integration tests**: `frontend/src/Component.test.tsx`
- **Backend unit/integration tests**: `backend/src/services/Service.test.ts`
- **API/manual tests**: `backend/tests/`
- **Experimental tests**: `_sandbox/tests/`

### Running Tests
```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && npm test

# All tests
npm test
```

📖 **Детальна документація**: [TESTING.md](./TESTING.md)

## 📝 Logging

### Log Structure
- **Backend logs**: `backend/logs/` (errors.log, access.log, system.log, etc.)
- **Frontend logs**: `frontend/logs/` (ui.log, errors.log, etc.)
- **General logs**: `logs/` (chat history, changelog)

### Log Levels
- `ERROR` - Critical errors and failures
- `WARN` - Warning messages
- `INFO` - General information
- `DEBUG` - Debug information (development only)

## 📚 Documentation

### Core Documentation
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Development guidelines
- **[COMMANDS.md](./COMMANDS.md)** - Complete command reference
- **[instruction/](./instruction/)** - Project documentation

### Architecture & Tasks
- **[Architecture](./instruction/architecture/)** - System architecture
- **[Tasks](./instruction/tasks/)** - Task management
- **[Sprints](./instruction/tasks/sprints/)** - Sprint planning

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.0
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API
- **Testing**: Jest + React Testing Library

### Backend
- **Runtime**: Node.js 20
- **Framework**: Fastify 4.0
- **Language**: TypeScript 5.0
- **Database**: Prisma ORM
- **Authentication**: JWT + Refresh tokens

### DevOps
- **Containerization**: Docker + Docker Compose
- **Scripts**: Bash scripts for automation
- **Logging**: Structured logging with rotation
- **Backup**: Automatic backup system

## 📁 Project Structure

```
rieltor-says/
├── backend/                 # Fastify API server
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utilities (logger, etc.)
│   │   └── prisma/         # Database schema
│   └── logs/               # Backend logs
├── frontend/               # Next.js web client
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── shared/        # Shared utilities
│   │   ├── entities/      # Business entities
│   │   ├── features/      # Business features
│   │   └── widgets/       # UI widgets
│   └── logs/              # Frontend logs
├── instruction/            # Project documentation
├── scripts/               # Management scripts
├── logs/                  # General logs
├── _dump/                 # Backup files
├── _sandbox/              # Experimental code
└── docker-compose.yml     # Docker orchestration
```

## 🔧 Development

### Environment Setup
```bash
# Development
NODE_ENV=development
DATABASE_URL="file:./dev.db"

# Production
NODE_ENV=production
DATABASE_URL="postgresql://..."
```

### Database Management
```bash
# Reset database
npm run db:reset

# Open Prisma Studio
npm run db:studio

# Run migrations
cd backend && npx prisma migrate dev
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- **Frontend**: ESLint + Prettier
- **Backend**: ESLint + Prettier
- **TypeScript**: Strict mode enabled
- **Commits**: Conventional Commits

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [instruction/](./instruction/)
- **Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Chat History**: [logs/_chat_history.md](./logs/_chat_history.md)

---

**Made with ❤️ for Ukrainian real estate market** 