import http from 'node:http';
import express from 'express';
import cors from 'cors';
import { WebSocketServer, WebSocket } from 'ws';
import { createSession, handleInput } from './pty-stub.js';
import type { PtySession } from './pty-stub.js';

const PORT = Number(process.env.PORT) || 4400;
const sessions = new Map<WebSocket, PtySession>();

const PROMPT = '\r\n$ ';

const app = express();
app.use(cors());
app.get('/health', (_req, res) => res.json({ ok: true }));

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  const session = createSession();
  sessions.set(ws, session);
  ws.send(`web-terminal stub — type 'help'\x1b[1B${PROMPT}`);

  ws.on('message', (raw) => {
    const data = raw.toString();
    const session = sessions.get(ws);
    if (!session) return;

    const { stdout, cwd } = handleInput(session, data);
    session.cwd = cwd;

    if (stdout.includes('\x1b[2J')) {
      ws.send(stdout + PROMPT);
    } else {
      ws.send(stdout + PROMPT);
    }
  });

  ws.on('close', () => sessions.delete(ws));
});

if (process.env.NODE_ENV !== 'test') {
  server.listen(PORT, () => console.log(`web-terminal server on :${PORT}`));
}

export { server, sessions };
