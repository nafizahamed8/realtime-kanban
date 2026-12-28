import { Component } from 'react';
import { BoardSocketClient } from './classes/BoardSocketClient';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { status: 'Connecting...', viewers: 0, cardCount: 0 };
    this.client = new BoardSocketClient();
  }
  componentDidMount() {
    this.client.connect(
      () => this.handleConnected(),
      (data) => this.setState({ viewers: data.viewers }),
      () => this.setState({ status: 'Disconnected' }),
    );
  }
  componentWillUnmount() {
    this.client.disconnect();
  }
  handleConnected() {
    this.setState({ status: 'Connected' });
    this.client.joinBoard('demo', (res) => {
      if (!res || !res.ok) return;
      this.setState({ viewers: res.viewers, cardCount: res.board.cards.length });
    });
  }
  render() {
    const { status, viewers, cardCount } = this.state;
    return <p>Status: {status} | Viewers: {viewers} | Cards: {cardCount}</p>;
  }
}
