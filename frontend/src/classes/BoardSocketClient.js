import { io } from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export class BoardSocketClient {
  constructor() {
    this.socket = null;
  }

  connect(onConnect, onPresence, onDisconnect) {
    this.socket = io(BACKEND_URL, { transports: ['websocket', 'polling'] });
    this.socket.on('connect', onConnect);
    this.socket.on('board:presence', onPresence);
    this.socket.on('disconnect', onDisconnect);
  }

  joinBoard(boardId, callback) {
    if (!this.socket) return;
    this.socket.emit('board:join', { boardId }, callback);
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}
