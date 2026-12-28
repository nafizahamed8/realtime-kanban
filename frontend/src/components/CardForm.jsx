import { Component } from 'react';

export class CardForm extends Component {
  constructor(props) {
    super(props);
    this.state = { title: '', columnId: 'todo', priority: 'medium' };
  }
  handleSubmit(event) {
    event.preventDefault();
    const title = this.state.title.trim();
    if (!title) return;
    this.props.onCreate(title, this.state.columnId, this.state.priority);
    this.setState({ title: '' });
  }
  render() {
    const { title, columnId, priority } = this.state;
    return (
      <form className="card-form" onSubmit={(e) => this.handleSubmit(e)}>
        <input className="text-input" placeholder="New card title..." value={title} onChange={(e) => this.setState({ title: e.target.value })} />
        <select value={columnId} onChange={(e) => this.setState({ columnId: e.target.value })}>
          <option value="todo">To Do</option><option value="in-progress">In Progress</option><option value="done">Done</option>
        </select>
        <select value={priority} onChange={(e) => this.setState({ priority: e.target.value })}>
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <button className="btn" type="submit">Add Card</button>
      </form>
    );
  }
}
