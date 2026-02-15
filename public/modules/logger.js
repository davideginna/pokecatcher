// Client-side logger that sends logs to server

let loggingEnabled = true;

// Send log to server
async function sendLog(message, level = 'info') {
    if (!loggingEnabled) return;

    try {
        await fetch('/api/log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message,
                level,
                timestamp: new Date().toISOString()
            })
        });
    } catch (error) {
        // Silently fail to avoid infinite loops
        console.error('Failed to send log to server:', error);
    }
}

// Logger functions
export function logInfo(message) {
    console.log(message);
    sendLog(message, 'info');
}

export function logWarning(message) {
    console.warn(message);
    sendLog(message, 'warning');
}

export function logError(message) {
    console.error(message);
    sendLog(message, 'error');
}

export function logGame(message) {
    console.log(message);
    sendLog(message, 'game');
}

// Disable logging (for testing)
export function disableLogging() {
    loggingEnabled = false;
}

// Enable logging
export function enableLogging() {
    loggingEnabled = true;
}
