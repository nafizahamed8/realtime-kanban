import { Dependencies } from '@nestjs/common';
import { SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { BoardsService } from './boards.service';
import { CorsConfig } from '../config/cors.config';

@WebSocketGateway({
  cors: {
    origin: CorsConfig.getAllowedOrigins(),
  },
})

@Dependencies(BoardsService)
export class BoardsGateway {
  constructor(boardsService) {
    this.boardsService = boardsService;
    this.server = null;
    this.socketBoards = new Map();
  }

  afterInit(server) {
    this.server = server;
    console.log('BoardsGateway WebSocket server ready');
  }

  getRoomName(boardId) {
    return `board:${boardId}`;
  }

  getViewerCount(roomName) {
    const room = this.server?.sockets?.adapter?.rooms?.get(roomName);
    return room ? room.size : 0;
  }

  emitPresence(boardId) {
    const roomName = this.getRoomName(boardId);
    const viewers = this.getViewerCount(roomName);
    this.server.to(roomName).emit('board:presence', { boardId, viewers });
    return viewers;
  }

  handleDisconnect(client) {
    const boardId = this.socketBoards.get(client.id);
    if (!boardId) {
      return;
    }

    this.socketBoards.delete(client.id);
    this.emitPresence(boardId);
  }

  @SubscribeMessage('board:join')
  async handleJoinBoard(client, payload = {}) {
    const safeBoardId = String(payload.boardId || 'demo').trim() || 'demo';
    const previousBoardId = this.socketBoards.get(client.id);

    if (previousBoardId && previousBoardId !== safeBoardId) {
      await client.leave(this.getRoomName(previousBoardId));
      this.emitPresence(previousBoardId);
    }

    const roomName = this.getRoomName(safeBoardId);
    await client.join(roomName);
    this.socketBoards.set(client.id, safeBoardId);

    const board = this.boardsService.getBoard(safeBoardId);
    const viewers = this.emitPresence(safeBoardId);

    return { ok: true, board, viewers };
  }

  @SubscribeMessage('card:create')
  handleCreateCard(client, payload = {}) {
    const boardId =
      String(payload.boardId || this.socketBoards.get(client.id) || 'demo').trim() ||
      'demo';

    const result = this.boardsService.createCard(boardId, payload);
    if (!result.ok) {
      return result;
    }

    client.to(this.getRoomName(boardId)).emit('card:created', {
      card: result.card,
      activity: result.activity,
    });

    return result;
  }

  @SubscribeMessage('card:move')
  handleMoveCard(client, payload = {}) {
    const boardId =
      String(payload.boardId || this.socketBoards.get(client.id) || 'demo').trim() ||
      'demo';

    const result = this.boardsService.moveCard(boardId, payload);
    if (!result.ok) {
      return result;
    }

    client.to(this.getRoomName(boardId)).emit('card:moved', {
      card: result.card,
      activity: result.activity,
    });

    return result;
  }

  @SubscribeMessage('card:delete')
  handleDeleteCard(client, payload = {}) {
    const boardId =
      String(payload.boardId || this.socketBoards.get(client.id) || 'demo').trim() ||
      'demo';

    const result = this.boardsService.deleteCard(boardId, payload);
    if (!result.ok) {
      return result;
    }

    client.to(this.getRoomName(boardId)).emit('card:deleted', {
      cardId: result.cardId,
      activity: result.activity,
    });

    return result;
  }
}
