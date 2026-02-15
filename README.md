# 🎮 Pokemon Ball Catcher Game

Un gioco semplice per la demo Docker - raccogli le Pokeball con Pikachu!

## 🎯 Come Giocare

- Usa le **frecce ⬅️➡️** o il **mouse 🖱️** per muovere Pikachu
- Raccogli le sfere che cadono dall'alto!

### Punteggi:
- ⚪ **Pokeball**: +1 punto (50% probabilità)
- 🔵 **Megaball**: +2 punti (40% probabilità)
- 🟡 **Ultraball**: +3 punti (25% probabilità)
- 🔴 **Masterball**: +5 punti (5% probabilità)
- 💀 **Team Rocket**: -2 punti (15% probabilità)

La difficoltà aumenta ogni 10 punti! ⚡

## 🚀 Esecuzione Locale

```bash
# Installa dipendenze
npm install

# Avvia il server
npm start
```

Apri http://localhost:8080 nel browser

## 🐳 Esecuzione con Docker

### Build dell'immagine:
```bash
docker build -t pokemon-catcher .
```

### Run del container:
```bash
docker run -p 8080:8080 pokemon-catcher
```

Apri http://localhost:8080 nel browser

### Multi-stage Build

Il Dockerfile usa un build multi-stage:
- **Stage 1 (builder)**: Installa le dipendenze
- **Stage 2 (runtime)**: Copia solo i file necessari per l'esecuzione

Questo riduce la dimensione dell'immagine finale! 🎯

## 📁 Struttura del Progetto

```
.
├── Dockerfile              # Multi-stage Docker build
├── package.json           # Dipendenze Node.js
├── server.js             # Server Express
├── public/               # File statici
│   ├── index.html       # HTML del gioco
│   ├── style.css        # Stili
│   └── game.js          # Logica del gioco
└── src/
    └── assets/
        └── img/         # Immagini Pokemon
            ├── pika.svg
            ├── pokeball.svg
            ├── megaball.svg
            ├── ultraball.svg
            ├── masterball.svg
            └── teamrocket.svg
```

## 🎓 Demo per Talk Docker

Questo progetto dimostra:
1. ✅ Build multi-stage per ottimizzare l'immagine
2. ✅ Containerizzazione di un'applicazione Node.js
3. ✅ Port mapping (8080:8080)
4. ✅ Health check del container
5. ✅ Best practices (.dockerignore, alpine image)

Buon divertimento! ⚡🎮
