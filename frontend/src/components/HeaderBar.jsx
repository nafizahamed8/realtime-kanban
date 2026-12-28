import { Component } from 'react';

export class HeaderBar extends Component {
  render() {
    const { status, viewers, boardId, notice } = this.props;
    return (
      <header className="header-bar">
        <div className="header-row">
          <h1>Real-Time Kanban</h1>
          <span className="badge">Room: {boardId}</span>
          <span className="badge">Status: {status}</span>
          <span className="badge">Online: {viewers}</span>
        </div>
        {notice && <p className="notice-banner">{notice}</p>}
      </header>
    );
  }
}
