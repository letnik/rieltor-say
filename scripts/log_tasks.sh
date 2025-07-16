#!/bin/bash

# Скрипт для логування виконаних завдань з ШІ сесій
# Використання: ./scripts/log_tasks.sh [session_id]

set -e

# Конфігурація
LOGS_DIR="logs"
INSTRUCTION_DIR="instruction"
CHAT_HISTORY_FILE="$LOGS_DIR/_chat_history.md"
IDEAS_FILE="$INSTRUCTION_DIR/ideas.md"
SESSION_LOGS_DIR="$LOGS_DIR/session_logs"

# Кольори для виводу
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Функція логування
log_message() {
    echo -e "${GREEN}[LOG_TASKS]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Створення директорій якщо не існують
create_directories() {
    mkdir -p "$LOGS_DIR"
    mkdir -p "$SESSION_LOGS_DIR"
    mkdir -p "$INSTRUCTION_DIR"
}

# Ініціалізація файлів якщо не існують
init_files() {
    # Файл ідей
    if [ ! -f "$IDEAS_FILE" ]; then
        cat > "$IDEAS_FILE" << 'EOF'
# Ідеї та пропозиції з ШІ сесій

## Загальна статистика
- **Всього ідей**: 0
- **Останнє оновлення**: $(date '+%Y-%m-%d %H:%M:%S')
- **Остання сесія**: -

## Ідеї по датах

EOF
    fi
}

# Функція для додавання виконаного завдання
add_completed_task() {
    local session_id="$1"
    local task="$2"
    local description="$3"
    local date=$(date '+%Y-%m-%d')
    local time=$(date '+%H:%M:%S')
    
    # Додаємо до файлу історії чату
    cat >> "$CHAT_HISTORY_FILE" << EOF

#### ✅ Виконане завдання - $date $time
**Сесія**: $session_id
**Завдання**: $task
**Опис**: $description
**Статус**: ✅ Виконано

EOF

    log_message "Додано виконане завдання: $task"
}

# Функція для додавання ідеї
add_idea() {
    local session_id="$1"
    local idea="$2"
    local description="$3"
    local date=$(date '+%Y-%m-%d')
    local time=$(date '+%H:%M:%S')
    
    # Додаємо до файлу ідей
    cat >> "$IDEAS_FILE" << EOF

### $date - $time
**Сесія**: $session_id
**Ідея**: $idea
**Опис**: $description
**Статус**: 💡 Запропоновано

---
EOF

    # Додаємо до файлу історії чату
    cat >> "$CHAT_HISTORY_FILE" << EOF

#### 💡 Запропонована ідея - $date $time
**Сесія**: $session_id
**Ідея**: $idea
**Опис**: $description
**Статус**: 💡 Запропоновано

EOF

    log_message "Додано ідею: $idea"
}

# Функція для оновлення статистики
update_statistics() {
    local completed_count=$(grep -c "✅ Виконано" "$CHAT_HISTORY_FILE" 2>/dev/null || echo "0")
    local ideas_count=$(grep -c "💡 Запропоновано" "$IDEAS_FILE" 2>/dev/null || echo "0")
    
    # Оновлюємо статистику в файлі ідей
    sed -i.bak "s/- \*\*Всього ідей\*\*: [0-9]*/- **Всього ідей**: $ideas_count/" "$IDEAS_FILE"
    sed -i.bak "s/- \*\*Останнє оновлення\*\*: .*/- **Останнє оновлення**: $(date '+%Y-%m-%d %H:%M:%S')/" "$IDEAS_FILE"
    
    # Видаляємо тимчасові файли
    rm -f "$IDEAS_FILE.bak"
    
    log_message "Статистика оновлена: $completed_count виконаних завдань, $ideas_count ідей"
}

# Функція для інтерактивного додавання завдання
interactive_add_task() {
    local session_id="$1"
    
    echo -e "${BLUE}=== Додавання виконаного завдання ===${NC}"
    echo "Сесія: $session_id"
    echo ""
    
    read -p "Введіть назву завдання: " task
    if [ -z "$task" ]; then
        log_warning "Назва завдання не може бути порожньою"
        return 1
    fi
    
    read -p "Введіть опис завдання: " description
    if [ -z "$description" ]; then
        description="Без опису"
    fi
    
    echo ""
    echo -e "${YELLOW}Підтвердження:${NC}"
    echo "Назва: $task"
    echo "Опис: $description"
    echo "Сесія: $session_id"
    echo ""
    
    read -p "Додати це завдання? (y/n): " confirm
    if [[ $confirm =~ ^[Yy]$ ]]; then
        add_completed_task "$session_id" "$task" "$description"
        update_statistics
        return 0
    else
        log_message "Завдання скасовано"
        return 1
    fi
}

# Функція для інтерактивного додавання ідеї
interactive_add_idea() {
    local session_id="$1"
    
    echo -e "${BLUE}=== Додавання ідеї ===${NC}"
    echo "Сесія: $session_id"
    echo ""
    
    read -p "Введіть назву ідеї: " idea
    if [ -z "$idea" ]; then
        log_warning "Назва ідеї не може бути порожньою"
        return 1
    fi
    
    read -p "Введіть опис ідеї: " description
    if [ -z "$description" ]; then
        description="Без опису"
    fi
    
    echo ""
    echo -e "${YELLOW}Підтвердження:${NC}"
    echo "Ідея: $idea"
    echo "Опис: $description"
    echo "Сесія: $session_id"
    echo ""
    
    read -p "Додати цю ідею? (y/n): " confirm
    if [[ $confirm =~ ^[Yy]$ ]]; then
        add_idea "$session_id" "$idea" "$description"
        update_statistics
        return 0
    else
        log_message "Ідею скасовано"
        return 1
    fi
}

# Функція для перегляду статистики
show_statistics() {
    echo -e "${BLUE}=== Статистика логування ===${NC}"
    echo ""
    
    if [ -f "$CHAT_HISTORY_FILE" ]; then
        local completed_count=$(grep -c "✅ Виконано" "$CHAT_HISTORY_FILE" 2>/dev/null || echo "0")
        echo -e "${GREEN}Виконаних завдань:${NC} $completed_count"
    else
        echo -e "${GREEN}Виконаних завдань:${NC} 0"
    fi
    
    if [ -f "$IDEAS_FILE" ]; then
        local ideas_count=$(grep -c "💡 Запропоновано" "$IDEAS_FILE" 2>/dev/null || echo "0")
        echo -e "${GREEN}Ідей:${NC} $ideas_count"
    else
        echo -e "${GREEN}Ідей:${NC} 0"
    fi
    
    echo ""
    echo -e "${BLUE}Файли:${NC}"
    echo "- Історія чату: $CHAT_HISTORY_FILE"
    echo "- Ідеї: $IDEAS_FILE"
    echo ""
}

# Функція для очищення логів
clean_logs() {
    echo -e "${YELLOW}Попередження: Це видалить всі логи!${NC}"
    read -p "Ви впевнені? (y/n): " confirm
    if [[ $confirm =~ ^[Yy]$ ]]; then
        rm -f "$IDEAS_FILE"
        log_message "Логи очищено"
        init_files
    else
        log_message "Очищення скасовано"
    fi
}

# Головна функція
main() {
    local session_id="${1:-$(date '+%Y%m%d_%H%M%S')}"
    
    log_message "Запуск скрипта логування завдань"
    log_message "Сесія: $session_id"
    
    # Створюємо директорії та файли
    create_directories
    init_files
    
    # Показуємо меню
    while true; do
        echo ""
        echo -e "${BLUE}=== Меню логування завдань ===${NC}"
        echo "1. Додати виконане завдання"
        echo "2. Додати ідею"
        echo "3. Показати статистику"
        echo "4. Очистити логи"
        echo "5. Вихід"
        echo ""
        
        read -p "Виберіть опцію (1-5): " choice
        
        case $choice in
            1)
                interactive_add_task "$session_id"
                ;;
            2)
                interactive_add_idea "$session_id"
                ;;
            3)
                show_statistics
                ;;
            4)
                clean_logs
                ;;
            5)
                log_message "Вихід з програми"
                break
                ;;
            *)
                log_error "Невірний вибір. Спробуйте ще раз."
                ;;
        esac
    done
}

# Перевірка аргументів
if [ "$1" = "--help" ] || [ "$1" = "-h" ]; then
    echo "Використання: $0 [session_id]"
    echo ""
    echo "Опції:"
    echo "  session_id    - ID сесії (за замовчуванням: поточна дата/час)"
    echo "  --help, -h    - Показати цю довідку"
    echo ""
    echo "Приклади:"
    echo "  $0                    # Використовувати автоматичний ID сесії"
    echo "  $0 session_123        # Використовувати вказаний ID сесії"
    exit 0
fi

# Запуск головної функції
main "$@" 