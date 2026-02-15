// Game constants and configuration

// Ball types with probabilities and points
export const ballTypes = [
    { name: 'pokeball', points: 1, probability: 40, image: '/assets/img/pokeball.svg' },
    { name: 'megaball', points: 2, probability: 30, image: '/assets/img/megaball.svg' },
    { name: 'ultraball', points: 3, probability: 20, image: '/assets/img/ultraball.svg' },
    { name: 'masterball', points: 5, probability: 10, image: '/assets/img/masterball.svg' },
    { name: 'teamrocket', points: -2, probability: 0, image: '/assets/img/teamrocket.svg' } // Dynamic
];

// Initial game configuration
export const INITIAL_CONFIG = {
    gameSpeed: 2000,        // Initial spawn interval (ms)
    fallDuration: 3500,     // Initial fall duration (ms)
    minGameSpeed: 800,      // Minimum spawn interval
    minFallDuration: 2000,  // Minimum fall duration
    speedDecrease: 150,     // Speed increase per level
    levelUpPoints: 10,      // Points needed per level
    maxTeamRockets: 5,      // Game over threshold
    maxMissedBalls: 20,     // Game over threshold
    playerSpeed: 15,        // Player movement speed
    minBallDistance: 80,    // Minimum distance between balls
    collisionCheckInterval: 50 // Collision check frequency (ms)
};

// Team Rocket probability calculation
export function getTeamRocketProbability(level) {
    // Starts at 8%, increases by 2% per level, capped at 25%
    return Math.min(8 + (level * 2), 25);
}

// Calculate balls to spawn based on level
export function getBallsToSpawn(level) {
    return Math.min(1 + Math.floor(level / 3), 4);
}
