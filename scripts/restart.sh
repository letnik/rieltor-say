#!/bin/bash

# =============================================================================
# Rieltor Says - Service Restarter
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Main function
main() {
    echo -e "${CYAN}🔄 Перезапуск Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}==================================================${NC}"
    
    # Stop services
    echo -e "${YELLOW}🛑 Зупинка сервісів...${NC}"
    stop_all_services
    
    # Wait a moment
    echo -e "${BLUE}⏳ Очікування 3 секунди...${NC}"
    sleep 3
    
    # Start services
    echo -e "${GREEN}🚀 Запуск сервісів...${NC}"
    "$SCRIPT_DIR/dev.sh"
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@" 