# Парсингові та інтеграційні тести

Ця папка містить лише парсингові та інтеграційні тести для експериментів.

## Важливо:
- **Frontend unit тести** зберігаються поруч з компонентами: `frontend/src/**/Component.test.tsx`
- **Backend unit тести** зберігаються поруч з сервісами: `backend/src/services/Service.test.ts`
- **API/manual тести** (наприклад, test-api.html) зберігаються у `backend/tests/`
- **Інтеграційні тести** (E2E, парсинг) — тут або у відповідних integration-папках

## Приклад запуску:

```bash
# Frontend unit тести
cd frontend && npm test

# Backend unit тести
cd backend && npm test

# API/manual тести
open backend/tests/test-api.html
``` 