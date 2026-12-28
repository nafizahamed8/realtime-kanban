export class MoveRunner {
  constructor(actions, mover, onUpdate) {
    this.actions = actions;
    this.mover = mover;
    this.onUpdate = onUpdate;
  }
  run(cardId, toColumnId, actor) {
    const req = this.mover.beginMove(cardId, toColumnId);
    if (!req) return;
    this.onUpdate({ notice: '' });
    this.actions.moveCard(req, actor, (res) => this.handleReply(cardId, res));
  }
  handleReply(cardId, res) {
    if (res && res.ok) {
      this.mover.confirmMove(res.card, res.activity);
      this.onUpdate({ notice: '' });
      return;
    }
    this.mover.rollbackMove(cardId, res?.currentCard);
    this.onUpdate({ notice: res?.error || 'Version conflict: card restored.' });
  }
}
