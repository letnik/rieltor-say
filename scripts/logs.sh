#!/bin/bash

# =============================================================================
# Rieltor Says - Log Viewer
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Main function
main() {
    # Create logs directory if it doesn't exist
    mkdir -p "$LOGS_DIR"
    
    # Parse arguments
    case "$1" in
        "--help"|"-h")
            show_help
            exit 0
            ;;
        "--clear")
            clear_all_logs
            exit 0
            ;;
        "backend")
            show_service_logs "backend" "$2" "$3"
            ;;
        "frontend")
            show_service_logs "frontend" "$2" "$3"
            ;;
        "prisma")
            show_service_logs "prisma" "$2" "$3"
            ;;
        "-f")
            show_all_logs "-f" "$2"
            ;;
        "")
            show_all_logs "" "50"
            ;;
        *)
            echo -e "${RED}❌ Невідомий параметр: $1${NC}"
            echo ""
            show_help
            exit 1
            ;;
    esac
}

# Error handling
set -e
trap 'echo -e "${RED}❌ Помилка в скрипті${NC}"; exit 1' ERR

# Run main function
main "$@" 