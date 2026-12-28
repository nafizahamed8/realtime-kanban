export class BoardActions {
  constructor(socketClient) {
    this.client = socketClient;
  }
  joinBoard(boardId, callback) {
    this.client.emit('board:join', { boardId }, callback);
  }
  createCard(title, columnId, priority, actor, callback) {
    const payload = { title, columnId, priority, actor };
    this.client.emit('card:create', payload, callback);
  }
  moveCard(movePayload, actor, callback) {
    const payload = Object.assign({}, movePayload, { actor });
    this.client.emit('card:move', payload, callback);
  }
  deleteCard(cardId, actor, callback) {
    this.client.emit('card:delete', { cardId, actor }, callback);
  }
}
