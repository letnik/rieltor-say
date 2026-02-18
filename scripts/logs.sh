#!/bin/bash

# =============================================================================
# Rieltor Says - Logs Viewer
# =============================================================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${CYAN}📋 Перегляд логів Rieltor Says${NC}"
echo -e "${CYAN}================================${NC}"
echo ""

# Check if logs directory exists
if [ ! -d "logs" ]; then
    echo -e "${YELLOW}⚠️  Директорія logs не знайдена${NC}"
    echo -e "${BLUE}💡 Створюю директорію logs...${NC}"
    mkdir -p logs
fi

# Show backend logs
echo -e "${BLUE}🔧 Backend логи:${NC}"
if [ -f "backend/logs/access_$(date +%Y-%m-%d).log" ]; then
    echo -e "   📄 access_$(date +%Y-%m-%d).log (останні 20 рядків):"
    tail -20 "backend/logs/access_$(date +%Y-%m-%d).log" 2>/dev/null || echo "   ❌ Не вдалося прочитати"
else
    echo -e "   ❌ Логи backend не знайдено"
fi
echo ""

# Show frontend logs
echo -e "${BLUE}🎨 Frontend логи:${NC}"
if [ -d "frontend/logs" ]; then
    echo -e "   📁 Директорія frontend/logs існує"
    ls -la frontend/logs/ 2>/dev/null || echo "   ❌ Не вдалося переглянути"
else
    echo -e "   ❌ Директорія frontend/logs не знайдена"
fi
echo ""

# Show general logs
echo -e "${BLUE}📋 Загальні логи:${NC}"
if [ -d "logs" ]; then
    echo -e "   📁 Директорія logs існує"
    ls -la logs/ 2>/dev/null || echo "   ❌ Не вдалося переглянути"
else
    echo -e "   ❌ Директорія logs не знайдена"
fi
echo ""

echo -e "${GREEN}✅ Перегляд логів завершено${NC}"
