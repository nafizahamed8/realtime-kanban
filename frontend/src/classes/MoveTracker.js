export class MoveTracker {
  constructor() {
    this.backups = new Map();
  }

  saveBackup(card) {
    this.backups.set(card.id, Object.assign({}, card));
  }

  takeBackup(cardId) {
    const oldCard = this.backups.get(cardId) || null;
    this.backups.delete(cardId);
    return oldCard;
  }

  clearBackup(cardId) {
    this.backups.delete(cardId);
  }

  clearAll() {
    this.backups.clear();
  }
}
