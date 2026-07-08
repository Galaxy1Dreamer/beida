import { Server as HTTPServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';

type WSEventType =
  | 'comment:new'
  | 'comment:update'
  | 'comment:delete'
  | 'comment:like'
  | 'notification:new'
  | 'user:online';

interface WSMessage {
  type: WSEventType;
  payload: unknown;
}

let wss: WebSocketServer;

export function setupWebSocket(server: HTTPServer): void {
  wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('[WS] Client connected');

    ws.on('close', () => {
      console.log('[WS] Client disconnected');
    });

    ws.on('error', (err) => {
      console.error('[WS] Error:', err.message);
    });
  });

  console.log('[WS] WebSocket server ready');
}

export function broadcast(message: WSMessage): void {
  if (!wss) return;

  const data = JSON.stringify(message);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}
