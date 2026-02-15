// Main game orchestrator
import { getBallsToSpawn } from './modules/constants.js';
import { initAudio, enableAudio } from './modules/audio.js';
import {
    elements,
    validatePlayerName,
    showQuitModal, hideQuitModal,
    showRulesModal, hideRulesModal,
    showClearScoresModal, hideClearScoresModal
} from './modules/ui.js';
import { setupMouseMovement, setupKeyboardControls, handleKeyboardMovement } from './modules/player.js';
import { createBall } from './modules/ball-manager.js';
import {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    collectBall,
    onBallMissed,
    setSpawnInterval
} from './modules/game-state.js';
import { displayHighScores, clearHighScores, getHighScores } from './modules/score-manager.js';

// Initialize audio
initAudio();

// Enable audio on first interaction
document.addEventListener('click', enableAudio, { once: true });
document.addEventListener('keydown', enableAudio, { once: true });

// Start button
elements.startBtn.addEventListener('click', () => {
    const playerName = validatePlayerName();
    if (!playerName) return;

    enableAudio();
    startGameWithBalls(playerName);
});

// Pause button
elements.pauseBtn.addEventListener('click', () => {
    togglePause();
});

// Quit button
elements.quitBtn.addEventListener('click', () => {
    showQuitModal();
});

// Modal handlers
elements.modalCancel.addEventListener('click', () => {
    hideQuitModal();
});

elements.modalConfirm.addEventListener('click', () => {
    hideQuitModal();
    endGame(true);
});

elements.rulesBtn.addEventListener('click', () => {
    showRulesModal();
});

elements.rulesCloseBtn.addEventListener('click', () => {
    hideRulesModal();
});

// Rules close X button
const rulesCloseX = document.getElementById('rules-close-x');
rulesCloseX.addEventListener('click', () => {
    hideRulesModal();
});

elements.clearScoresBtn.addEventListener('click', () => {
    const scores = getHighScores();
    if (scores.length === 0) return;
    showClearScoresModal();
});

elements.clearCancelBtn.addEventListener('click', () => {
    hideClearScoresModal();
});

elements.clearConfirmBtn.addEventListener('click', () => {
    clearHighScores();
    displayHighScores();
    hideClearScoresModal();
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!elements.gameScreen || elements.gameScreen.style.display === 'none') return;

    if (e.key === 'Escape') {
        e.preventDefault();
        togglePause();
    } else if (e.key === 'q' || e.key === 'Q') {
        e.preventDefault();
        showQuitModal();
    }
});

// Toggle pause
function togglePause() {
    if (!gameState.isGameRunning) return;

    if (gameState.isPaused) {
        resumeGame(collectBall, onBallMissed);
    } else {
        pauseGame(collectBall, onBallMissed);
        if (elements.quitModal.style.display === 'flex') {
            // Auto-pause when showing quit modal
        }
    }
}

// Start game with ball spawning
function startGameWithBalls(playerName) {
    startGame(playerName, spawnBalls);

    // Set up recurring spawn
    setSpawnInterval(() => {
        if (!gameState.isPaused) {
            spawnBalls();
        }
    }, gameState.gameSpeed);
}

// Spawn multiple balls
function spawnBalls() {
    const ballsToSpawn = getBallsToSpawn(gameState.level);
    for (let i = 0; i < ballsToSpawn; i++) {
        setTimeout(() => {
            createBall(
                gameState.level,
                gameState.fallDuration,
                collectBall,
                onBallMissed,
                () => gameState.isPaused
            );
        }, i * 300);
    }
}

// Setup player controls
setupMouseMovement(
    () => gameState.isGameRunning,
    () => gameState.isPaused
);
setupKeyboardControls();

// Game loop for keyboard movement
setInterval(() => {
    handleKeyboardMovement(gameState.isGameRunning, gameState.isPaused);
}, 16);

// Initialize high scores display
displayHighScores();

console.log('🎮 Pokemon Ball Catcher Ready!');
console.log('Click "Inizia Gioco" to start!');
