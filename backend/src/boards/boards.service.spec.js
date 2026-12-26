import { BoardsService } from './boards.service';

describe('BoardsService', () => {
  let service;

  beforeEach(() => {
    service = new BoardsService();
  });

  it('loads the seeded demo board and creates isolated custom boards', () => {
    const demo = service.getBoard('demo');
    const sprint2 = service.getBoard('sprint-2');

    expect(demo.id).toBe('demo');
    expect(demo.cards.length).toBe(6);

    expect(sprint2.id).toBe('sprint-2');
    expect(sprint2.cards.length).toBe(0);
    expect(sprint2.columns.length).toBe(3);
  });

  it('creates a valid card and rejects an empty title or invalid column', () => {
    const created = service.createCard('demo', {
      title: 'Write unit tests',
      columnId: 'todo',
      priority: 'HIGH',
      actor: 'Nafiz',
    });

    expect(created.ok).toBe(true);
    expect(created.card.version).toBe(1);
    expect(created.card.title).toBe('Write unit tests');

    const badTitle = service.createCard('demo', { title: '   ', columnId: 'todo' });
    expect(badTitle.ok).toBe(false);
    expect(badTitle.code).toBe('INVALID_TITLE');

    const badColumn = service.createCard('demo', { title: 'Test', columnId: 'archive' });
    expect(badColumn.ok).toBe(false);
    expect(badColumn.code).toBe('INVALID_COLUMN');
  });

  it('moves a card, increments version, and rejects stale version conflicts', () => {
    // User A moves card-1 from To Do -> In Progress using version 1
    const firstMove = service.moveCard('demo', {
      cardId: 'card-1',
      toColumnId: 'in-progress',
      expectedVersion: 1,
      actor: 'Nafiz',
    });

    expect(firstMove.ok).toBe(true);
    expect(firstMove.card.columnId).toBe('in-progress');
    expect(firstMove.card.version).toBe(2);

    // User B still had old version 1 on their screen and tries to move the same card to Done
    const staleMove = service.moveCard('demo', {
      cardId: 'card-1',
      toColumnId: 'done',
      expectedVersion: 1,
      actor: 'Rafi',
    });

    expect(staleMove.ok).toBe(false);
    expect(staleMove.code).toBe('VERSION_CONFLICT');
    expect(staleMove.currentCard.columnId).toBe('in-progress');
    expect(staleMove.currentCard.version).toBe(2);
  });

  it('deletes an existing card and reports missing cards cleanly', () => {
    const deleted = service.deleteCard('demo', { cardId: 'card-6', actor: 'Nafiz' });
    expect(deleted.ok).toBe(true);
    expect(deleted.cardId).toBe('card-6');
    expect(service.getBoard('demo').cards.length).toBe(5);

    const missing = service.deleteCard('demo', { cardId: 'card-999', actor: 'Nafiz' });
    expect(missing.ok).toBe(false);
    expect(missing.code).toBe('CARD_NOT_FOUND');
  });
});
