import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

const DEFAULT_COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

const MAX_ACTIVITY_ITEMS = 20;

@Injectable()
export class BoardsService {
  constructor() {
    this.boards = new Map();
    this.seedDemoBoard();
  }

  seedDemoBoard() {
    const now = new Date().toISOString();
    const demoBoard = {
      id: 'demo',
      title: 'Sprint 1 — Collaborative Kanban',
      columns: DEFAULT_COLUMNS.map((col) => ({ ...col })),
      cards: [
        {
          id: 'card-1',
          columnId: 'todo',
          title: 'Set up Socket.io board rooms',
          priority: 'HIGH',
          assignee: 'Nafiz',
          version: 1,
          updatedAt: now,
        },
        {
          id: 'card-2',
          columnId: 'todo',
          title: 'Add debounced search filter',
          priority: 'MEDIUM',
          assignee: 'Amina',
          version: 1,
          updatedAt: now,
        },
        {
          id: 'card-3',
          columnId: 'in-progress',
          title: 'Implement optimistic UI rollback',
          priority: 'HIGH',
          assignee: 'Nafiz',
          version: 1,
          updatedAt: now,
        },
        {
          id: 'card-4',
          columnId: 'in-progress',
          title: 'Verify version conflict guard',
          priority: 'HIGH',
          assignee: 'Rafi',
          version: 1,
          updatedAt: now,
        },
        {
          id: 'card-5',
          columnId: 'done',
          title: 'Bootstrap pure-JS NestJS backend',
          priority: 'LOW',
          assignee: 'Nafiz',
          version: 1,
          updatedAt: now,
        },
        {
          id: 'card-6',
          columnId: 'done',
          title: 'Configure CORS and 0.0.0.0 port binding',
          priority: 'MEDIUM',
          assignee: 'Rafi',
          version: 1,
          updatedAt: now,
        },
      ],
      activity: [
        {
          id: 'act-seed-1',
          message: 'Board initialized with 6 demo tasks',
          timestamp: now,
        },
      ],
    };

    this.boards.set('demo', demoBoard);
  }

  getBoard(boardId = 'demo') {
    const safeId = String(boardId || 'demo').trim() || 'demo';

    if (!this.boards.has(safeId)) {
      const now = new Date().toISOString();
      this.boards.set(safeId, {
        id: safeId,
        title: `Board — ${safeId}`,
        columns: DEFAULT_COLUMNS.map((col) => ({ ...col })),
        cards: [],
        activity: [
          {
            id: `act-${randomUUID().slice(0, 8)}`,
            message: `Created board "${safeId}"`,
            timestamp: now,
          },
        ],
      });
    }

    return this.boards.get(safeId);
  }

  appendActivity(board, message) {
    const entry = {
      id: `act-${randomUUID().slice(0, 8)}`,
      message,
      timestamp: new Date().toISOString(),
    };
    board.activity = [entry, ...board.activity].slice(0, MAX_ACTIVITY_ITEMS);
    return entry;
  }

  createCard(boardId, payload = {}) {
    const board = this.getBoard(boardId);
    const title = String(payload.title || '').trim();
    const columnId = payload.columnId || 'todo';
    const actor = String(payload.actor || 'Anonymous').trim() || 'Anonymous';

    if (!title) {
      return { ok: false, code: 'INVALID_TITLE', error: 'Card title is required.' };
    }

    const validColumn = board.columns.find((c) => c.id === columnId);
    if (!validColumn) {
      return { ok: false, code: 'INVALID_COLUMN', error: `Column "${columnId}" does not exist.` };
    }

    const card = {
      id: `card-${randomUUID().slice(0, 8)}`,
      columnId,
      title,
      priority: ['LOW', 'MEDIUM', 'HIGH'].includes(payload.priority)
        ? payload.priority
        : 'MEDIUM',
      assignee: String(payload.assignee || actor).trim() || actor,
      version: 1,
      updatedAt: new Date().toISOString(),
    };

    board.cards.push(card);
    const activity = this.appendActivity(
      board,
      `${actor} added "${card.title}" to ${validColumn.title}`,
    );

    return { ok: true, card, activity };
  }

  moveCard(boardId, payload = {}) {
    const board = this.getBoard(boardId);
    const { cardId, toColumnId, expectedVersion } = payload;
    const actor = String(payload.actor || 'Anonymous').trim() || 'Anonymous';

    const card = board.cards.find((c) => c.id === cardId);
    if (!card) {
      return { ok: false, code: 'CARD_NOT_FOUND', error: 'Card not found on this board.' };
    }

    const targetColumn = board.columns.find((c) => c.id === toColumnId);
    if (!targetColumn) {
      return { ok: false, code: 'INVALID_COLUMN', error: `Column "${toColumnId}" does not exist.` };
    }

    // Optimistic Concurrency Control: reject stale moves instead of silently overwriting
    if (typeof expectedVersion === 'number' && card.version !== expectedVersion) {
      return {
        ok: false,
        code: 'VERSION_CONFLICT',
        error: `Conflict: "${card.title}" was already updated (expected v${expectedVersion}, server is at v${card.version}).`,
        currentCard: { ...card },
      };
    }

    const fromColumn = board.columns.find((c) => c.id === card.columnId);
    card.columnId = toColumnId;
    card.version += 1;
    card.updatedAt = new Date().toISOString();

    const activity = this.appendActivity(
      board,
      `${actor} moved "${card.title}" from ${fromColumn ? fromColumn.title : '?'} to ${targetColumn.title}`,
    );

    return { ok: true, card: { ...card }, activity };
  }

  deleteCard(boardId, payload = {}) {
    const board = this.getBoard(boardId);
    const { cardId } = payload;
    const actor = String(payload.actor || 'Anonymous').trim() || 'Anonymous';

    const index = board.cards.findIndex((c) => c.id === cardId);
    if (index === -1) {
      return { ok: false, code: 'CARD_NOT_FOUND', error: 'Card not found on this board.' };
    }

    const [removed] = board.cards.splice(index, 1);
    const activity = this.appendActivity(board, `${actor} deleted "${removed.title}"`);

    return { ok: true, cardId: removed.id, activity };
  }
}
