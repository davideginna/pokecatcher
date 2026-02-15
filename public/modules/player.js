// Player movement and controls

import { elements } from './ui.js';
import { INITIAL_CONFIG } from './constants.js';

// Player position
let playerX = 0;

// Keyboard state
const keys = {};

// Get player X position
export function getPlayerX() {
    return playerX;
}

// Set player X position
export function setPlayerX(x) {
    playerX = x;
    updatePlayerPosition();
}

// Update player visual position
function updatePlayerPosition() {
    const playerWidth = elements.player.offsetWidth;
    const gameWidth = elements.gameArea.offsetWidth;

    playerX = Math.max(playerWidth / 2, Math.min(gameWidth - playerWidth / 2, playerX));
    elements.player.style.left = playerX + 'px';
}

// Initialize player position (center of game area)
export function initPlayerPosition() {
    playerX = elements.gameArea.offsetWidth / 2;
    updatePlayerPosition();
}

// Handle keyboard movement
export function handleKeyboardMovement(isGameRunning, isPaused) {
    if (!isGameRunning || isPaused) return;

    const speed = INITIAL_CONFIG.playerSpeed;

    if (keys['ArrowLeft']) {
        playerX -= speed;
    }
    if (keys['ArrowRight']) {
        playerX += speed;
    }

    updatePlayerPosition();
}

// Setup mouse movement
export function setupMouseMovement(isGameRunningFn, isPausedFn) {
    elements.gameArea.addEventListener('mousemove', (e) => {
        if (!isGameRunningFn() || isPausedFn()) return;

        const rect = elements.gameArea.getBoundingClientRect();
        playerX = e.clientX - rect.left;
        updatePlayerPosition();
    });
}

// Setup keyboard controls
export function setupKeyboardControls() {
    document.addEventListener('keydown', (e) => {
        keys[e.key] = true;
    });

    document.addEventListener('keyup', (e) => {
        keys[e.key] = false;
    });
}
