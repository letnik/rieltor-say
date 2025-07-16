#!/bin/bash

# =============================================================================
# Rieltor Says - Service Stopper
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Main function
main() {
    stop_all_services
    echo -e "${BLUE}📋 Для повторного запуску використайте: ${GREEN}./scripts/dev.sh${NC}"
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@" 