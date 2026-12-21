import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'Shiva Kosti Portfolio' }));
app.use(express.static(dist));
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Portfolio server listening on ${port}`));