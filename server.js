import { createServer } from 'http';
import { createBareServer } from '@mercuryworkshop/bare-as-module3';
import express from 'express';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const bareServer = createBareServer('/bare/');
const PORT = process.env.PORT || 3000;

// Serve static files from dist (after build) or public
app.use(express.static(join(__dirname, 'dist')));
app.use(express.static(join(__dirname, 'public')));

// Fallback to index.html for SPA
app.get('*', (req, res, next) => {
  const distIndex = join(__dirname, 'dist', 'index.html');
  const pubIndex = join(__dirname, 'public', 'index.html');
  const fs = require('fs');
  if (fs.existsSync(distIndex)) {
    res.sendFile(distIndex);
  } else if (fs.existsSync(pubIndex)) {
    res.sendFile(pubIndex);
  } else {
    next();
  }
});

const server = createServer((req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

server.on('upgrade', (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else {
    socket.destroy();
  }
});

server.listen(PORT, () => {
  console.log(`WebOS running at http://localhost:${PORT}`);
});
