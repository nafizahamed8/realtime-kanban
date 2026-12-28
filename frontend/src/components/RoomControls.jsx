import { Component } from 'react';

export class RoomControls extends Component {
  constructor(props) {
    super(props);
    this.state = { roomInput: props.boardId };
  }
  handleSubmit(event) {
    event.preventDefault();
    const cleaned = this.state.roomInput.trim();
    if (cleaned) this.props.onSwitchBoard(cleaned);
  }
  render() {
    const { actor, onActorChange } = this.props;
    return (
      <form className="controls-row" onSubmit={(e) => this.handleSubmit(e)}>
        <input
          className="text-input"
          placeholder="Your name"
          value={actor}
          onChange={(e) => onActorChange(e.target.value)}
        />
        <input
          className="text-input"
          placeholder="Room (e.g. sprint-2)"
          value={this.state.roomInput}
          onChange={(e) => this.setState({ roomInput: e.target.value })}
        />
        <button className="btn" type="submit">Join Room</button>
      </form>
    );
  }
}
