#!/bin/bash

# =============================================================================
# Rieltor Says - Docker Development Environment
# =============================================================================
# Запуск всіх сервісів через Docker Compose (PostgreSQL, Redis, Backend, Frontend)
# =============================================================================

set -e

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

echo -e "${CYAN}🐳 Rieltor Says - Docker Development Environment${NC}"
echo -e "${CYAN}=================================================${NC}"

# Check Docker
if ! command -v docker &>/dev/null; then
    echo -e "${RED}❌ Docker не знайдено. Встановіть Docker: https://docs.docker.com/get-docker/${NC}"
    exit 1
fi

if ! docker info &>/dev/null; then
    echo -e "${RED}❌ Docker daemon не запущений. Запустіть Docker Desktop.${NC}"
    exit 1
fi

# Check docker-compose.yml
if [[ ! -f "docker-compose.yml" ]]; then
    echo -e "${RED}❌ docker-compose.yml не знайдено в $ROOT_DIR${NC}"
    exit 1
fi

echo -e "${BLUE}🚀 Запуск сервісів (docker compose up -d)...${NC}"
docker compose up -d

echo ""
echo -e "${GREEN}✅ Docker середовище запущено!${NC}"
echo -e "${CYAN}=================================================${NC}"
echo -e "${BLUE}📱 Frontend:${NC}    http://localhost:3003"
echo -e "${BLUE}🔧 Backend:${NC}     http://localhost:8000"
echo -e "${BLUE}📊 API Health:${NC}  http://localhost:8000/health"
echo -e "${BLUE}🐘 PostgreSQL:${NC} localhost:5432"
echo -e "${BLUE}📦 Redis:${NC}       localhost:6379"
echo -e "${CYAN}=================================================${NC}"
echo -e "${YELLOW}💡 Статус: ${GREEN}./scripts/docker-status.sh${NC}"
echo -e "${YELLOW}💡 Зупинка: ${GREEN}./scripts/docker-stop.sh${NC} або ${GREEN}docker compose down${NC}"
echo ""
