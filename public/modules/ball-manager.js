// Ball creation, tracking, and collision management

import { ballTypes, INITIAL_CONFIG, getTeamRocketProbability } from './constants.js';
import { elements } from './ui.js';

// Ball tracking - Map of ball element -> metadata
const ballsData = new Map();

// Get random ball type based on probability and level
export function getRandomBallType(level) {
    const teamRocketProbability = getTeamRocketProbability(level);

    // Check if Team Rocket appears
    if (Math.random() * 100 < teamRocketProbability) {
        return ballTypes[4]; // Return Team Rocket
    }

    // Select from other ball types
    const rand = Math.random() * 100;
    let cumulative = 0;

    for (let i = 0; i < 4; i++) {
        cumulative += ballTypes[i].probability;
        if (rand <= cumulative) {
            return ballTypes[i];
        }
    }

    return ballTypes[0]; // Fallback to pokeball
}

// Check if position overlaps with existing balls
function isPositionOverlapping(newX) {
    for (const ball of ballsData.keys()) {
        const ballX = parseFloat(ball.style.left);
        if (Math.abs(ballX - newX) < INITIAL_CONFIG.minBallDistance) {
            return true;
        }
    }
    return false;
}

// Get non-overlapping position
function getNonOverlappingPosition(gameWidth) {
    const maxX = gameWidth - 50;
    let attempts = 0;
    let posX;

    do {
        posX = Math.random() * maxX;
        attempts++;
    } while (isPositionOverlapping(posX) && attempts < 10);

    return posX;
}

// Check collision between ball and player
export function checkCollision(ball, player) {
    const ballRect = ball.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    return !(
        ballRect.right < playerRect.left ||
        ballRect.left > playerRect.right ||
        ballRect.bottom < playerRect.top ||
        ballRect.top > playerRect.bottom
    );
}

// Create a new falling ball
export function createBall(level, fallDuration, onCollect, onMiss, isPausedFn) {
    const ballType = getRandomBallType(level);
    const ball = document.createElement('img');

    ball.className = 'ball';
    ball.src = ballType.image;
    ball.dataset.points = ballType.points;
    ball.dataset.type = ballType.name;

    const posX = getNonOverlappingPosition(elements.gameArea.offsetWidth);
    ball.style.left = posX + 'px';
    ball.style.animationDuration = fallDuration + 'ms';

    elements.gameArea.appendChild(ball);

    // Track ball metadata
    const ballData = {
        startTime: Date.now(),
        duration: fallDuration,
        elapsedTime: 0,
        remainingTime: fallDuration,
        collisionCheck: null,
        removeTimeout: null
    };

    // Collision check interval
    ballData.collisionCheck = setInterval(() => {
        if (!ball.parentElement || isPausedFn()) {
            clearInterval(ballData.collisionCheck);
            return;
        }

        if (checkCollision(ball, elements.player)) {
            clearInterval(ballData.collisionCheck);
            onCollect(ball);
        }
    }, INITIAL_CONFIG.collisionCheckInterval);

    // Removal timeout
    ballData.removeTimeout = setTimeout(() => {
        if (ball.parentElement) {
            onMiss(ball);
            ball.remove();
            ballsData.delete(ball);
        }
    }, fallDuration);

    ballsData.set(ball, ballData);
}

// Pause all balls
export function pauseAllBalls() {
    ballsData.forEach((data, ball) => {
        if (ball.parentElement) {
            ball.style.animationPlayState = 'paused';

            if (data.collisionCheck) clearInterval(data.collisionCheck);
            if (data.removeTimeout) clearTimeout(data.removeTimeout);

            const now = Date.now();
            data.elapsedTime = now - data.startTime;
            data.remainingTime = data.duration - data.elapsedTime;
        }
    });
}

// Resume all balls
export function resumeAllBalls(onCollect, onMiss, isPausedFn) {
    const resumeTime = Date.now();

    ballsData.forEach((data, ball) => {
        if (ball.parentElement) {
            ball.style.animationPlayState = 'running';
            data.startTime = resumeTime - data.elapsedTime;

            // Restart collision check
            data.collisionCheck = setInterval(() => {
                if (!ball.parentElement || isPausedFn()) {
                    clearInterval(data.collisionCheck);
                    return;
                }

                if (checkCollision(ball, elements.player)) {
                    clearInterval(data.collisionCheck);
                    onCollect(ball);
                }
            }, INITIAL_CONFIG.collisionCheckInterval);

            // Restart removal timeout
            data.removeTimeout = setTimeout(() => {
                if (ball.parentElement) {
                    onMiss(ball);
                    ball.remove();
                    ballsData.delete(ball);
                }
            }, data.remainingTime);
        }
    });
}

// Clear all balls
export function clearAllBalls() {
    ballsData.forEach((data, ball) => {
        if (data.collisionCheck) clearInterval(data.collisionCheck);
        if (data.removeTimeout) clearTimeout(data.removeTimeout);
        if (ball.parentElement) ball.remove();
    });
    ballsData.clear();
}

// Remove a specific ball from tracking
export function removeBall(ball) {
    const ballData = ballsData.get(ball);
    if (ballData) {
        if (ballData.collisionCheck) clearInterval(ballData.collisionCheck);
        if (ballData.removeTimeout) clearTimeout(ballData.removeTimeout);
        ballsData.delete(ball);
    }
}
