import { io } from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export class BoardSocketClient {
  constructor() {
    this.socket = null;
  }
  connect(handlers) {
    this.socket = io(BACKEND_URL, { transports: ['websocket', 'polling'] });
    this.socket.on('connect', handlers.onConnect);
    this.socket.on('disconnect', handlers.onDisconnect);
    this.socket.on('connect_error', handlers.onError);
    this.socket.on('board:presence', handlers.onPresence);
    this.socket.on('card:created', handlers.onCardCreated);
    this.socket.on('card:moved', handlers.onCardMoved);
    this.socket.on('card:deleted', handlers.onCardDeleted);
  }
  emit(eventName, payload, callback) {
    if (!this.socket) return;
    this.socket.emit(eventName, payload, callback);
  }
  disconnect() {
    if (!this.socket) return;
    this.socket.disconnect();
    this.socket = null;
  }
}
