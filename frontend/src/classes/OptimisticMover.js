import { MoveTracker } from './MoveTracker';

export class OptimisticMover {
  constructor(boardStore) {
    this.store = boardStore;
    this.tracker = new MoveTracker();
  }
  beginMove(cardId, toColumnId) {
    const card = this.store.cards.find((c) => c.id === cardId);
    if (!card || card.columnId === toColumnId) return null;
    this.tracker.saveBackup(card);
    const moved = Object.assign({}, card, { columnId: toColumnId });
    this.store.applyMoved(moved, null);
    return { cardId: card.id, toColumnId, expectedVersion: card.version };
  }
  confirmMove(serverCard, entry) {
    this.tracker.clearBackup(serverCard.id);
    this.store.applyMoved(serverCard, entry);
  }
  rollbackMove(cardId, serverCard) {
    const backup = this.tracker.takeBackup(cardId);
    const truth = serverCard || backup;
    if (truth) this.store.applyMoved(truth, null);
  }
  reset() {
    this.tracker.clearAll();
  }
}
