import { Component } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { ActivityPanel } from './ActivityPanel';

export class BoardWorkspace extends Component {
  render() {
    const { store, query, onDropCard, onDeleteCard } = this.props;
    return (
      <div className="workspace">
        <div className="columns-grid">
          {store.columns.map((col) => {
            const list = store.cardHelper.filterByColumn(store.cards, col.id, query);
            return (
              <KanbanColumn
                key={col.id}
                column={col}
                cards={list}
                onDropCard={onDropCard}
                onDeleteCard={onDeleteCard}
              />
            );
          })}
        </div>
        <ActivityPanel items={store.activity} />
      </div>
    );
  }
}
