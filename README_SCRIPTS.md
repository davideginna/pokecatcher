# 🎮 Pokemon Ball Catcher - Script Docker

Script bash per gestire facilmente il container Docker del gioco.

## 📜 Script disponibili

### 1. `run-docker.sh` - Avvia tutto
**Cosa fa:**
- ✅ Ferma e rimuove container esistente
- ✅ Crea directory logs
- ✅ Build dell'immagine Docker
- ✅ Avvia il container con volume mount per i log

**Uso:**
```bash
./run-docker.sh
```

Dopo l'esecuzione, il gioco sarà disponibile su: **http://localhost:8080**

---

### 2. `stop-docker.sh` - Ferma il container
**Cosa fa:**
- 🛑 Ferma il container in esecuzione

**Uso:**
```bash
./stop-docker.sh
```

---

### 3. `view-logs.sh` - Visualizza i log
**Cosa fa:**
- 📋 Visualizza i log in vari modi

**Uso:**
```bash
# Visualizza log Docker in tempo reale (stdout)
./view-logs.sh docker

# Visualizza log da file di oggi in tempo reale
./view-logs.sh file

# Mostra tutti i file di log disponibili
./view-logs.sh all

# Cerca nei log
./view-logs.sh search "Team Rocket"
./view-logs.sh search "LEVEL UP"
./view-logs.sh search "Game Over"
```

**Senza parametri:**
```bash
./view-logs.sh
```
Mostra le ultime 10 righe del log di oggi e le opzioni disponibili.

---

## 🚀 Quick Start

```bash
# 1. Avvia il gioco
./run-docker.sh

# 2. Apri http://localhost:8080 nel browser

# 3. Visualizza i log in tempo reale
./view-logs.sh file

# 4. Quando hai finito, ferma il container
./stop-docker.sh
```

---

## 📁 Struttura directory logs

I log vengono salvati in:
```
logs/
├── game-2026-02-15.log
├── game-2026-02-16.log
└── game-2026-02-17.log
```

Ogni file contiene tutti i log della giornata.

---

## 🔍 Esempi di ricerca nei log

```bash
# Cerca tutte le partite
./view-logs.sh search "Nuova partita iniziata"

# Cerca quante volte hai preso Team Rocket
./view-logs.sh search "Team Rocket catturato"

# Cerca tutti i Game Over
./view-logs.sh search "Game Over"

# Cerca i level up
./view-logs.sh search "LEVEL UP"

# Cerca sfere perse
./view-logs.sh search "perso!"
```

---

## 🛠️ Comandi Docker diretti

Se preferisci usare Docker direttamente:

```bash
# Ferma container
docker stop pokecatch

# Avvia container esistente
docker start pokecatch

# Riavvia container
docker restart pokecatch

# Rimuovi container
docker rm -f pokecatch

# Visualizza log
docker logs -f pokecatch

# Visualizza stato
docker ps -a | grep pokecatch
```

---

## ⚙️ Configurazione

Gli script usano queste variabili (modificabili all'interno di `run-docker.sh`):

```bash
CONTAINER_NAME="pokecatch"
IMAGE_NAME="pokecatch"
IMAGE_TAG="0.1"
PORT="8080"
```

---

## 📊 Formato log

I log contengono timestamp ISO 8601 e livello:

```
[2026-02-15T10:30:00.000Z] [GAME] 🎮 Nuova partita iniziata! Giocatore: Ash
[2026-02-15T10:30:05.500Z] [GAME] ⚡ POKEBALL preso! (+1pt) | Score: 0 → 1
[2026-02-15T10:30:08.300Z] [GAME] 🚀 Team Rocket catturato! (-2pt) | Totale R: 1/5
[2026-02-15T10:30:12.100Z] [GAME] ❌ ULTRABALL perso! | Perse: 1/20
[2026-02-15T10:30:25.000Z] [GAME] 📈 LEVEL UP! Livello 2 | Velocità: 1850ms
```
