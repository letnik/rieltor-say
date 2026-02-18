#!/bin/bash

# =============================================================================
# Rieltor Says - Universal Service Stopper
# =============================================================================
# 
# Універсальний скрипт для зупинки сервісів проекту.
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
    echo -e "${CYAN}🛑 Зупинка Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}================================================${NC}"
    echo ""
    
    # Detect current environment
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Docker Environment виявлено - зупиняю...${NC}"
            stop_docker_services
            ;;
        "local")
            echo -e "${CYAN}💻 Local Environment виявлено - зупиняю...${NC}"
            stop_local_services
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo -e "${BLUE}💡 Немає що зупиняти${NC}"
            exit 0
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

# Stop Docker services
stop_docker_services() {
    echo -e "${YELLOW}🛑 Зупиняю Docker сервіси...${NC}"
    
    # Stop all Docker services
    if docker compose down > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Docker сервіси зупинено${NC}"
    else
        echo -e "${RED}❌ Помилка зупинки Docker сервісів${NC}"
        return 1
    fi
    
    # Clean up Docker resources
    echo -e "${BLUE}🧹 Очищення Docker ресурсів...${NC}"
    
    # Remove stopped containers
    if docker container prune -f > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Зупинені контейнери видалено${NC}"
    fi
    
    # Remove unused networks
    if docker network prune -f > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Невикористовувані мережі видалено${NC}"
    fi
    
    echo ""
    echo -e "${GREEN}✅ Docker Environment успішно зупинено та очищено!${NC}"
    echo -e "${BLUE}💡 Для повторного запуску використайте: ${GREEN}./scripts/dev.sh${NC}"
}

# Stop Local services
stop_local_services() {
    echo -e "${YELLOW}🛑 Зупиняю Local Environment...${NC}"
    
    # Stop backend
    echo -e "${BLUE}🔧 Зупинка Backend...${NC}"
    if [ -f "logs/backend.pid" ]; then
        local backend_pid=$(cat logs/backend.pid 2>/dev/null)
        if [ ! -z "$backend_pid" ] && kill -0 $backend_pid 2>/dev/null; then
            kill -9 $backend_pid 2>/dev/null
            echo -e "${GREEN}✅ Backend зупинено (PID: $backend_pid)${NC}"
        else
            echo -e "${BLUE}ℹ️  Backend вже не працює${NC}"
        fi
        rm -f logs/backend.pid
    else
        echo -e "${BLUE}ℹ️  Backend PID файл не знайдено${NC}"
    fi
    
    # Stop frontend
    echo -e "${BLUE}🎨 Зупинка Frontend...${NC}"
    if [ -f "logs/frontend.pid" ]; then
        local frontend_pid=$(cat logs/frontend.pid 2>/dev/null)
        if [ ! -z "$frontend_pid" ] && kill -0 $frontend_pid 2>/dev/null; then
            kill -9 $frontend_pid 2>/dev/null
            echo -e "${GREEN}✅ Frontend зупинено (PID: $frontend_pid)${NC}"
        else
            echo -e "${BLUE}ℹ️  Frontend вже не працює${NC}"
        fi
        rm -f logs/frontend.pid
    else
        echo -e "${BLUE}ℹ️  Frontend PID файл не знайдено${NC}"
    fi
    
    # Stop Prisma Studio
    echo -e "${BLUE}🗄️  Зупинка Prisma Studio...${NC}"
    if [ -f "logs/prisma-studio.pid" ]; then
        local prisma_pid=$(cat logs/prisma-studio.pid 2>/dev/null)
        if [ ! -z "$prisma_pid" ] && kill -0 $prisma_pid 2>/dev/null; then
            kill -9 $prisma_pid 2>/dev/null
            echo -e "${GREEN}✅ Prisma Studio зупинено (PID: $prisma_pid)${NC}"
        else
            echo -e "${BLUE}ℹ️  Prisma Studio вже не працює${NC}"
        fi
        rm -f logs/prisma-studio.pid
    else
        echo -e "${BLUE}ℹ️  Prisma Studio PID файл не знайдено${NC}"
    fi
    
    # Kill any remaining processes on our ports
    echo -e "${BLUE}🔍 Перевірка залишкових процесів...${NC}"
    
    # Kill processes on port 8000 (backend)
    local backend_remaining=$(lsof -ti :8000 2>/dev/null)
    if [ ! -z "$backend_remaining" ]; then
        echo -e "${YELLOW}⚠️  Зупиняю процеси на порту 8000...${NC}"
        echo $backend_remaining | xargs kill -9 2>/dev/null
        echo -e "${GREEN}✅ Процеси на порту 8000 зупинено${NC}"
    fi
    
    # Kill processes on port 3000 (frontend)
    local frontend_remaining=$(lsof -ti :3000 2>/dev/null)
    if [ ! -z "$frontend_remaining" ]; then
        echo -e "${YELLOW}⚠️  Зупиняю процеси на порту 3000...${NC}"
        echo $frontend_remaining | xargs kill -9 2>/dev/null
        echo -e "${GREEN}✅ Процеси на порту 3000 зупинено${NC}"
    fi
    
    # Kill processes on port 5555 (prisma studio)
    local prisma_remaining=$(lsof -ti :5555 2>/dev/null)
    if [ ! -z "$prisma_remaining" ]; then
        echo -e "${YELLOW}⚠️  Зупиняю процеси на порту 5555...${NC}"
        echo $prisma_remaining | xargs kill -9 2>/dev/null
        echo -e "${GREEN}✅ Процеси на порту 5555 зупинено${NC}"
    fi
    
    echo ""
    echo -e "${GREEN}✅ Local Environment успішно зупинено!${NC}"
    echo -e "${BLUE}💡 Для повторного запуску використайте: ${GREEN}./scripts/dev.sh${NC}"
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@"
