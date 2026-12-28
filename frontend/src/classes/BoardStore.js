import { CardListHelper } from './CardListHelper';
import { ActivityHelper } from './ActivityHelper';

export class BoardStore {
  constructor() {
    this.cardHelper = new CardListHelper();
    this.activityHelper = new ActivityHelper(20);
    this.columns = [];
    this.cards = [];
    this.activity = [];
  }
  loadBoard(board) {
    this.columns = board.columns || [];
    this.cards = board.cards || [];
    this.activity = board.activity || [];
  }
  applyCreated(card, entry) {
    this.cards = this.cardHelper.add(this.cards, card);
    this.activity = this.activityHelper.prepend(this.activity, entry);
  }
  applyMoved(card, entry) {
    this.cards = this.cardHelper.replace(this.cards, card);
    this.activity = this.activityHelper.prepend(this.activity, entry);
  }
  applyDeleted(cardId, entry) {
    this.cards = this.cardHelper.remove(this.cards, cardId);
    this.activity = this.activityHelper.prepend(this.activity, entry);
  }
}
