#!/bin/bash

# =============================================================================
# Rieltor Says - Development Environment Launcher
# =============================================================================
# 
# Головний скрипт для запуску проекту з вибором режиму розробки.
# Підтримує гібридну архітектуру: Docker та Local середовища.
#
# Використання:
#   ./scripts/dev.sh                    # Інтерактивний вибір режиму
#   ./scripts/dev.sh --docker          # Прямий запуск Docker
#   ./scripts/dev.sh --local           # Прямий запуск Local
#   ./scripts/dev.sh --auto            # Автоматичний вибір
#   ./scripts/dev.sh --help            # Довідка
#   ./scripts/dev.sh --status          # Перевірка статусу
#   ./scripts/dev.sh --restart         # Перезапуск поточного режиму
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
DEFAULT_TIMEOUT=30

# Colors for better UX
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Main function
main() {
    # Parse command line arguments
    case "${1:-}" in
        "--help"|"-h")
            show_help
            exit 0
            ;;
        "--docker"|"-d")
            echo -e "\n${GREEN}🐳 Запускаю Docker Environment...${NC}"
            ./scripts/docker-dev.sh
            exit $?
            ;;
        "--local"|"-l")
            echo -e "\n${GREEN}💻 Запускаю Local Environment...${NC}"
            start_local_environment
            exit $?
            ;;
        "--auto"|"-a")
            echo -e "\n${GREEN}🤖 Автоматичний вибір режиму...${NC}"
            auto_select_environment
            exit $?
            ;;
        "--status"|"-s")
            echo -e "\n${GREEN}📊 Перевірка статусу...${NC}"
            check_all_status
            exit $?
            ;;
        "--restart"|"-r")
            echo -e "\n${GREEN}🔄 Перезапуск поточного режиму...${NC}"
            restart_current_environment
            exit $?
            ;;
        "--version"|"-v")
            show_version
            exit 0
            ;;
        "")
            # Interactive mode
            show_interactive_menu
            ;;
        *)
            echo -e "${RED}❌ Невідомий параметр: $1${NC}"
            echo ""
            show_help
            exit 1
            ;;
    esac
}

# Show help information
show_help() {
    echo -e "${CYAN}🚀 $PROJECT_NAME - Development Environment Launcher${NC}"
    echo -e "${CYAN}================================================${NC}"
    echo ""
    echo -e "${BLUE}Використання:${NC}"
    echo -e "  ${GREEN}./scripts/dev.sh${NC}                    # Інтерактивний вибір режиму"
    echo -e "  ${GREEN}./scripts/dev.sh --docker${NC}          # Прямий запуск Docker"
    echo -e "  ${GREEN}./scripts/dev.sh --local${NC}           # Прямий запуск Local"
    echo -e "  ${GREEN}./scripts/dev.sh --auto${NC}            # Автоматичний вибір"
    echo -e "  ${GREEN}./scripts/dev.sh --status${NC}          # Перевірка статусу"
    echo -e "  ${GREEN}./scripts/dev.sh --restart${NC}         # Перезапуск поточного режиму"
    echo -e "  ${GREEN}./scripts/dev.sh --help${NC}            # Ця довідка"
    echo -e "  ${GREEN}./scripts/dev.sh --version${NC}         # Версія скрипта"
    echo ""
    echo -e "${BLUE}Режими роботи:${NC}"
    echo -e "  ${GREEN}🐳 Docker Environment${NC} - повне середовище з PostgreSQL + Redis"
    echo -e "  ${GREEN}💻 Local Environment${NC} - швидкий запуск для розробки"
    echo ""
    echo -e "${BLUE}Приклади:${NC}"
    echo -e "  # Перший запуск (рекомендовано)"
    echo -e "  ${GREEN}./scripts/dev.sh --docker${NC}"
    echo ""
    echo -e "  # Швидка розробка"
    echo -e "  ${GREEN}./scripts/dev.sh --local${NC}"
    echo ""
    echo -e "  # Перевірка статусу"
    echo -e "  ${GREEN}./scripts/dev.sh --status${NC}"
}

# Show version information
show_version() {
    echo -e "${CYAN}🚀 $PROJECT_NAME - Development Environment Launcher${NC}"
    echo -e "${CYAN}================================================${NC}"
    echo -e "${BLUE}Версія:${NC} $PROJECT_VERSION"
    echo -e "${BLUE}Дата:${NC} 2025-01-16"
    echo -e "${BLUE}Автор:${NC} Rieltor Says Team"
    echo ""
    echo -e "${GREEN}Підтримувані режими:${NC}"
    echo -e "  🐳 Docker Environment (рекомендовано)"
    echo -e "  💻 Local Environment (для швидкої розробки)"
}

# Show interactive menu
show_interactive_menu() {
    echo -e "${CYAN}🚀 $PROJECT_NAME - Development Environment Launcher${NC}"
    echo -e "${CYAN}================================================${NC}"
    
    # Validate project structure
    validate_project
    
    # Show environment options
    show_environment_options
    
    # Get user choice
    local choice
    read -p "🎯 Виберіть режим розробки (1-4): " choice
    
    case $choice in
        1)
            echo -e "\n${GREEN}🐳 Запускаю Docker Environment...${NC}"
            ./scripts/docker-dev.sh
            ;;
        2)
            echo -e "\n${GREEN}💻 Запускаю Local Environment...${NC}"
            start_local_environment
            ;;
        3)
            echo -e "\n${GREEN}📊 Перевірка статусу...${NC}"
            check_all_status
            ;;
        4)
            echo -e "\n${BLUE}ℹ️  Вихід${NC}"
            exit 0
            ;;
        *)
            echo -e "\n${RED}❌ Невірний вибір. Спробуйте знову.${NC}"
            main
            ;;
    esac
}

# Show environment options
show_environment_options() {
    echo -e "\n${BLUE}📋 Доступні режими розробки:${NC}"
    echo -e "${CYAN}========================================${NC}"
    echo -e "${GREEN}1. 🐳 Docker Environment${NC}"
    echo -e "   ✅ Повна ізоляція середовища"
    echo -e "   ✅ PostgreSQL + Redis"
    echo -e "   ✅ Легке розгортання"
    echo -e "   ✅ Консистентне середовище"
    echo -e "   ✅ Health checks та моніторинг"
    echo -e ""
    echo -e "${YELLOW}2. 💻 Local Environment${NC}"
    echo -e "   ⚡ Швидкий запуск"
    echo -e "   ⚡ Hot-reload"
    echo -e "   ⚡ Прямий доступ до логів"
    echo -e "   ⚡ Prisma Studio"
    echo -e "   ⚠️  Потребує локальних залежностей"
    echo -e ""
    echo -e "${BLUE}3. 📊 Перевірка статусу${NC}"
    echo -e "   🔍 Статус всіх сервісів"
    echo -e "   📈 Health checks"
    echo -e "   📋 Детальна інформація"
    echo -e ""
    echo -e "${BLUE}4. 🚪 Вихід${NC}"
    echo -e "${CYAN}========================================${NC}"
}

# Validate project structure
validate_project() {
    echo -e "${BLUE}🔍 Перевірка структури проекту...${NC}"
    
    local missing_files=()
    
    # Check essential files
    [[ ! -f "docker-compose.yml" ]] && missing_files+=("docker-compose.yml")
    [[ ! -f "backend/package.json" ]] && missing_files+=("backend/package.json")
    [[ ! -f "frontend/package.json" ]] && missing_files+=("frontend/package.json")
    [[ ! -f "scripts/docker-dev.sh" ]] && missing_files+=("scripts/docker-dev.sh")
    
    if [[ ${#missing_files[@]} -gt 0 ]]; then
        echo -e "${RED}❌ Відсутні важливі файли:${NC}"
        for file in "${missing_files[@]}"; do
            echo -e "   ${RED}• $file${NC}"
        done
        echo -e "${YELLOW}💡 Переконайтеся, що ви знаходитесь в корені проекту${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Структура проекту в порядку${NC}"
}

# Start local environment (original functionality)
start_local_environment() {
    echo -e "${CYAN}💻 $PROJECT_NAME - Local Development Environment${NC}"
    echo -e "${CYAN}===============================================${NC}"
    
    # Setup directories
    setup_directories
    
    # Check dependencies
    check_dependencies
    
    # Start services
    start_local_services
    
    # Show success message
    show_local_success_message
}

# Setup necessary directories
setup_directories() {
    echo -e "${BLUE}📁 Налаштування директорій...${NC}"
    
    # Create logs directory
    mkdir -p logs
    echo -e "   ${GREEN}✅ logs/ директорія готова${NC}"
    
    # Create backend logs
    mkdir -p backend/logs
    echo -e "   ${GREEN}✅ backend/logs/ директорія готова${NC}"
    
    # Create frontend logs
    mkdir -p frontend/logs
    echo -e "   ${GREEN}✅ frontend/logs/ директорія готова${NC}"
}

# Check dependencies
check_dependencies() {
    echo -e "${BLUE}🔍 Перевірка залежностей...${NC}"
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js не знайдено${NC}"
        echo -e "${YELLOW}💡 Встановіть Node.js 20+ з https://nodejs.org${NC}"
        exit 1
    fi
    
    local node_version=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [[ $node_version -lt 20 ]]; then
        echo -e "${YELLOW}⚠️  Node.js версія $node_version. Рекомендується 20+${NC}"
    else
        echo -e "   ${GREEN}✅ Node.js $(node --version)${NC}"
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}❌ npm не знайдено${NC}"
        exit 1
    fi
    echo -e "   ${GREEN}✅ npm $(npm --version)${NC}"
    
    # Check if dependencies are installed
    if [[ ! -d "backend/node_modules" ]]; then
        echo -e "${YELLOW}⚠️  Backend залежності не встановлені${NC}"
        echo -e "${BLUE}📦 Встановлення backend залежностей...${NC}"
        cd backend && npm install && cd ..
    fi
    
    if [[ ! -d "frontend/node_modules" ]]; then
        echo -e "${YELLOW}⚠️  Frontend залежності не встановлені${NC}"
        echo -e "${BLUE}📦 Встановлення frontend залежностей...${NC}"
        cd frontend && npm install && cd ..
    fi
}

# Start local services
start_local_services() {
    echo -e "${BLUE}🚀 Запуск локальних сервісів...${NC}"
    
    # Start backend
    start_backend_service
    
    # Start frontend
    start_frontend_service
    
    # Start Prisma Studio
    start_prisma_studio
}

# Start backend service
start_backend_service() {
    echo -e "${BLUE}🔧 Запуск Backend API...${NC}"
    
    if [[ -f "logs/backend.pid" ]]; then
        local pid=$(cat logs/backend.pid)
        if kill -0 $pid 2>/dev/null; then
            echo -e "   ${YELLOW}⚠️  Backend вже запущений (PID: $pid)${NC}"
            return 0
        else
            rm -f logs/backend.pid
        fi
    fi
    
    cd backend
    nohup npm run dev > ../logs/backend.log 2>&1 &
    local backend_pid=$!
    echo $backend_pid > ../logs/backend.pid
    cd ..
    
    echo -e "   ${GREEN}✅ Backend запущений (PID: $backend_pid)${NC}"
    
    # Wait for backend to be ready
    wait_for_service "http://localhost:8000/health" "Backend API" 30
}

# Start frontend service
start_frontend_service() {
    echo -e "${BLUE}📱 Запуск Frontend...${NC}"
    
    if [[ -f "logs/frontend.pid" ]]; then
        local pid=$(cat logs/frontend.pid)
        if kill -0 $pid 2>/dev/null; then
            echo -e "   ${YELLOW}⚠️  Frontend вже запущений (PID: $pid)${NC}"
            return 0
        else
            rm -f logs/frontend.pid
        fi
    fi
    
    cd frontend
    nohup npm run dev > ../logs/frontend.log 2>&1 &
    local frontend_pid=$!
    echo $frontend_pid > ../logs/frontend.pid
    cd ..
    
    echo -e "   ${GREEN}✅ Frontend запущений (PID: $frontend_pid)${NC}"
    
    # Wait for frontend to be ready
    wait_for_service "http://localhost:3000" "Frontend" 30
}

# Start Prisma Studio
start_prisma_studio() {
    echo -e "${BLUE}📚 Запуск Prisma Studio...${NC}"
    
    if [[ -f "logs/prisma-studio.pid" ]]; then
        local pid=$(cat logs/prisma-studio.pid)
        if kill -0 $pid 2>/dev/null; then
            echo -e "   ${YELLOW}⚠️  Prisma Studio вже запущений (PID: $pid)${NC}"
            return 0
        else
            rm -f logs/prisma-studio.pid
        fi
    fi
    
    cd backend
    nohup npx prisma studio > ../logs/prisma-studio.log 2>&1 &
    local prisma_pid=$!
    echo $prisma_pid > ../logs/prisma-studio.pid
    cd ..
    
    echo -e "   ${GREEN}✅ Prisma Studio запущений (PID: $prisma_pid)${NC}"
    
    # Wait for Prisma Studio to be ready
    wait_for_service "http://localhost:5555" "Prisma Studio" 15
}

# Wait for service to be ready
wait_for_service() {
    local url=$1
    local service_name=$2
    local timeout=${3:-30}
    
    echo -e "   ${BLUE}⏳ Очікування готовності $service_name...${NC}"
    
    local start_time=$(date +%s)
    local end_time=$((start_time + timeout))
    
    while [[ $(date +%s) -lt $end_time ]]; do
        if curl -s "$url" > /dev/null 2>&1; then
            echo -e "   ${GREEN}✅ $service_name готовий!${NC}"
            return 0
        fi
        
        echo -n "."
        sleep 1
    done
    
    echo -e "\n   ${RED}❌ $service_name не готовий за $timeout секунд${NC}"
    return 1
}

# Show local success message
show_local_success_message() {
    echo ""
    echo -e "${CYAN}========================================${NC}"
    echo -e "${GREEN}🎉 Local Environment успішно запущений!${NC}"
    echo -e "${CYAN}========================================${NC}"
    echo ""
    echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3000"
    echo -e "${BLUE}🔧 Backend:${NC}  http://localhost:8000"
    echo -e "${BLUE}📚 Prisma Studio:${NC} http://localhost:5555"
    echo -e "${BLUE}📊 API Health:${NC} http://localhost:8000/health"
    echo ""
    echo -e "${BLUE}📋 Корисні команди:${NC}"
    echo -e "   ${GREEN}./scripts/status.sh${NC} - перевірка статусу"
    echo -e "   ${GREEN}./scripts/logs.sh${NC} - перегляд логів"
    echo -e "   ${GREEN}./scripts/stop.sh${NC} - зупинка сервісів"
    echo -e "   ${GREEN}./scripts/restart.sh${NC} - перезапуск сервісів"
    echo ""
    echo -e "${YELLOW}💡 Для зупинки: ${GREEN}./scripts/stop.sh${NC}"
    echo -e "${YELLOW}💡 Для перезапуску: ${GREEN}./scripts/restart.sh${NC}"
    echo -e "${YELLOW}💡 Для перегляду логів: ${GREEN}./scripts/logs.sh -f${NC}"
    echo ""
    echo -e "${CYAN}========================================${NC}"
}

# Auto-select environment
auto_select_environment() {
    echo -e "${BLUE}🤖 Автоматичний вибір режиму...${NC}"
    
    # Check if Docker is running
    if docker info > /dev/null 2>&1; then
        echo -e "   ${GREEN}✅ Docker доступний${NC}"
        
        # Check if services are already running
        if docker compose ps --services --filter "status=running" | grep -q "backend\|frontend"; then
            echo -e "   ${BLUE}📊 Docker сервіси вже запущені${NC}"
            ./scripts/docker-status.sh
            return 0
        fi
        
        echo -e "   ${GREEN}🐳 Запускаю Docker Environment...${NC}"
        ./scripts/docker-dev.sh
    else
        echo -e "   ${YELLOW}⚠️  Docker недоступний${NC}"
        echo -e "   ${GREEN}💻 Запускаю Local Environment...${NC}"
        start_local_environment
    fi
}

# Check all status
check_all_status() {
    echo -e "${BLUE}📊 Перевірка статусу всіх середовищ...${NC}"
    
    # Check Docker status
    if docker info > /dev/null 2>&1; then
        echo -e "\n${CYAN}🐳 Docker Environment:${NC}"
        ./scripts/docker-status.sh
    else
        echo -e "\n${CYAN}🐳 Docker Environment:${NC}"
        echo -e "   ${RED}❌ Docker не запущений${NC}"
    fi
    
    echo ""
    
    # Check Local status
    echo -e "${CYAN}💻 Local Environment:${NC}"
    ./scripts/status.sh
}

# Restart current environment
restart_current_environment() {
    echo -e "${BLUE}🔄 Перезапуск поточного режиму...${NC}"
    
    # Check if Docker services are running
    if docker compose ps --services --filter "status=running" | grep -q "backend\|frontend"; then
        echo -e "   ${GREEN}🐳 Перезапуск Docker Environment...${NC}"
        ./scripts/docker-stop.sh
        sleep 3
        ./scripts/docker-dev.sh
    else
        echo -e "   ${GREEN}💻 Перезапуск Local Environment...${NC}"
        ./scripts/restart.sh
    fi
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@" 