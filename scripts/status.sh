#!/bin/bash

# =============================================================================
# Rieltor Says - Universal Service Status Checker
# =============================================================================
# 
# Універсальний скрипт для перевірки статусу сервісів проекту.
# Автоматично визначає що запущено (Docker або Local) та показує відповідну інформацію.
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
    echo -e "${CYAN}📊 Статус Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}==============================================${NC}"
    echo ""
    
    # Detect current environment
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Docker Environment виявлено - показую статус...${NC}"
            show_docker_status
            ;;
        "local")
            echo -e "${CYAN}💻 Local Environment виявлено - показую статус...${NC}"
            show_local_status
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            show_no_environment_status
            ;;
    esac
    
    echo ""
    show_overall_status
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

# Show Docker status
show_docker_status() {
    echo ""
    echo -e "${BLUE}🐳 Docker сервіси:${NC}"
    
    # Get Docker services status
    local services_status=$(docker compose ps --format "table {{.Service}}\t{{.Status}}\t{{.Ports}}" 2>/dev/null)
    if [ ! -z "$services_status" ]; then
        echo "$services_status"
    else
        echo -e "${RED}❌ Не вдалося отримати статус Docker сервісів${NC}"
        return 1
    fi
    
    echo ""
    echo -e "${BLUE}🔍 Health checks:${NC}"
    
    # Check backend health
    if curl -s http://localhost:8000/health > /dev/null 2>&1; then
        echo -e "   Backend: ✅ http://localhost:8000/health"
    else
        echo -e "   Backend: ❌ http://localhost:8000/health"
    fi
    
    # Check frontend
    if curl -s http://localhost:3003 > /dev/null 2>&1; then
        echo -e "   Frontend: ✅ http://localhost:3003"
    else
        echo -e "   Frontend: ❌ http://localhost:3003"
    fi
    
    # Check PostgreSQL
    if docker compose exec -T postgres pg_isready -U postgres > /dev/null 2>&1; then
        echo -e "   PostgreSQL: ✅ localhost:5432"
    else
        echo -e "   PostgreSQL: ❌ localhost:5432"
    fi
    
    # Check Redis
    if docker compose exec -T redis redis-cli ping > /dev/null 2>&1; then
        echo -e "   Redis: ✅ localhost:6379"
    else
        echo -e "   Redis: ❌ localhost:6379"
    fi
    
    echo ""
    echo -e "${BLUE}📊 Docker ресурси:${NC}"
    
    # Show Docker resource usage
    local containers_running=$(docker ps --format "{{.Names}}" | wc -l)
    local containers_total=$(docker ps -a --format "{{.Names}}" | wc -l)
    echo -e "   Контейнери: $containers_running запущено / $containers_total всього"
    
    local images_count=$(docker images --format "{{.Repository}}" | wc -l)
    echo -e "   Образів: $images_count"
    
    local volumes_count=$(docker volume ls --format "{{.Name}}" | wc -l)
    echo -e "   Volumes: $volumes_count"
}

# Show Local status
show_local_status() {
    echo ""
    echo -e "${BLUE}💻 Local сервіси:${NC}"
    
    # Check Backend
    echo -e "${BLUE}🔧 Backend (порт 8000):${NC}"
    if curl -s http://localhost:8000/health > /dev/null 2>&1; then
        echo -e "   ✅ Запущений та відповідає"
        echo -e "   🌐 URL: http://localhost:8000"
    else
        echo -e "   ❌ Не запущений або не відповідає"
    fi
    echo ""
    
    # Check Frontend
    echo -e "${BLUE}🎨 Frontend (порт 3000):${NC}"
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        echo -e "   ✅ Запущений та відповідає"
        echo -e "   🌐 URL: http://localhost:3000"
    else
        echo -e "   ❌ Не запущений або не відповідає"
    fi
    echo ""
    
    # Check Prisma Studio
    echo -e "${BLUE}🗄️  Prisma Studio (порт 5555):${NC}"
    if curl -s http://localhost:5555 > /dev/null 2>&1; then
        echo -e "   ✅ Запущений та відповідає"
        echo -e "   🌐 URL: http://localhost:5555"
    else
        echo -e "   ❌ Не запущений або не відповідає"
    fi
    echo ""
    
    # Check running processes
    echo -e "${BLUE}📋 Запущені процеси:${NC}"
    if ps aux | grep -q "tsx watch src/index.ts"; then
        echo -e "   Backend: ✅ tsx watch src/index.ts"
    else
        echo -e "   Backend: ❌ Не запущений"
    fi
    
    if ps aux | grep -q "next dev"; then
        echo -e "   Frontend: ✅ next dev"
    else
        echo -e "   Frontend: ❌ Не запущений"
    fi
    
    if ps aux | grep -q "prisma studio"; then
        echo -e "   Prisma Studio: ✅ prisma studio"
    else
        echo -e "   Prisma Studio: ❌ Не запущений"
    fi
    
    echo ""
    echo -e "${BLUE}💡 Для запуску Local Environment використовуйте:${NC}"
    echo -e "   Backend: cd backend && npm run dev"
    echo -e "   Frontend: cd frontend && npm run dev"
    echo -e "   Prisma Studio: npx prisma studio"
    echo -e "   Або використайте: ./scripts/dev.sh та виберіть опцію 2"
}

# Show no environment status
show_no_environment_status() {
    echo ""
    echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
    echo ""
    echo -e "${BLUE}🎯 Доступні режими запуску:${NC}"
    echo -e "   1. 🐳 Docker Environment (рекомендовано)"
    echo -e "      ./scripts/docker-dev.sh"
    echo -e ""
    echo -e "   2. 💻 Local Environment"
    echo -e "      ./scripts/dev.sh (виберіть опцію 2)"
    echo -e ""
    echo -e "   3. 🚀 Інтерактивне меню"
    echo -e "      ./scripts/dev.sh"
}

# Show overall status
show_overall_status() {
    echo -e "${CYAN}📋 Загальний статус:${NC}"
    echo -e "${CYAN}===================${NC}"
    
    local env=$(detect_environment)
    
    if [[ "$env" == "docker" ]]; then
        echo -e "${GREEN}🎉 Docker Environment працює!${NC}"
        echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3003"
        echo -e "${BLUE}🔧 Backend:${NC}  http://localhost:8000"
        echo -e "${BLUE}🗄️  PostgreSQL:${NC} localhost:5432"
        echo -e "${BLUE}🌐 Redis:${NC} localhost:6379"
    elif [[ "$env" == "local" ]]; then
        echo -e "${GREEN}🎉 Local Environment працює!${NC}"
        echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3000"
        echo -e "${BLUE}🔧 Backend:${NC}  http://localhost:8000"
        echo -e "${BLUE}📚 Prisma Studio:${NC} http://localhost:5555"
        echo -e "${BLUE}🗄️  База даних:${NC} SQLite (dev.db)"
    else
        echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
        echo -e "${BLUE}💡 Запустіть сервіси: ${GREEN}./scripts/dev.sh${NC}"
    fi
    
    echo ""
    echo -e "${BLUE}🛠️  Доступні команди:${NC}"
    echo -e "   ./scripts/status.sh    # Перевірка статусу"
    echo -e "   ./scripts/stop.sh      # Зупинка сервісів"
    echo -e "   ./scripts/restart.sh   # Перезапуск сервісів"
    echo -e "   ./scripts/logs.sh      # Показ логів"
    echo -e "   ./scripts/manage.sh    # Універсальний менеджер"
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@"
