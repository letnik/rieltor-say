#!/bin/bash

# =============================================================================
# Rieltor Says - Development Environment Launcher
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Main function
main() {
    echo -e "${CYAN}🚀 Rieltor Says - Development Environment${NC}"
    echo -e "${CYAN}=====================================${NC}"
    
    # Validate project structure
    validate_project
    
    # Setup directories
    setup_directories
    
    # Clean ports
    clean_ports
    
    # Check dependencies
    check_dependencies
    
    # Check database
    check_database
    
    # Start services
    local backend_status=1
    local frontend_status=1
    local prisma_status=1
    
    # Start backend
    if start_backend; then
        backend_status=0
    else
        echo -e "${RED}❌ Помилка запуску Backend${NC}"
        return 1
    fi
    
    # Start frontend
    if start_frontend; then
        frontend_status=0
    else
        echo -e "${RED}❌ Помилка запуску Frontend${NC}"
        return 1
    fi
    
    # Start Prisma Studio
    if start_prisma_studio; then
        prisma_status=0
    else
        echo -e "${YELLOW}⚠️  Prisma Studio запущений з попередженнями${NC}"
    fi
    
    # Show success message
    show_success_message
    
    # Open browser
    echo -e "${PURPLE}🌐 Відкриваю браузер...${NC}"
    sleep 3
    open "$FRONTEND_URL" 2>/dev/null || true
    
    # Monitor processes
    monitor_processes
}

# Monitor processes function
monitor_processes() {
    echo -e "${BLUE}📊 Моніторинг процесів (Ctrl+C для зупинки)...${NC}"
    
    # Get PIDs
    local backend_pid=$(cat "$LOGS_DIR/backend.pid" 2>/dev/null)
    local frontend_pid=$(cat "$LOGS_DIR/frontend.pid" 2>/dev/null)
    local prisma_pid=$(cat "$LOGS_DIR/prisma-studio.pid" 2>/dev/null)
    
    while true; do
        sleep 10
        
        # Check backend
        if [ ! -z "$backend_pid" ] && ! kill -0 $backend_pid 2>/dev/null; then
            echo -e "${RED}❌ Backend процес зупинився!${NC}"
            break
        fi
        
        # Check frontend
        if [ ! -z "$frontend_pid" ] && ! kill -0 $frontend_pid 2>/dev/null; then
            echo -e "${RED}❌ Frontend процес зупинився!${NC}"
            break
        fi
        
        # Check Prisma Studio
        if [ ! -z "$prisma_pid" ] && ! kill -0 $prisma_pid 2>/dev/null; then
            echo -e "${RED}❌ Prisma Studio процес зупинився!${NC}"
            break
        fi
    done
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@" 