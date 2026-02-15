#!/bin/bash

# Script per visualizzare i log di Pokemon Ball Catcher

CONTAINER_NAME="pokecatch"
TODAY=$(date +%Y-%m-%d)
LOG_FILE="logs/game-${TODAY}.log"

echo "📋 Pokemon Ball Catcher - Visualizzazione Log"
echo "======================================"
echo ""

# Verifica quale tipo di log visualizzare
if [ "$1" == "docker" ]; then
    echo "📺 Visualizzando log Docker (stdout)..."
    echo "Premi Ctrl+C per uscire"
    echo ""
    docker logs -f ${CONTAINER_NAME}

elif [ "$1" == "file" ]; then
    if [ -f "${LOG_FILE}" ]; then
        echo "📁 Visualizzando log da file: ${LOG_FILE}"
        echo "Premi Ctrl+C per uscire"
        echo ""
        tail -f "${LOG_FILE}"
    else
        echo "⚠️  File di log non trovato: ${LOG_FILE}"
        echo ""
        echo "Log disponibili:"
        ls -lh logs/game-*.log 2>/dev/null || echo "Nessun log presente"
    fi

elif [ "$1" == "all" ]; then
    echo "📚 Tutti i log disponibili:"
    echo ""
    for log in logs/game-*.log; do
        if [ -f "$log" ]; then
            echo "📄 $log"
            echo "   Dimensione: $(du -h "$log" | cut -f1)"
            echo "   Righe: $(wc -l < "$log")"
            echo ""
        fi
    done

elif [ "$1" == "search" ]; then
    if [ -z "$2" ]; then
        echo "⚠️  Specificare termine di ricerca"
        echo "Esempio: $0 search 'Team Rocket'"
        exit 1
    fi
    echo "🔍 Cercando '$2' nei log..."
    echo ""
    grep -h "$2" logs/game-*.log 2>/dev/null || echo "Nessun risultato trovato"

else
    echo "Uso: $0 [opzione]"
    echo ""
    echo "Opzioni:"
    echo "  docker     - Visualizza log Docker in tempo reale (stdout)"
    echo "  file       - Visualizza log da file di oggi in tempo reale"
    echo "  all        - Mostra tutti i file di log disponibili"
    echo "  search     - Cerca nei log (es: $0 search 'LEVEL UP')"
    echo ""
    echo "Esempi comuni:"
    echo "  $0 docker                    # Log Docker live"
    echo "  $0 file                      # Log file live"
    echo "  $0 all                       # Lista tutti i log"
    echo "  $0 search 'Game Over'        # Cerca partite terminate"
    echo "  $0 search 'Team Rocket'      # Cerca Team Rocket catturati"
    echo "  $0 search 'LEVEL UP'         # Cerca level up"
    echo ""
    echo "Log di oggi: ${LOG_FILE}"
    if [ -f "${LOG_FILE}" ]; then
        echo "Dimensione: $(du -h "${LOG_FILE}" | cut -f1)"
        echo "Ultime 10 righe:"
        echo "----------------"
        tail -n 10 "${LOG_FILE}"
    else
        echo "⚠️  Nessun log per oggi ancora presente"
    fi
fi
