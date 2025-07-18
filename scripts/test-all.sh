#!/bin/bash

echo "🧪 Running all tests..."

# Frontend tests
echo "Testing frontend..."
cd frontend && npm test -- --passWithNoTests
FRONTEND_EXIT_CODE=$?

# Backend tests
echo "Testing backend..."
cd ../backend && npm test -- --run
BACKEND_EXIT_CODE=$?

# Integration tests (if needed)
echo "Testing API endpoints..."
cd ../backend && npm run dev &
BACKEND_PID=$!
sleep 5

# Test health endpoint
curl -f http://localhost:8000/api/health
HEALTH_EXIT_CODE=$?

# Kill backend
kill $BACKEND_PID

# Check all exit codes
if [ $FRONTEND_EXIT_CODE -eq 0 ] && [ $BACKEND_EXIT_CODE -eq 0 ] && [ $HEALTH_EXIT_CODE -eq 0 ]; then
    echo "✅ All tests passed!"
    exit 0
else
    echo "❌ Some tests failed!"
    exit 1
fi 