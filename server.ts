import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');

app.set('trust proxy', true);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '7d',
      index: false,
    }),
  );

  app.use((_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.use((_req, res) => {
    res
      .status(503)
      .send('Application build not found. Run "npm run build" before starting the server.');
  });
}

app.listen(PORT, HOST, () => {
  console.log(`Home Care Services listening on http://${HOST}:${PORT}`);
});
