#!/bin/bash

# =============================================================================
# Test Interactive Monitoring
# =============================================================================

# Source common functions
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../scripts" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Test signal files
test_signal_files() {
    echo -e "${BLUE}🧪 Тестування сигнальних файлів...${NC}"
    
    # Create signal files
    create_signal_files
    
    # Test restart request
    echo -e "${YELLOW}📝 Тест запиту перезапуску...${NC}"
    signal_restart_request
    if is_restart_requested; then
        echo -e "${GREEN}✅ Запит перезапуску працює${NC}"
    else
        echo -e "${RED}❌ Запит перезапуску не працює${NC}"
    fi
    
    # Test restart in progress
    echo -e "${YELLOW}📝 Тест перезапуску в процесі...${NC}"
    signal_restart_in_progress
    if is_restart_in_progress; then
        echo -e "${GREEN}✅ Перезапуск в процесі працює${NC}"
    else
        echo -e "${RED}❌ Перезапуск в процесі не працює${NC}"
    fi
    
    # Test restart complete
    echo -e "${YELLOW}📝 Тест завершення перезапуску...${NC}"
    signal_restart_complete
    if is_restart_complete; then
        echo -e "${GREEN}✅ Завершення перезапуску працює${NC}"
    else
        echo -e "${RED}❌ Завершення перезапуску не працює${NC}"
    fi
    
    # Clean up
    clean_signal_files
    echo -e "${GREEN}✅ Тест сигнальних файлів завершено${NC}"
}

# Test interactive commands
test_interactive_commands() {
    echo -e "${BLUE}🧪 Тестування інтерактивних команд...${NC}"
    
    # Test help command
    echo -e "${YELLOW}📝 Тест команди help...${NC}"
    if handle_interactive_command "help" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Команда help працює${NC}"
    else
        echo -e "${RED}❌ Команда help не працює${NC}"
    fi
    
    # Test status command
    echo -e "${YELLOW}📝 Тест команди status...${NC}"
    if handle_interactive_command "status" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Команда status працює${NC}"
    else
        echo -e "${RED}❌ Команда status не працює${NC}"
    fi
    
    # Test restart command
    echo -e "${YELLOW}📝 Тест команди restart...${NC}"
    if handle_interactive_command "restart" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Команда restart працює${NC}"
    else
        echo -e "${RED}❌ Команда restart не працює${NC}"
    fi
    
    # Test unknown command
    echo -e "${YELLOW}📝 Тест невідомої команди...${NC}"
    if handle_interactive_command "unknown" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Обробка невідомої команди працює${NC}"
    else
        echo -e "${RED}❌ Обробка невідомої команди не працює${NC}"
    fi
    
    echo -e "${GREEN}✅ Тест інтерактивних команд завершено${NC}"
}

# Test function existence
test_function_existence() {
    echo -e "${BLUE}🧪 Тестування наявності функцій...${NC}"
    
    local functions=(
        "create_signal_files"
        "clean_signal_files"
        "is_restart_requested"
        "is_restart_in_progress"
        "is_restart_complete"
        "signal_restart_request"
        "signal_restart_in_progress"
        "signal_restart_complete"
        "wait_for_restart_complete"
        "handle_interactive_command"
        "show_interactive_help"
        "monitor_processes_interactive"
    )
    
    local all_exist=true
    for func in "${functions[@]}"; do
        if function_exists "$func"; then
            echo -e "${GREEN}✅ Функція $func існує${NC}"
        else
            echo -e "${RED}❌ Функція $func не існує${NC}"
            all_exist=false
        fi
    done
    
    if [ "$all_exist" = true ]; then
        echo -e "${GREEN}✅ Всі функції присутні${NC}"
    else
        echo -e "${RED}❌ Деякі функції відсутні${NC}"
    fi
}

# Main test function
main() {
    echo -e "${CYAN}🧪 Тестування інтерактивного моніторингу${NC}"
    echo -e "${CYAN}==========================================${NC}"
    
    test_function_existence
    echo ""
    test_signal_files
    echo ""
    test_interactive_commands
    echo ""
    
    echo -e "${GREEN}🎉 Всі тести завершено!${NC}"
}

# Run tests
main "$@" 