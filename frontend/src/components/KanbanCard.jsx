import { Component } from 'react';

export class KanbanCard extends Component {
  handleDragStart(event) {
    event.dataTransfer.setData('text/plain', this.props.card.id);
  }
  render() {
    const { card, onDelete } = this.props;
    return (
      <article
        className="kanban-card"
        draggable
        onDragStart={(e) => this.handleDragStart(e)}
      >
        <p className="card-title">{card.title}</p>
        <div className="card-meta">
          <span className={`tag tag-${card.priority}`}>{card.priority}</span>
          <span className="version-tag">v{card.version}</span>
          <button className="btn-delete" onClick={() => onDelete(card.id)}>
            Delete
          </button>
        </div>
      </article>
    );
  }
}
