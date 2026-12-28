import { BoardSocketClient } from './BoardSocketClient';
import { BoardActions } from './BoardActions';
import { BoardStore } from './BoardStore';
import { OptimisticMover } from './OptimisticMover';
import { BoardSync } from './BoardSync';
import { BoardController } from './BoardController';
import { MoveRunner } from './MoveRunner';

export class KanbanAppEngine {
  constructor(onUpdate) {
    this.store = new BoardStore();
    this.client = new BoardSocketClient();
    this.actions = new BoardActions(this.client);
    this.mover = new OptimisticMover(this.store);
    this.sync = new BoardSync(this.client, this.store, onUpdate);
    this.controller = new BoardController(this.actions, this.store, this.mover, onUpdate);
    this.moveRunner = new MoveRunner(this.actions, this.mover, onUpdate);
  }
  start(getBoardId) {
    this.sync.start(() => this.controller.join(getBoardId()));
  }
  stop() {
    this.sync.stop();
  }
}
