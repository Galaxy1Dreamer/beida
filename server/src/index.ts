import express from 'express';
import cors from 'cors';
import http from 'http';
import authRoutes from './routes/auth';
import commentRoutes from './routes/comments';
import userRoutes from './routes/users';
import { errorHandler } from './middleware/errorHandler';
import { setupWebSocket } from './websocket/wsServer';

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);

// 错误处理
app.use(errorHandler);

// HTTP Server + WebSocket
const server = http.createServer(app);
setupWebSocket(server);

server.listen(PORT, () => {
  console.log(`[Server] Running on http://localhost:${PORT}`);
  console.log(`[WS] WebSocket on ws://localhost:${PORT}/ws`);
});
