#!/bin/bash

# =============================================================================
# Rieltor Says - Universal Service Manager
# =============================================================================
# 
# Універсальний скрипт для управління сервісами проекту.
# Автоматично визначає що запущено (Docker або Local) та виконує відповідні дії.
#
# Використання:
#   ./scripts/manage.sh status      # Перевірка статусу
#   ./scripts/manage.sh start       # Запуск сервісів
#   ./scripts/manage.sh stop        # Зупинка сервісів
#   ./scripts/manage.sh restart     # Перезапуск сервісів
#   ./scripts/manage.sh logs        # Показ логів
#   ./scripts/manage.sh cleanup     # Очищення
#   ./scripts/manage.sh help        # Довідка
#
# Автор: Rieltor Says Team
# Версія: 1.0.0
# Останнє оновлення: 2025-01-16
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Configuration
PROJECT_NAME="Rieltor Says"
PROJECT_VERSION="1.0.0"

# Main function
main() {
    local action="${1:-help}"
    
    case "$action" in
        "status"|"s")
            show_status
            ;;
        "start"|"up")
            start_services
            ;;
        "stop"|"down")
            stop_services
            ;;
        "restart"|"r")
            restart_services
            ;;
        "logs"|"l")
            show_logs
            ;;
        "cleanup"|"c")
            cleanup_services
            ;;
        "help"|"h"|"--help"|"-h"|"")
            show_help
            ;;
        *)
            echo -e "${RED}❌ Невідома дія: $action${NC}"
            echo ""
            show_help
            exit 1
            ;;
    esac
}

# Show help information
show_help() {
    echo -e "${CYAN}🚀 $PROJECT_NAME - Universal Service Manager${NC}"
    echo -e "${CYAN}==========================================${NC}"
    echo ""
    echo -e "${BLUE}Використання:${NC}"
    echo -e "  ${GREEN}./scripts/manage.sh status${NC}      # Перевірка статусу"
    echo -e "  ${GREEN}./scripts/manage.sh start${NC}       # Запуск сервісів"
    echo -e "  ${GREEN}./scripts/manage.sh stop${NC}        # Зупинка сервісів"
    echo -e "  ${GREEN}./scripts/manage.sh restart${NC}     # Перезапуск сервісів"
    echo -e "  ${GREEN}./scripts/manage.sh logs${NC}        # Показ логів"
    echo -e "  ${GREEN}./scripts/manage.sh cleanup${NC}     # Очищення"
    echo -e "  ${GREEN}./scripts/manage.sh help${NC}        # Ця довідка"
    echo ""
    echo -e "${BLUE}Короткі команди:${NC}"
    echo -e "  ${GREEN}./scripts/manage.sh s${NC}           # status"
    echo -e "  ${GREEN}./scripts/manage.sh up${NC}          # start"
    echo -e "  ${GREEN}./scripts/manage.sh down${NC}        # stop"
    echo -e "  ${GREEN}./scripts/manage.sh r${NC}           # restart"
    echo -e "  ${GREEN}./scripts/manage.sh l${NC}           # logs"
    echo -e "  ${GREEN}./scripts/manage.sh c${NC}           # cleanup"
    echo ""
    echo -e "${BLUE}Автоматичне визначення:${NC}"
    echo -e "  🔍 Скрипт автоматично визначає що запущено"
    echo -e "  🐳 Docker Environment або 💻 Local Environment"
    echo -e "  🎯 Виконує відповідні дії для поточного режиму"
    echo ""
    echo -e "${BLUE}Приклади:${NC}"
    echo -e "  # Перевірка статусу"
    echo -e "  ${GREEN}./scripts/manage.sh status${NC}"
    echo ""
    echo -e "  # Зупинка сервісів (автоматично визначає режим)"
    echo -e "  ${GREEN}./scripts/manage.sh stop${NC}"
    echo ""
    echo -e "  # Перезапуск сервісів"
    echo -e "  ${GREEN}./scripts/manage.sh restart${NC}"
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

# Show status
show_status() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Docker Environment виявлено - показую статус...${NC}"
            echo ""
            ./scripts/status.sh --docker
            ;;
        "local")
            echo -e "${CYAN}💻 Local Environment виявлено - показую статус...${NC}"
            echo ""
            ./scripts/status.sh
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo ""
            ./scripts/status.sh
            ;;
    esac
}

# Start services
start_services() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Запускаю Docker Environment...${NC}"
            ./scripts/docker-dev.sh
            ;;
        "local")
            echo -e "${CYAN}💻 Local Environment вже запущений${NC}"
            echo -e "${BLUE}💡 Для перезапуску використайте: ${GREEN}./scripts/manage.sh restart${NC}"
            ;;
        "none")
            echo -e "${CYAN}🎯 Запускаю інтерактивне меню для вибору режиму...${NC}"
            ./scripts/dev.sh
            ;;
    esac
}

# Stop services
stop_services() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Зупиняю Docker Environment...${NC}"
            ./scripts/stop.sh
            ;;
        "local")
            echo -e "${CYAN}💻 Зупиняю Local Environment...${NC}"
            ./scripts/stop.sh
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            ;;
    esac
}

# Restart services
restart_services() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Перезапускаю Docker Environment...${NC}"
            ./scripts/restart.sh
            ;;
        "local")
            echo -e "${CYAN}💻 Перезапускаю Local Environment...${NC}"
            ./scripts/restart.sh
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo -e "${BLUE}💡 Запустіть сервіси: ${GREEN}./scripts/manage.sh start${NC}"
            ;;
    esac
}

# Show logs
show_logs() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Показую логи Docker Environment...${NC}"
            ./scripts/logs.sh
            ;;
        "local")
            echo -e "${CYAN}💻 Показую логи Local Environment...${NC}"
            ./scripts/logs.sh
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo -e "${BLUE}💡 Запустіть сервіси: ${GREEN}./scripts/manage.sh start${NC}"
            ;;
    esac
}

# Cleanup services
cleanup_services() {
    local env=$(detect_environment)
    
    case "$env" in
        "docker")
            echo -e "${CYAN}🐳 Очищаю Docker Environment...${NC}"
            ./scripts/docker-cleanup.sh
            ;;
        "local")
            echo -e "${CYAN}💻 Очищаю Local Environment...${NC}"
            echo -e "${YELLOW}⚠️  Зупиняю всі процеси...${NC}"
            ./scripts/stop.sh
            echo -e "${GREEN}✅ Local Environment очищено${NC}"
            ;;
        "none")
            echo -e "${YELLOW}⚠️  Жодне середовище не запущено${NC}"
            echo -e "${BLUE}💡 Немає що очищати${NC}"
            ;;
    esac
}



# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@"
