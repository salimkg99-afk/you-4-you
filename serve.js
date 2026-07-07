import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// For Single Page Application (SPA) routing, serve index.html for any direct routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server started successfully.`);
  console.log(`Serving site at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server.`);
  
  // Open website in the default web browser automatically
  const url = `http://localhost:${PORT}`;
  const startCommand = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${startCommand} ${url}`);
});
