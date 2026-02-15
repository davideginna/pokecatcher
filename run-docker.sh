#!/bin/bash

# Script per avviare Pokemon Ball Catcher in Docker
# Con logging su file locale

set -e  # Exit on error

CONTAINER_NAME="pokecatch"
IMAGE_NAME="pokecatch"
IMAGE_TAG="0.1"
PORT="8080"

echo "🎮 Pokemon Ball Catcher - Docker Setup"
echo "======================================"

# 1. Ferma e rimuovi container esistente
echo ""
echo "🛑 Fermando container esistente (se presente)..."
if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
    docker stop ${CONTAINER_NAME} 2>/dev/null || true
    docker rm ${CONTAINER_NAME} 2>/dev/null || true
    echo "✅ Container ${CONTAINER_NAME} rimosso"
else
    echo "ℹ️  Nessun container esistente da rimuovere"
fi

# 2. Crea directory logs se non esiste
echo ""
echo "📁 Preparando directory logs..."
mkdir -p logs
echo "✅ Directory logs pronta"

# 3. Build dell'immagine Docker
echo ""
echo "🔨 Building immagine Docker..."
docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .
echo "✅ Build completata"

# 4. Avvia il container con volume mount
echo ""
echo "🚀 Avviando container..."
docker run -d \
  -p ${PORT}:${PORT} \
  -v "$(pwd)/logs:/app/logs" \
  --name ${CONTAINER_NAME} \
  ${IMAGE_NAME}:${IMAGE_TAG}

echo "✅ Container avviato"

# 5. Verifica stato
echo ""
echo "📊 Stato container:"
docker ps --filter name=${CONTAINER_NAME} --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# 6. Informazioni utili
echo ""
echo "======================================"
echo "✅ Setup completato!"
echo ""
echo "🌐 Gioco disponibile su: http://localhost:${PORT}"
echo ""
echo "📋 Comandi utili:"
echo "  - Visualizza log Docker:      docker logs -f ${CONTAINER_NAME}"
echo "  - Visualizza log su file:     tail -f logs/game-\$(date +%Y-%m-%d).log"
echo "  - Ferma container:            docker stop ${CONTAINER_NAME}"
echo "  - Riavvia container:          docker restart ${CONTAINER_NAME}"
echo "  - Rimuovi container:          docker rm -f ${CONTAINER_NAME}"
echo ""
echo "📁 I log del gioco sono salvati in: ./logs/"
echo "======================================"
