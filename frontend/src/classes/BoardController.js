export class BoardController {
  constructor(actions, store, mover, onUpdate) {
    this.actions = actions;
    this.store = store;
    this.mover = mover;
    this.onUpdate = onUpdate;
  }
  join(boardId) {
    this.mover.reset();
    this.actions.joinBoard(boardId, (res) => {
      if (!res || !res.ok) return;
      this.store.loadBoard(res.board);
      this.onUpdate({ boardId, status: 'Connected', viewers: res.viewers, notice: '' });
    });
  }
  create(title, columnId, priority, actor) {
    this.actions.createCard(title, columnId, priority, actor, (res) => {
      if (!res || !res.ok) return this.onUpdate({ notice: res?.error || 'Create failed' });
      this.store.applyCreated(res.card, res.activity);
      this.onUpdate({ notice: '' });
    });
  }
  remove(cardId, actor) {
    this.actions.deleteCard(cardId, actor, (res) => {
      if (!res || !res.ok) return this.onUpdate({ notice: res?.error || 'Delete failed' });
      this.store.applyDeleted(res.cardId || cardId, res.activity);
      this.onUpdate({ notice: '' });
    });
  }
}
