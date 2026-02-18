#!/bin/bash

# =============================================================================
# Rieltor Says - Common Functions
# =============================================================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Project configuration
BACKEND_DIR="backend"
FRONTEND_DIR="frontend"
ROOT_DIR="$(pwd)"
LOGS_DIR="logs"

# Service ports
BACKEND_PORT=8000
FRONTEND_PORT=3000
PRISMA_PORT=5555

# Service URLs
BACKEND_URL="http://localhost:$BACKEND_PORT"
FRONTEND_URL="http://localhost:$FRONTEND_PORT"
PRISMA_URL="http://localhost:$PRISMA_PORT"

# Timeouts
BACKEND_TIMEOUT=30
FRONTEND_TIMEOUT=60
PRISMA_TIMEOUT=30

# =============================================================================
# Utility Functions
# =============================================================================

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if function exists
function_exists() {
    declare -f "$1" >/dev/null 2>&1
}

# Check if port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Kill processes on port
kill_port() {
    local port=$1
    local service_name=${2:-"Сервіс"}
    local pids=$(lsof -ti :$port 2>/dev/null)
    
    if [ ! -z "$pids" ]; then
        echo -e "${YELLOW}⚠️  Зупиняю $service_name на порту $port...${NC}"
        echo $pids | xargs kill -9 2>/dev/null
        sleep 1
        
        # Verify process is killed
        local remaining=$(lsof -ti :$port 2>/dev/null)
        if [ -z "$remaining" ]; then
            echo -e "${GREEN}✅ $service_name зупинено${NC}"
        else
            echo -e "${RED}❌ Не вдалося зупинити $service_name${NC}"
        fi
    else
        echo -e "${BLUE}ℹ️  $service_name не працює на порту $port${NC}"
    fi
}

# Kill process by PID file
kill_by_pidfile() {
    local pidfile=$1
    local service_name=$2
    
    if [ -f "$pidfile" ]; then
        local pid=$(cat $pidfile 2>/dev/null)
        if [ ! -z "$pid" ] && kill -0 $pid 2>/dev/null; then
            echo -e "${YELLOW}⚠️  Зупиняю $service_name (PID: $pid)...${NC}"
            kill -9 $pid 2>/dev/null
            rm -f $pidfile
            echo -e "${GREEN}✅ $service_name зупинено${NC}"
        else
            echo -e "${BLUE}ℹ️  $service_name вже не працює${NC}"
            rm -f $pidfile
        fi
    fi
}

# Check service health
check_service_health() {
    local url=$1
    local service_name=$2
    local timeout=${3:-5}
    
    if curl -f -s --max-time $timeout $url >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Wait for service to be ready
wait_for_service() {
    local url=$1
    local service_name=$2
    local timeout=$3
    local interval=1
    
    echo -e "${BLUE}⏳ Чекаю запуску $service_name...${NC}"
    for i in $(seq 1 $timeout); do
        if check_service_health "$url" "$service_name" 2; then
            echo -e "${GREEN}✅ $service_name успішно запущений!${NC}"
            return 0
        fi
        sleep $interval
        echo -n "."
    done
    echo -e "${RED}❌ $service_name не вдалося запустити за $timeout секунд${NC}"
    return 1
}

# Get process info
get_process_info() {
    local port=$1
    local pid=$(lsof -ti :$port 2>/dev/null)
    
    if [ ! -z "$pid" ]; then
        local cpu=$(ps -p $pid -o %cpu= 2>/dev/null | tr -d ' ')
        local mem=$(ps -p $pid -o %mem= 2>/dev/null | tr -d ' ')
        local time=$(ps -p $pid -o etime= 2>/dev/null | tr -d ' ')
        echo -e "    ${BLUE}PID: $pid, CPU: $cpu%, RAM: $mem%, Час роботи: $time${NC}"
    fi
}

# Check dependencies
check_dependencies() {
    echo -e "${BLUE}📦 Перевіряю залежності...${NC}"
    
    # Check backend dependencies
    if [ ! -d "$BACKEND_DIR/node_modules" ]; then
        echo -e "${YELLOW}⚠️  Встановлюю залежності backend...${NC}"
        cd "$BACKEND_DIR" && npm install --silent && cd "$ROOT_DIR"
    fi
    
    # Check frontend dependencies
    if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
        echo -e "${YELLOW}⚠️  Встановлюю залежності frontend...${NC}"
        cd "$FRONTEND_DIR" && npm install --silent && cd "$ROOT_DIR"
    fi
}

# Check database
check_database() {
    echo -e "${BLUE}🗄️  Перевіряю базу даних...${NC}"
    
    if [ ! -f "$BACKEND_DIR/prisma/dev.db" ]; then
        echo -e "${YELLOW}⚠️  Створюю базу даних та seed дані...${NC}"
        cd "$BACKEND_DIR"
        npx prisma generate --silent
        npx prisma db push --silent
        node src/prisma/simple-seed.cjs
        cd "$ROOT_DIR"
    fi
}

# Clean ports
clean_ports() {
    echo -e "${BLUE}🔍 Перевіряю порти...${NC}"
    
    local ports=(
        "$BACKEND_PORT:Backend"
        "$FRONTEND_PORT:Frontend"
        "$PRISMA_PORT:Prisma Studio"
    )
    
    for port_info in "${ports[@]}"; do
        IFS=':' read -r port service <<< "$port_info"
        if check_port $port; then
            echo -e "${YELLOW}⚠️  Порт $port ($service) зайнятий${NC}"
            kill_port $port "$service"
        fi
    done
}

# Create necessary directories
setup_directories() {
    mkdir -p "$LOGS_DIR"
}

# Validate project structure
validate_project() {
    local errors=0
    
    if [ ! -d "$BACKEND_DIR" ]; then
        echo -e "${RED}❌ Директорія backend не знайдена!${NC}"
        ((errors++))
    fi
    
    if [ ! -d "$FRONTEND_DIR" ]; then
        echo -e "${RED}❌ Директорія frontend не знайдена!${NC}"
        ((errors++))
    fi
    
    if [ $errors -gt 0 ]; then
        exit 1
    fi
}

# =============================================================================
# Service Management Functions
# =============================================================================

# Start backend service
start_backend() {
    echo -e "${GREEN}🔧 Запускаю Backend (порт $BACKEND_PORT)...${NC}"
    cd "$BACKEND_DIR"
    PORT=$BACKEND_PORT npm run dev > "../$LOGS_DIR/backend.log" 2>&1 &
    local pid=$!
    cd "$ROOT_DIR"
    echo $pid > "$LOGS_DIR/backend.pid"
    
    wait_for_service "$BACKEND_URL/health" "Backend" $BACKEND_TIMEOUT
    return $?
}

# Start frontend service
start_frontend() {
    echo -e "${GREEN}🎨 Запускаю Frontend (порт $FRONTEND_PORT)...${NC}"
    cd "$FRONTEND_DIR"
    npm run dev > "../$LOGS_DIR/frontend.log" 2>&1 &
    local pid=$!
    cd "$ROOT_DIR"
    echo $pid > "$LOGS_DIR/frontend.pid"
    
    wait_for_service "$FRONTEND_URL" "Frontend" $FRONTEND_TIMEOUT
    return $?
}

# Start Prisma Studio
start_prisma_studio() {
    echo -e "${GREEN}🗄️  Запускаю Prisma Studio (порт $PRISMA_PORT)...${NC}"
    cd "$BACKEND_DIR"
    npx prisma studio --port $PRISMA_PORT > "../$LOGS_DIR/prisma-studio.log" 2>&1 &
    local pid=$!
    cd "$ROOT_DIR"
    echo $pid > "$LOGS_DIR/prisma-studio.pid"
    
    wait_for_service "$PRISMA_URL" "Prisma Studio" $PRISMA_TIMEOUT
    return $?
}

# Stop all services
stop_all_services() {
    echo -e "${CYAN}🛑 Зупинка Rieltor Says Development Environment${NC}"
    echo -e "${CYAN}================================================${NC}"
    
    # Stop by PID files first
    if [ -d "$LOGS_DIR" ]; then
        kill_by_pidfile "$LOGS_DIR/backend.pid" "Backend"
        kill_by_pidfile "$LOGS_DIR/frontend.pid" "Frontend"
        kill_by_pidfile "$LOGS_DIR/prisma-studio.pid" "Prisma Studio"
    fi
    
    # Stop by ports as backup
    kill_port $BACKEND_PORT "Backend"
    kill_port $FRONTEND_PORT "Frontend"
    kill_port $PRISMA_PORT "Prisma Studio"
    
    # Kill any remaining Node.js processes related to our project
    echo -e "${BLUE}🔍 Шукаю залишкові процеси...${NC}"
    pkill -f "npm run dev" 2>/dev/null || true
    pkill -f "next dev" 2>/dev/null || true
    pkill -f "tsx.*dev" 2>/dev/null || true
    pkill -f "prisma studio" 2>/dev/null || true
    
    # Clean up log files
    if [ -d "$LOGS_DIR" ]; then
        echo -e "${BLUE}🧹 Очищаю логи...${NC}"
        rm -f $LOGS_DIR/*.pid
        > $LOGS_DIR/backend.log 2>/dev/null || true
        > $LOGS_DIR/frontend.log 2>/dev/null || true
        > $LOGS_DIR/prisma-studio.log 2>/dev/null || true
    fi
    
    echo -e "${GREEN}✅ Усі сервіси зупинено!${NC}"
}

# =============================================================================
# Status and Monitoring Functions
# =============================================================================

# Check service status
check_service_status() {
    local url=$1
    local name=$2
    local port=$3
    
    echo -n -e "${BLUE}🔍 $name (порт $port): ${NC}"
    
    if check_port $port; then
        if check_service_health "$url" "$name" 3; then
            echo -e "${GREEN}✅ Працює${NC}"
            get_process_info $port
            return 0
        else
            echo -e "${YELLOW}⚠️  Порт відкрито, але сервіс не відповідає${NC}"
            return 1
        fi
    else
        echo -e "${RED}❌ Не працює${NC}"
        return 1
    fi
}

# Check database status
check_database_status() {
    echo -n -e "${BLUE}🗄️  База даних: ${NC}"
    if [ -f "$BACKEND_DIR/prisma/dev.db" ]; then
        local size=$(du -h "$BACKEND_DIR/prisma/dev.db" 2>/dev/null | cut -f1)
        echo -e "${GREEN}✅ SQLite ($size)${NC}"
        return 0
    else
        echo -e "${RED}❌ Не знайдена${NC}"
        return 1
    fi
}

# Check dependencies status
check_dependencies_status() {
    echo -e "${BLUE}📦 Залежності:${NC}"
    
    if [ -d "$BACKEND_DIR/node_modules" ]; then
        echo -e "  ${GREEN}✅ Backend node_modules${NC}"
    else
        echo -e "  ${RED}❌ Backend node_modules${NC}"
    fi
    
    if [ -d "$FRONTEND_DIR/node_modules" ]; then
        echo -e "  ${GREEN}✅ Frontend node_modules${NC}"
    else
        echo -e "  ${RED}❌ Frontend node_modules${NC}"
    fi
}

# Check log files status
check_logs_status() {
    echo -e "${BLUE}📋 Логи:${NC}"
    
    if [ -d "$LOGS_DIR" ]; then
        local log_files=("backend.log" "frontend.log" "prisma-studio.log")
        local service_names=("Backend" "Frontend" "Prisma Studio")
        
        for i in "${!log_files[@]}"; do
            local log_file="$LOGS_DIR/${log_files[$i]}"
            local service_name="${service_names[$i]}"
            
            if [ -f "$log_file" ]; then
                local lines=$(wc -l < "$log_file" 2>/dev/null || echo "0")
                echo -e "  ${BLUE}$service_name: $lines рядків${NC}"
            else
                echo -e "  ${YELLOW}⚠️  $service_name лог не знайдено${NC}"
            fi
        done
    else
        echo -e "  ${YELLOW}⚠️  Директорія logs не існує${NC}"
    fi
}

# =============================================================================
# Log Management Functions
# =============================================================================

# Show logs for specific service
show_service_logs() {
    local service=$1
    local follow=$2
    local lines=${3:-50}
    
    case $service in
        "backend")
            local log_file="$LOGS_DIR/backend.log"
            local service_name="Backend"
            ;;
        "frontend")
            local log_file="$LOGS_DIR/frontend.log"
            local service_name="Frontend"
            ;;
        "prisma")
            local log_file="$LOGS_DIR/prisma-studio.log"
            local service_name="Prisma Studio"
            ;;
        *)
            echo -e "${RED}❌ Невідомий сервіс: $service${NC}"
            return 1
            ;;
    esac
    
    if [ ! -f "$log_file" ]; then
        echo -e "${YELLOW}⚠️  Лог файл $service_name не знайдено${NC}"
        return 1
    fi
    
    echo -e "${BLUE}🔧 $service_name логи (останні $lines рядків):${NC}"
    echo -e "${CYAN}======================================${NC}"
    
    if [ "$follow" = "-f" ]; then
        tail -f -n $lines "$log_file"
    else
        tail -n $lines "$log_file"
    fi
}

# Show all logs
show_all_logs() {
    local follow=$1
    local lines=${2:-50}
    
    echo -e "${BLUE}📋 Усі логи (останні $lines рядків з кожного сервісу):${NC}"
    echo -e "${CYAN}===================================================${NC}"
    
    local services=("backend" "frontend" "prisma")
    local service_names=("Backend" "Frontend" "Prisma Studio")
    
    for i in "${!services[@]}"; do
        local service="${services[$i]}"
        local service_name="${service_names[$i]}"
        local log_file="$LOGS_DIR/${service}.log"
        
        if [ -f "$log_file" ]; then
            echo -e "${GREEN}🔧 $service_name:${NC}"
            tail -n $lines "$log_file" | sed 's/^/  /'
            echo ""
        else
            echo -e "${YELLOW}⚠️  $service_name лог не знайдено${NC}"
        fi
    done
    
    if [ "$follow" = "-f" ]; then
        echo -e "${BLUE}📊 Слідкування за логами (Ctrl+C для виходу)...${NC}"
        echo -e "${CYAN}=================================================${NC}"
        
        local log_files=()
        for service in "${services[@]}"; do
            local log_file="$LOGS_DIR/${service}.log"
            if [ -f "$log_file" ]; then
                log_files+=("$log_file")
            fi
        done
        
        if [ ${#log_files[@]} -gt 0 ]; then
            tail -f "${log_files[@]}"
        else
            echo -e "${RED}❌ Немає лог файлів для слідкування${NC}"
        fi
    fi
}

# Clear all logs
clear_all_logs() {
    echo -e "${YELLOW}🧹 Очищення логів...${NC}"
    
    local log_files=("backend.log" "frontend.log" "prisma-studio.log")
    
    for log_file in "${log_files[@]}"; do
        > "$LOGS_DIR/$log_file" 2>/dev/null || true
    done
    
    rm -f $LOGS_DIR/*.pid
    echo -e "${GREEN}✅ Логи очищено${NC}"
}

# =============================================================================
# Display Functions
# =============================================================================

# Show success message
show_success_message() {
    echo ""
    echo -e "${GREEN}🎉 Середовище розробки успішно запущено!${NC}"
    echo -e "${CYAN}===========================================${NC}"
    echo -e "${BLUE}📱 Frontend:${NC} $FRONTEND_URL"
    echo -e "${BLUE}🔧 Backend:${NC}  $BACKEND_URL"
    echo -e "${BLUE}🗄️  Prisma Studio:${NC} $PRISMA_URL"
    echo -e "${BLUE}🗄️  Database:${NC} SQLite ($BACKEND_DIR/prisma/dev.db)"
    echo -e "${CYAN}===========================================${NC}"
    echo -e "${YELLOW}📋 Корисні команди:${NC}"
    echo -e "  ${GREEN}./scripts/stop.sh${NC}     - Зупинити сервіси"
    echo -e "  ${GREEN}./scripts/restart.sh${NC}  - Перезапустити"
    echo -e "  ${GREEN}./scripts/logs.sh${NC}     - Переглянути логи"
    echo -e "  ${GREEN}./scripts/status.sh${NC}   - Статус сервісів"
    echo ""
    echo -e "${BLUE}🔍 Тестові дані:${NC}"
    echo -e "  Ріелтор: realtor@test.com / password123"
    echo -e "  Клієнт:  client@test.com / password123"
    echo ""
}

# Show help message
show_help() {
    echo -e "${CYAN}📋 Rieltor Says - Перегляд логів${NC}"
    echo -e "${CYAN}==================================${NC}"
    echo ""
    echo -e "${BLUE}Використання:${NC}"
    echo -e "  ${GREEN}./scripts/logs.sh${NC}                 - Показати останні 50 рядків з усіх сервісів"
    echo -e "  ${GREEN}./scripts/logs.sh backend${NC}         - Показати логи backend"
    echo -e "  ${GREEN}./scripts/logs.sh frontend${NC}        - Показати логи frontend"
    echo -e "  ${GREEN}./scripts/logs.sh prisma${NC}          - Показати логи Prisma Studio"
    echo -e "  ${GREEN}./scripts/logs.sh -f${NC}              - Слідкувати за логами в реальному часі"
    echo -e "  ${GREEN}./scripts/logs.sh backend -f${NC}      - Слідкувати за логами backend"
    echo -e "  ${GREEN}./scripts/logs.sh --clear${NC}         - Очистити всі логи"
    echo ""
} 

# =============================================================================
# Interactive Mode and Signal Management Functions
# =============================================================================

# Signal file paths
RESTART_REQUEST_FILE="$LOGS_DIR/restart.request"
RESTART_IN_PROGRESS_FILE="$LOGS_DIR/restart.in_progress"
RESTART_COMPLETE_FILE="$LOGS_DIR/restart.complete"

# Create signal files
create_signal_files() {
    mkdir -p "$LOGS_DIR"
    touch "$RESTART_REQUEST_FILE" 2>/dev/null || true
    touch "$RESTART_IN_PROGRESS_FILE" 2>/dev/null || true
    touch "$RESTART_COMPLETE_FILE" 2>/dev/null || true
}

# Clean signal files
clean_signal_files() {
    rm -f "$RESTART_REQUEST_FILE"
    rm -f "$RESTART_IN_PROGRESS_FILE"
    rm -f "$RESTART_COMPLETE_FILE"
}

# Check if restart is requested
is_restart_requested() {
    [ -f "$RESTART_REQUEST_FILE" ]
}

# Check if restart is in progress
is_restart_in_progress() {
    [ -f "$RESTART_IN_PROGRESS_FILE" ]
}

# Check if restart is complete
is_restart_complete() {
    [ -f "$RESTART_COMPLETE_FILE" ]
}

# Signal restart request
signal_restart_request() {
    echo "$(date)" > "$RESTART_REQUEST_FILE"
    echo -e "${YELLOW}🔄 Сигнал перезапуску відправлено...${NC}"
}

# Signal restart in progress
signal_restart_in_progress() {
    echo "$(date)" > "$RESTART_IN_PROGRESS_FILE"
    rm -f "$RESTART_REQUEST_FILE"
    rm -f "$RESTART_COMPLETE_FILE"
}

# Signal restart complete
signal_restart_complete() {
    echo "$(date)" > "$RESTART_COMPLETE_FILE"
    rm -f "$RESTART_IN_PROGRESS_FILE"
}

# Wait for restart to complete
wait_for_restart_complete() {
    local timeout=120
    local interval=2
    local elapsed=0
    
    echo -e "${BLUE}⏳ Очікую завершення перезапуску...${NC}"
    
    while [ $elapsed -lt $timeout ]; do
        if is_restart_complete; then
            echo -e "${GREEN}✅ Перезапуск завершено!${NC}"
            rm -f "$RESTART_COMPLETE_FILE"
            return 0
        fi
        
        sleep $interval
        elapsed=$((elapsed + interval))
        echo -n "."
    done
    
    echo -e "${RED}❌ Таймаут очікування перезапуску${NC}"
    return 1
}

# Interactive command handler
handle_interactive_command() {
    local command=$1
    
    case $command in
        "restart"|"r")
            echo -e "${YELLOW}🔄 Запит перезапуску...${NC}"
            signal_restart_request
            return 0
            ;;
        "status"|"s")
            echo -e "${BLUE}📊 Статус сервісів:${NC}"
            check_service_status "$BACKEND_URL/health" "Backend" $BACKEND_PORT
            check_service_status "$FRONTEND_URL" "Frontend" $FRONTEND_PORT
            check_service_status "$PRISMA_URL" "Prisma Studio" $PRISMA_PORT
            check_database_status
            return 0
            ;;
        "logs"|"l")
            echo -e "${BLUE}📋 Останні логи:${NC}"
            show_all_logs "" 20
            return 0
            ;;
        "help"|"h"|"?")
            show_interactive_help
            return 0
            ;;
        "quit"|"q"|"exit")
            echo -e "${YELLOW}👋 Вихід з моніторингу...${NC}"
            exit 0
            ;;
        *)
            echo -e "${RED}❌ Невідома команда: $command${NC}"
            echo -e "${BLUE}💡 Введіть 'help' для списку команд${NC}"
            return 0
            ;;
    esac
}

# Show interactive help
show_interactive_help() {
    echo -e "${CYAN}📋 Доступні команди:${NC}"
    echo -e "${CYAN}========================${NC}"
    echo -e "  ${GREEN}restart${NC} (r)  - Перезапустити сервіси"
    echo -e "  ${GREEN}status${NC} (s)   - Показати статус сервісів"
    echo -e "  ${GREEN}logs${NC} (l)     - Показати останні логи"
    echo -e "  ${GREEN}help${NC} (h)     - Показати цю довідку"
    echo -e "  ${GREEN}quit${NC} (q)     - Вийти з моніторингу"
    echo -e "${CYAN}========================${NC}"
}

# Enhanced monitoring with interactive mode
monitor_processes_interactive() {
    echo -e "${BLUE}📊 Інтерактивний моніторинг (введіть 'help' для команд)...${NC}"
    echo -e "${BLUE}💡 Команди можна вводити в будь-який момент${NC}"
    
    # Create signal files
    create_signal_files
    
    # Get PIDs
    local backend_pid=$(cat "$LOGS_DIR/backend.pid" 2>/dev/null)
    local frontend_pid=$(cat "$LOGS_DIR/frontend.pid" 2>/dev/null)
    local prisma_pid=$(cat "$LOGS_DIR/prisma-studio.pid" 2>/dev/null)
    
    # Set up non-blocking input
    if command_exists stty; then
        stty -echo -icanon time 0 min 0 2>/dev/null || true
    fi
    
    local input=""
    local last_check=0
    
    while true; do
        # Check for user input (non-blocking)
        if read -t 0 input 2>/dev/null; then
            input=$(echo "$input" | tr -d '\r\n' | xargs)
            if [ ! -z "$input" ]; then
                handle_interactive_command "$input"
            fi
        fi
        
        # Check for restart signals every 2 seconds
        local current_time=$(date +%s)
        if [ $((current_time - last_check)) -ge 2 ]; then
            last_check=$current_time
            
            # Check if restart is requested
            if is_restart_requested; then
                echo -e "${YELLOW}🔄 Перезапуск запитується...${NC}"
                rm -f "$RESTART_REQUEST_FILE"
            fi
            
            # Check if restart is in progress
            if is_restart_in_progress; then
                echo -e "${BLUE}⏳ Перезапуск виконується...${NC}"
                wait_for_restart_complete
                
                # Update PIDs after restart
                backend_pid=$(cat "$LOGS_DIR/backend.pid" 2>/dev/null)
                frontend_pid=$(cat "$LOGS_DIR/frontend.pid" 2>/dev/null)
                prisma_pid=$(cat "$LOGS_DIR/prisma-studio.pid" 2>/dev/null)
                
                echo -e "${GREEN}✅ Моніторинг відновлено після перезапуску${NC}"
            fi
        fi
        
        # Check process health every 10 seconds
        if [ $((current_time % 10)) -eq 0 ]; then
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
        fi
        
        sleep 1
    done
    
    # Restore terminal settings
    if command_exists stty; then
        stty echo icanon 2>/dev/null || true
    fi
    
    # Clean up signal files
    clean_signal_files
} 