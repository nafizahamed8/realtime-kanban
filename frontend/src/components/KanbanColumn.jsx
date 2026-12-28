import { Component } from 'react';
import { KanbanCard } from './KanbanCard';

export class KanbanColumn extends Component {
  constructor(props) {
    super(props);
    this.state = { isOver: false };
  }
  handleDragOver(event) {
    event.preventDefault();
    if (!this.state.isOver) this.setState({ isOver: true });
  }
  handleDrop(event) {
    event.preventDefault();
    this.setState({ isOver: false });
    const cardId = event.dataTransfer.getData('text/plain');
    if (cardId) this.props.onDropCard(cardId, this.props.column.id);
  }
  render() {
    const { column, cards, onDeleteCard } = this.props;
    const css = this.state.isOver ? 'kanban-column is-over' : 'kanban-column';
    return (
      <section className={css} onDragOver={(e) => this.handleDragOver(e)}
        onDragLeave={() => this.setState({ isOver: false })} onDrop={(e) => this.handleDrop(e)}>
        <h2>{column.title || column.name} ({cards.length})</h2>
        {cards.map((c) => <KanbanCard key={c.id} card={c} onDelete={onDeleteCard} />)}
      </section>
    );
  }
}
