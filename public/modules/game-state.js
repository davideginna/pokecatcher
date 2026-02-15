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

    console.log('🎮 Game Started!');
}

// Pause game
export function pauseGame(onCollect, onMiss) {
    gameState.isPaused = true;
    updatePauseButton(true);
    playSound(sounds.pausa);
    pauseAllBalls();
    console.log('⏸ Game Paused');
}

// Resume game
export function resumeGame(onCollect, onMiss) {
    gameState.isPaused = false;
    updatePauseButton(false);
    playSound(sounds.pausa);
    resumeAllBalls(onCollect, onMiss, () => gameState.isPaused);
    console.log('▶ Game Resumed');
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
    showMainMenu();
    displayHighScores();

    console.log('💀 Game Over!');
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
        playSound(sounds.teamrocket);
        gameState.rocketCount++;
        updateRocketCount(gameState.rocketCount);

        if (gameState.rocketCount >= INITIAL_CONFIG.maxTeamRockets) {
            setTimeout(() => endGame(), 500);
        }
    } else {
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
        updateMissedCount(gameState.missedBalls);
        playSound(sounds.vln);

        if (gameState.missedBalls >= INITIAL_CONFIG.maxMissedBalls) {
            setTimeout(() => endGame(), 500);
        }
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

        // Restart spawn interval
        clearInterval(spawnInterval);
        spawnInterval = setInterval(() => {
            if (!gameState.isPaused) {
                // This will be handled by the main game loop
            }
        }, gameState.gameSpeed);

        console.log(`⚡ Level ${gameState.level}!`);
    }
}

// Export interval for external control
export function setSpawnInterval(callback, interval) {
    if (spawnInterval) clearInterval(spawnInterval);
    spawnInterval = setInterval(callback, interval);
}
