const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve static files
app.use(express.static('public'));
app.use('/assets', express.static('src/assets'));

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎮 Pokemon Catcher Game running on http://localhost:${PORT}`);
  console.log(`🐭 Ready to catch some Pokeballs!`);
});
