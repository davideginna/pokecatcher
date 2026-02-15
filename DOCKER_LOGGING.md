# Docker Logging Setup

Il gioco scrive automaticamente i log su file nella directory `/app/logs` del container.

## Come montare i log in locale

### 1. Crea una directory per i log in locale

```bash
mkdir -p logs
```

### 2. Ferma e rimuovi il container esistente (se presente)

```bash
docker stop pokecatch
docker rm pokecatch
```

### 3. Ricostruisci l'immagine

```bash
docker build -t pokecatch:0.1 .
```

### 4. Avvia il container con il volume mount

```bash
docker run -d \
  -p 8080:8080 \
  -v $(pwd)/logs:/app/logs \
  --name pokecatch \
  pokecatch:0.1
```

**Spiegazione dei parametri:**
- `-d`: Esegue il container in background
- `-p 8080:8080`: Mappa la porta 8080 del container alla porta 8080 locale
- `-v $(pwd)/logs:/app/logs`: Monta la directory `logs` locale nella directory `/app/logs` del container
- `--name pokecatch`: Assegna il nome `pokecatch` al container

### 5. Verifica i log

I log vengono scritti in file giornalieri con formato:

```
logs/game-YYYY-MM-DD.log
```

**Esempi:**
```bash
# Visualizza i log in tempo reale
tail -f logs/game-$(date +%Y-%m-%d).log

# Visualizza tutti i log di oggi
cat logs/game-$(date +%Y-%m-%d).log

# Cerca eventi specifici
grep "Team Rocket" logs/game-*.log
grep "LEVEL UP" logs/game-*.log
grep "Game Over" logs/game-*.log
```

## Formato dei log

I log contengono informazioni dettagliate su:
- ✅ Inizio partita con nome giocatore
- ⚡ Sfere raccolte (tipo e punti)
- 🚀 Team Rocket catturati
- ❌ Sfere perse
- 📈 Level up con difficoltà
- 💀 Game over con statistiche complete

**Esempio di log:**
```
[2026-02-15T10:30:00.000Z] [GAME] 🎮 ========================================
[2026-02-15T10:30:00.100Z] [GAME] 🎮 Nuova partita iniziata! Giocatore: Ash
[2026-02-15T10:30:00.200Z] [GAME] 🎮 ========================================
[2026-02-15T10:30:05.500Z] [GAME] ⚡ POKEBALL preso! (+1pt) | Score: 0 → 1
[2026-02-15T10:30:08.300Z] [GAME] ⚡ MEGABALL preso! (+2pt) | Score: 1 → 3
[2026-02-15T10:30:12.100Z] [GAME] 🚀 Team Rocket catturato! (-2pt) | Totale R: 1/5
[2026-02-15T10:30:15.800Z] [GAME] ❌ ULTRABALL perso! | Perse: 1/20
[2026-02-15T10:30:25.000Z] [GAME] 📈 LEVEL UP! Livello 2 | Velocità: 1850ms | Caduta: 3350ms
[2026-02-15T10:35:00.000Z] [GAME] 💀 ========================================
[2026-02-15T10:35:00.100Z] [GAME] 💀 Game Over! Giocatore: Ash
[2026-02-15T10:35:00.200Z] [GAME] 💀 Punteggio finale: 25 | Livello: 3
[2026-02-15T10:35:00.300Z] [GAME] 💀 Statistiche: Pokeball=10, Megaball=5, Ultraball=3, Masterball=2, TeamRocket=3
[2026-02-15T10:35:00.400Z] [GAME] 💀 Team Rocket: 3/5 | Sfere perse: 15/20
[2026-02-15T10:35:00.500Z] [GAME] 💀 ========================================
```

## Visualizzare i log Docker (stdout)

I log vengono scritti sia su file che su stdout del container:

```bash
# Visualizza tutti i log del container
docker logs pokecatch

# Segui i log in tempo reale
docker logs -f pokecatch

# Visualizza solo gli ultimi 50 log
docker logs --tail 50 pokecatch
```

## Pulizia

Per rimuovere i vecchi log:

```bash
# Rimuovi log più vecchi di 7 giorni
find logs/ -name "game-*.log" -mtime +7 -delete
```
