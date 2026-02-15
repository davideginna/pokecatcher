// UI and modal management

// DOM elements
export const elements = {
    mainMenu: document.getElementById('main-menu'),
    gameScreen: document.getElementById('game-screen'),
    gameArea: document.getElementById('game-area'),
    player: document.getElementById('player'),
    scoreDisplay: document.getElementById('score'),
    levelDisplay: document.getElementById('level'),
    rocketCountDisplay: document.getElementById('rocket-count'),
    missedCountDisplay: document.getElementById('missed-count'),
    playerNameInput: document.getElementById('player-name'),
    nameError: document.getElementById('name-error'),

    // Buttons
    startBtn: document.getElementById('start-btn'),
    pauseBtn: document.getElementById('pause-btn'),
    quitBtn: document.getElementById('quit-btn'),
    rulesBtn: document.getElementById('rules-btn'),
    clearScoresBtn: document.getElementById('clear-scores-btn'),

    // Modals
    quitModal: document.getElementById('quit-modal'),
    rulesModal: document.getElementById('rules-modal'),
    clearScoresModal: document.getElementById('clear-scores-modal'),

    // Modal buttons
    modalCancel: document.getElementById('modal-cancel'),
    modalConfirm: document.getElementById('modal-confirm'),
    rulesCloseBtn: document.getElementById('rules-close-btn'),
    clearCancelBtn: document.getElementById('clear-cancel-btn'),
    clearConfirmBtn: document.getElementById('clear-confirm-btn')
};

// Update score display
export function updateScore(score) {
    elements.scoreDisplay.textContent = score;
}

// Update level display
export function updateLevel(level) {
    elements.levelDisplay.textContent = level;
}

// Update rocket count display
export function updateRocketCount(count) {
    elements.rocketCountDisplay.textContent = count;
}

// Update missed balls display
export function updateMissedCount(count) {
    elements.missedCountDisplay.textContent = count;
}

// Validate player name
export function validatePlayerName() {
    const playerName = elements.playerNameInput.value.trim();

    if (!playerName) {
        elements.nameError.style.display = 'block';
        elements.playerNameInput.focus();
        elements.playerNameInput.style.borderColor = '#ff0000';
        return null;
    }

    // Hide error if name is valid
    elements.nameError.style.display = 'none';
    elements.playerNameInput.style.borderColor = '#667eea';

    return playerName;
}

// Show/hide screens
export function showGameScreen() {
    elements.mainMenu.style.display = 'none';
    elements.gameScreen.style.display = 'block';
}

export function showMainMenu() {
    elements.gameScreen.style.display = 'none';
    elements.mainMenu.style.display = 'block';
}

// Update pause button text
export function updatePauseButton(isPaused) {
    elements.pauseBtn.textContent = isPaused
        ? '▶ Riprendi (ESC)'
        : '⏸ Pausa (ESC)';
}

// Modal management
export function showQuitModal() {
    elements.quitModal.style.display = 'flex';
}

export function hideQuitModal() {
    elements.quitModal.style.display = 'none';
}

export function showRulesModal() {
    elements.rulesModal.style.display = 'flex';
}

export function hideRulesModal() {
    elements.rulesModal.style.display = 'none';
}

export function showClearScoresModal() {
    elements.clearScoresModal.style.display = 'flex';
}

export function hideClearScoresModal() {
    elements.clearScoresModal.style.display = 'none';
}
