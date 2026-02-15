// High scores and localStorage management

const STORAGE_KEY = 'pokemonCatcherScores';
const MAX_SCORES = 5;

// Save score to localStorage
export function saveScore(playerName, score, level, stats) {
    const scores = getHighScores();

    const newScore = {
        name: playerName,
        score: score,
        level: level,
        stats: { ...stats },
        date: new Date().toISOString()
    };

    scores.push(newScore);
    scores.sort((a, b) => b.score - a.score);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores.slice(0, MAX_SCORES)));
}

// Get high scores from localStorage
export function getHighScores() {
    const scores = localStorage.getItem(STORAGE_KEY);
    return scores ? JSON.parse(scores) : [];
}

// Clear all high scores
export function clearHighScores() {
    localStorage.removeItem(STORAGE_KEY);
}

// Display high scores in the UI
export function displayHighScores() {
    const scores = getHighScores();
    const scoresList = document.getElementById('scores-list');

    if (scores.length === 0) {
        scoresList.innerHTML = '<p style="color: #999; padding: 20px;">Nessun punteggio ancora. Inizia a giocare!</p>';
        return;
    }

    scoresList.innerHTML = scores.map((entry, index) => `
        <div class="score-entry">
            <div class="rank">${index + 1}°</div>
            <div class="stats">
                <div><strong>${entry.name || 'Giocatore'}</strong></div>
                <div style="font-size: 0.9em; color: #666;">Livello ${entry.level}</div>
                <div class="stats-icons">
                    <span><img src="/assets/img/pokeball.svg"> ${entry.stats.pokeball}</span>
                    <span><img src="/assets/img/megaball.svg"> ${entry.stats.megaball}</span>
                    <span><img src="/assets/img/ultraball.svg"> ${entry.stats.ultraball}</span>
                    <span><img src="/assets/img/masterball.svg"> ${entry.stats.masterball}</span>
                    <span><img src="/assets/img/teamrocket.svg"> ${entry.stats.teamrocket}</span>
                </div>
            </div>
            <div class="points">${entry.score} pt</div>
        </div>
    `).join('');
}
