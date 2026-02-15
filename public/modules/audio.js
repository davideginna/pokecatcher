// Audio management

// Sound files
const soundPaths = {
    ball: '/assets/sound/ball.mp3',
    teamrocket: '/assets/sound/teamrocket.mp3',
    levelup: '/assets/sound/levelup.mp3',
    vln: '/assets/sound/vln.mp3',
    startpc: '/assets/sound/startpc.mp3',
    pausa: '/assets/sound/pausa.mp3',
    stoppc: '/assets/sound/stoppc.mp3'
};

// Audio objects
export const sounds = {};

// Audio enabled flag
let audioEnabled = false;

// Initialize and preload all sounds
export function initAudio() {
    Object.keys(soundPaths).forEach(key => {
        sounds[key] = new Audio(soundPaths[key]);
        sounds[key].preload = 'auto';
        sounds[key].volume = 0.5;
    });
}

// Enable audio on first interaction
export function enableAudio() {
    if (!audioEnabled) {
        audioEnabled = true;

        // Play and immediately pause to unlock audio on iOS/Safari
        sounds.ball.play().then(() => {
            sounds.ball.pause();
            sounds.ball.currentTime = 0;
        }).catch(() => {});

        // Update audio status display
        const audioStatus = document.getElementById('audio-status');
        if (audioStatus) {
            audioStatus.textContent = '🔊 Audio attivo!';
            audioStatus.style.color = '#00cc00';
            setTimeout(() => {
                audioStatus.style.opacity = '0';
            }, 2000);
        }

        console.log('🔊 Audio enabled!');
    }
}

// Play a sound
export function playSound(sound) {
    if (audioEnabled && sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Audio play failed:', e));
    }
}

// Check if audio is enabled
export function isAudioEnabled() {
    return audioEnabled;
}
