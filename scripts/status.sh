#!/bin/bash

# =============================================================================
# Rieltor Says - Service Status Checker
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Main function
main() {
    echo -e "${CYAN}📊 Статус Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}===============================================${NC}"
    
    # Check services
    local backend_status=1
    local frontend_status=1
    local prisma_status=1
    local database_status=1
    
    check_service_status "$BACKEND_URL/health" "Backend API" $BACKEND_PORT
    backend_status=$?
    
    check_service_status "$FRONTEND_URL" "Frontend" $FRONTEND_PORT
    frontend_status=$?
    
    check_service_status "$PRISMA_URL" "Prisma Studio" $PRISMA_PORT
    prisma_status=$?
    
    check_database_status
    database_status=$?
    
    echo ""
    
    # Check dependencies
    check_dependencies_status
    
    # Check logs
    check_logs_status
    
    # Overall status
    echo ""
    echo -e "${CYAN}========================================${NC}"
    
    if [ $backend_status -eq 0 ] && [ $frontend_status -eq 0 ] && [ $prisma_status -eq 0 ] && [ $database_status -eq 0 ]; then
        echo -e "${GREEN}🎉 Система повністю працює!${NC}"
        echo -e "${BLUE}📱 Frontend:${NC} $FRONTEND_URL"
        echo -e "${BLUE}🔧 Backend:${NC}  $BACKEND_URL"
        echo -e "${BLUE}🗄️  Prisma Studio:${NC} $PRISMA_URL"
        echo -e "${BLUE}📚 API Docs:${NC} $BACKEND_URL/docs (якщо доступно)"
    else
        echo -e "${RED}⚠️  Система працює частково або не працює${NC}"
        if [ $backend_status -ne 0 ] || [ $frontend_status -ne 0 ] || [ $prisma_status -ne 0 ]; then
            echo -e "${YELLOW}💡 Спробуйте: ${GREEN}./scripts/dev.sh${NC}"
        fi
        if [ $database_status -ne 0 ]; then
            echo -e "${YELLOW}💡 Для створення БД: ${GREEN}cd backend && npm run db:reset${NC}"
        fi
    fi
    
    echo -e "${CYAN}========================================${NC}"
}

# Run main function
main "$@" 