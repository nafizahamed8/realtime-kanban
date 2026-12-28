import { Component } from 'react';

export class ActivityPanel extends Component {
  render() {
    const { items } = this.props;
    return (
      <aside className="activity-panel">
        <h2>Live Activity</h2>
        {items.length === 0 && <p className="muted">No activity yet.</p>}
        <ul className="activity-list">
          {items.map((item) => (
            <li key={item.id}>{item.message || item.text}</li>
          ))}
        </ul>
      </aside>
    );
  }
}
