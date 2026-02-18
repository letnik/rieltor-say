#!/bin/bash

# =============================================================================
# Rieltor Says - Docker Status
# =============================================================================
# Перевірка статусу Docker сервісів
# =============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}🐳 Docker Environment - Статус${NC}"
echo -e "${CYAN}================================${NC}"

if ! command -v docker &>/dev/null; then
    echo -e "${RED}❌ Docker не встановлено${NC}"
    exit 1
fi

if ! docker info &>/dev/null; then
    echo -e "${RED}❌ Docker daemon не запущений${NC}"
    exit 1
fi

echo ""
docker compose ps
echo ""
echo -e "${BLUE}Сервіси:${NC} Frontend http://localhost:3003 | Backend http://localhost:8000"
echo ""
