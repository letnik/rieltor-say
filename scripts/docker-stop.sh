#!/bin/bash

# =============================================================================
# Rieltor Says - Docker Stop
# =============================================================================
# Зупинка всіх Docker сервісів
# =============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}🐳 Зупинка Docker середовища...${NC}"
docker compose down
echo -e "${GREEN}✅ Docker сервіси зупинено${NC}"
echo ""
