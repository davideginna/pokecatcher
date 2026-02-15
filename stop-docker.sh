#!/bin/bash

# Script per fermare Pokemon Ball Catcher Docker container

CONTAINER_NAME="pokecatch"

echo "🛑 Fermando Pokemon Ball Catcher..."
echo "======================================"

if docker ps --filter name=${CONTAINER_NAME} --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
    docker stop ${CONTAINER_NAME}
    echo "✅ Container ${CONTAINER_NAME} fermato"
else
    echo "ℹ️  Container ${CONTAINER_NAME} non è in esecuzione"
fi

echo ""
echo "💡 Per riavviare: docker start ${CONTAINER_NAME}"
echo "💡 Per rimuovere: docker rm ${CONTAINER_NAME}"
echo "💡 O usa: ./run-docker.sh per rebuild e restart completo"
