const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 8080;

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Middleware
app.use(express.json());
app.use(express.static('public'));
app.use('/assets', express.static('src/assets'));

// Logging endpoint
app.post('/api/log', (req, res) => {
  const { message, level = 'info', timestamp } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const logDate = new Date().toISOString().split('T')[0];
  const logFile = path.join(logsDir, `game-${logDate}.log`);
  const logTimestamp = timestamp || new Date().toISOString();
  const logEntry = `[${logTimestamp}] [${level.toUpperCase()}] ${message}\n`;

  // Append to log file
  fs.appendFile(logFile, logEntry, (err) => {
    if (err) {
      console.error('Error writing to log file:', err);
      return res.status(500).json({ error: 'Failed to write log' });
    }
    res.status(200).json({ success: true });
  });

  // Also log to console for docker logs
  console.log(logEntry.trim());
});

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎮 Pokemon Catcher Game running on http://localhost:${PORT}`);
  console.log(`🐭 Ready to catch some Pokeballs!`);
});
