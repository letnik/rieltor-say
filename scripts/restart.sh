#!/bin/bash

# =============================================================================
# Rieltor Says - Universal Service Restarter
# =============================================================================
# 
# Універсальний скрипт для перезапуску сервісів проекту.
# Автоматично визначає що запущено (Docker або Local) та виконує відповідні дії.
#
# Автор: Rieltor Says Team
# Версія: 2.0.0
# Останнє оновлення: 2025-01-16
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Configuration
PROJECT_NAME="Rieltor Says"
PROJECT_VERSION="2.0.0"

# Main function
main() {
    echo -e "${CYAN}🔄 Перезапуск Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}==================================================${NC}"
    echo ""
    
    # Detect current environment
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Docker Environment виявлено - перезапускаю...${NC}"
            restart_docker_services
            ;;
        "local")
            echo -e "${CYAN}💻 Local Environment виявлено - перезапускаю...${NC}"
            restart_local_services
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo -e "${BLUE}💡 Запустіть сервіси: ${GREEN}./scripts/dev.sh${NC}"
            exit 1
            ;;
    esac
}

# Detect current environment
detect_environment() {
    # Check if Docker is available and running
    if docker info > /dev/null 2>&1; then
        # Check if Docker services are running
        if docker compose ps --services --filter "status=running" | grep -q "backend\|frontend" 2>/dev/null; then
            echo "docker"
            return 0
        fi
    fi
    
    # Check if Local Environment is running
    if check_port 8000 || check_port 3000 || check_port 5555; then
        echo "local"
        return 0
    fi
    
    echo "none"
    return 1
}

# Restart Docker services
restart_docker_services() {
    echo -e "${YELLOW}🛑 Зупиняю Docker сервіси...${NC}"
    
    # Stop all Docker services
    if docker compose down > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Docker сервіси зупинено${NC}"
    else
        echo -e "${RED}❌ Помилка зупинки Docker сервісів${NC}"
        return 1
    fi
    
    # Wait a moment
    echo -e "${BLUE}⏳ Очікування 3 секунди...${NC}"
    sleep 3
    
    # Start Docker services
    echo -e "${GREEN}🚀 Запускаю Docker сервіси...${NC}"
    
    if docker compose up -d > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Docker сервіси запущено${NC}"
    else
        echo -e "${RED}❌ Помилка запуску Docker сервісів${NC}"
        return 1
    fi
    
    # Wait for services to be ready
    echo -e "${BLUE}⏳ Очікування готовності сервісів...${NC}"
    sleep 10
    
    # Check status
    echo -e "${BLUE}🔍 Перевірка статусу...${NC}"
    if docker compose ps --services --filter "status=running" | grep -q "backend\|frontend"; then
        echo -e "${GREEN}✅ Docker сервіси успішно перезапущено!${NC}"
        echo ""
        echo -e "${BLUE}🌐 Доступні сервіси:${NC}"
        echo -e "   Frontend: http://localhost:3003"
        echo -e "   Backend:  http://localhost:8000"
        echo -e "   PostgreSQL: localhost:5432"
        echo -e "   Redis: localhost:6379"
    else
        echo -e "${RED}❌ Помилка перезапуску Docker сервісів${NC}"
        return 1
    fi
}

# Restart Local services
restart_local_services() {
    echo -e "${YELLOW}🛑 Зупиняю Local Environment...${NC}"
    
    # Stop all local services
    if ./scripts/stop.sh > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Local Environment зупинено${NC}"
    else
        echo -e "${RED}❌ Помилка зупинки Local Environment${NC}"
        return 1
    fi
    
    # Wait a moment
    echo -e "${BLUE}⏳ Очікування 3 секунди...${NC}"
    sleep 3
    
    # Start Local Environment
    echo -e "${GREEN}🚀 Запускаю Local Environment...${NC}"
    
    # Start backend
    echo -e "${BLUE}🔧 Запуск Backend...${NC}"
    cd backend
    npm run dev > ../logs/backend.log 2>&1 &
    local backend_pid=$!
    echo $backend_pid > ../logs/backend.pid
    cd ..
    
    # Start frontend
    echo -e "${BLUE}🎨 Запуск Frontend...${NC}"
    cd frontend
    npm run dev > ../logs/frontend.log 2>&1 &
    local frontend_pid=$!
    echo $frontend_pid > ../logs/frontend.pid
    cd ..
    
    # Start Prisma Studio
    echo -e "${BLUE}🗄️  Запуск Prisma Studio...${NC}"
    cd backend
    npx prisma studio --port 5555 > ../logs/prisma-studio.log 2>&1 &
    local prisma_pid=$!
    echo $prisma_pid > ../logs/prisma-studio.pid
    cd ..
    
    # Wait for services to be ready
    echo -e "${BLUE}⏳ Очікування готовності сервісів...${NC}"
    sleep 10
    
    # Check status
    echo -e "${BLUE}🔍 Перевірка статусу...${NC}"
    local backend_ok=false
    local frontend_ok=false
    local prisma_ok=false
    
    # Check backend
    if curl -s http://localhost:8000/health > /dev/null 2>&1; then
        backend_ok=true
        echo -e "${GREEN}✅ Backend запущений та відповідає${NC}"
    else
        echo -e "${RED}❌ Backend не відповідає${NC}"
    fi
    
    # Check frontend
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        frontend_ok=true
        echo -e "${GREEN}✅ Frontend запущений та відповідає${NC}"
    else
        echo -e "${RED}❌ Frontend не відповідає${NC}"
    fi
    
    # Check Prisma Studio
    if curl -s http://localhost:5555 > /dev/null 2>&1; then
        prisma_ok=true
        echo -e "${GREEN}✅ Prisma Studio запущений та відповідає${NC}"
    else
        echo -e "${RED}❌ Prisma Studio не відповідає${NC}"
    fi
    
    echo ""
    if [[ "$backend_ok" == true && "$frontend_ok" == true && "$prisma_ok" == true ]]; then
        echo -e "${GREEN}✅ Local Environment успішно перезапущено!${NC}"
        echo ""
        echo -e "${BLUE}🌐 Доступні сервіси:${NC}"
        echo -e "   Frontend: http://localhost:3000"
        echo -e "   Backend:  http://localhost:8000"
        echo -e "   Prisma Studio: http://localhost:5555"
    else
        echo -e "${YELLOW}⚠️  Local Environment перезапущено з попередженнями${NC}"
        echo -e "${BLUE}💡 Перевірте логи для деталей${NC}"
    fi
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@"
