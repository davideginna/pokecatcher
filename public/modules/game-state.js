// Game state management

import { INITIAL_CONFIG } from './constants.js';
import { sounds, playSound } from './audio.js';
import {
    updateScore, updateLevel, updateRocketCount, updateMissedCount,
    updatePauseButton, showGameScreen, showMainMenu
} from './ui.js';
import { initPlayerPosition } from './player.js';
import { clearAllBalls, pauseAllBalls, resumeAllBalls, removeBall } from './ball-manager.js';
import { saveScore, displayHighScores } from './score-manager.js';
import { logGame } from './logger.js';

// Game state
export const gameState = {
    score: 0,
    level: 1,
    gameSpeed: INITIAL_CONFIG.gameSpeed,
    fallDuration: INITIAL_CONFIG.fallDuration,
    isGameRunning: false,
    isPaused: false,
    isGameEnding: false,
    rocketCount: 0,
    missedBalls: 0,
    playerName: '',
    stats: {
        pokeball: 0,
        megaball: 0,
        ultraball: 0,
        masterball: 0,
        teamrocket: 0
    }
};

let spawnInterval = null;
let spawnCallback = null; // Store the spawn callback

// Reset game state
function resetGameState(playerName) {
    gameState.score = 0;
    gameState.level = 1;
    gameState.rocketCount = 0;
    gameState.missedBalls = 0;
    gameState.gameSpeed = INITIAL_CONFIG.gameSpeed;
    gameState.fallDuration = INITIAL_CONFIG.fallDuration;
    gameState.isGameRunning = true;
    gameState.isPaused = false;
    gameState.isGameEnding = false;
    gameState.playerName = playerName;
    gameState.stats = {
        pokeball: 0,
        megaball: 0,
        ultraball: 0,
        masterball: 0,
        teamrocket: 0
    };
}

// Start game
export function startGame(playerName, createBallFn) {
    resetGameState(playerName);

    // Update displays
    updateScore(gameState.score);
    updateLevel(gameState.level);
    updateRocketCount(gameState.rocketCount);
    updateMissedCount(gameState.missedBalls);
    updatePauseButton(false);

    // Clear game area
    clearAllBalls();

    // Show game screen
    showGameScreen();

    // Reset player position
    initPlayerPosition();

    // Play start sound
    playSound(sounds.startpc);

    // Start spawning balls
    spawnInterval = setInterval(() => {
        if (!gameState.isPaused) {
            createBallFn();
        }
    }, gameState.gameSpeed);

    logGame('🎮 ========================================');
    logGame(`🎮 Nuova partita iniziata! Giocatore: ${playerName}`);
    logGame('🎮 ========================================');
}

// Pause game
export function pauseGame(onCollect, onMiss) {
    gameState.isPaused = true;
    updatePauseButton(true);
    playSound(sounds.pausa);
    pauseAllBalls();
    logGame('⏸ Game Paused');
}

// Resume game
export function resumeGame(onCollect, onMiss) {
    gameState.isPaused = false;
    updatePauseButton(false);
    playSound(sounds.pausa);
    resumeAllBalls(onCollect, onMiss, () => gameState.isPaused);
    logGame('▶ Game Resumed');
}

// End game
export function endGame(userQuit = false) {
    if (gameState.isGameEnding) return;
    gameState.isGameEnding = true;

    gameState.isGameRunning = false;
    gameState.isPaused = false;

    if (userQuit) {
        playSound(sounds.stoppc);
    }

    if (spawnInterval) {
        clearInterval(spawnInterval);
    }

    clearAllBalls();
    saveScore(gameState.playerName, gameState.score, gameState.level, gameState.stats);

    logGame('💀 ========================================');
    logGame(`💀 Game Over! Giocatore: ${gameState.playerName}`);
    logGame(`💀 Punteggio finale: ${gameState.score} | Livello: ${gameState.level}`);
    logGame(`💀 Statistiche: Pokeball=${gameState.stats.pokeball}, Megaball=${gameState.stats.megaball}, Ultraball=${gameState.stats.ultraball}, Masterball=${gameState.stats.masterball}, TeamRocket=${gameState.stats.teamrocket}`);
    logGame(`💀 Team Rocket: ${gameState.rocketCount}/5 | Sfere perse: ${gameState.missedBalls}/20`);
    logGame('💀 ========================================');

    showMainMenu();
    displayHighScores();
}

// Collect ball
export function collectBall(ball) {
    const points = parseInt(ball.dataset.points);
    const ballType = ball.dataset.type;
    const previousScore = gameState.score;

    // Update statistics
    gameState.stats[ballType]++;

    // Handle Team Rocket
    if (ballType === 'teamrocket') {
        logGame(`🚀 Team Rocket catturato! (-2pt) | Totale R: ${gameState.rocketCount + 1}/5`);
        playSound(sounds.teamrocket);
        gameState.rocketCount++;
        updateRocketCount(gameState.rocketCount);

        if (gameState.rocketCount >= INITIAL_CONFIG.maxTeamRockets) {
            logGame('💀 GAME OVER: 5 Team Rocket catturati!');
            setTimeout(() => endGame(), 500);
        }
    } else {
        logGame(`⚡ ${ballType.toUpperCase()} preso! (+${points}pt) | Score: ${previousScore} → ${previousScore + points}`);
        playSound(sounds.ball);
    }

    // Update score
    gameState.score = Math.max(0, gameState.score + points);
    updateScore(gameState.score);

    // Visual feedback
    ball.style.transform = 'scale(1.5)';
    ball.style.opacity = '0';

    removeBall(ball);

    setTimeout(() => {
        ball.remove();
    }, 200);

    checkLevelUp(previousScore);
}

// Handle missed ball
export function onBallMissed(ball) {
    const ballType = ball.dataset.type;

    if (ballType !== 'teamrocket') {
        gameState.missedBalls++;
        logGame(`❌ ${ballType.toUpperCase()} perso! | Perse: ${gameState.missedBalls}/20`);
        updateMissedCount(gameState.missedBalls);
        playSound(sounds.vln);

        if (gameState.missedBalls >= INITIAL_CONFIG.maxMissedBalls) {
            logGame('💀 GAME OVER: 20 sfere perse!');
            setTimeout(() => endGame(), 500);
        }
    } else {
        logGame('✅ Team Rocket evitato!');
    }
}

// Check for level up
function checkLevelUp(previousScore) {
    const previousLevel = Math.floor(previousScore / INITIAL_CONFIG.levelUpPoints) + 1;
    const newLevel = Math.floor(gameState.score / INITIAL_CONFIG.levelUpPoints) + 1;

    if (newLevel > previousLevel) {
        gameState.level = newLevel;
        updateLevel(gameState.level);
        playSound(sounds.levelup);

        // Increase difficulty
        gameState.gameSpeed = Math.max(INITIAL_CONFIG.minGameSpeed, gameState.gameSpeed - INITIAL_CONFIG.speedDecrease);
        gameState.fallDuration = Math.max(INITIAL_CONFIG.minFallDuration, gameState.fallDuration - INITIAL_CONFIG.speedDecrease);

        // Restart spawn interval with new speed
        if (spawnCallback) {
            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnCallback, gameState.gameSpeed);
        }

        logGame(`📈 LEVEL UP! Livello ${gameState.level} | Velocità: ${gameState.gameSpeed}ms | Caduta: ${gameState.fallDuration}ms`);
    }
}

// Export interval for external control
export function setSpawnInterval(callback, interval) {
    spawnCallback = callback; // Store callback for level ups
    if (spawnInterval) clearInterval(spawnInterval);
    spawnInterval = setInterval(callback, interval);
}
