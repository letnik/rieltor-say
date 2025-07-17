#!/bin/bash

echo "🚀 Встановлення Docker через Colima для macOS..."

# Перевірка чи встановлений Homebrew
if ! command -v brew &> /dev/null; then
    echo "❌ Homebrew не встановлений. Встановлюю..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

# Встановлення Colima та Docker
echo "📦 Встановлюю Colima та Docker..."
brew install colima
brew install docker
brew install docker-compose

# Запуск Colima
echo "🔧 Запускаю Colima..."
colima start --memory 4 --cpu 2

# Перевірка встановлення
echo "✅ Перевіряю встановлення..."
docker --version
docker-compose --version

echo "🎉 Docker готовий до використання!"
echo "Тепер можете запустити проект:"
echo "docker-compose up --build" 