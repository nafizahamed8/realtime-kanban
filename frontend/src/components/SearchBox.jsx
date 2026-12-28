import { Component } from 'react';
import { DebounceTimer } from '../classes/DebounceTimer';

export class SearchBox extends Component {
  constructor(props) {
    super(props);
    this.state = { text: '' };
    this.timer = new DebounceTimer(250);
  }
  componentWillUnmount() {
    this.timer.cancel();
  }
  handleChange(event) {
    const value = event.target.value;
    this.setState({ text: value });
    this.timer.schedule(() => this.props.onSearch(value));
  }
  render() {
    return (
      <input
        className="text-input"
        type="text"
        placeholder="Search cards..."
        value={this.state.text}
        onChange={(e) => this.handleChange(e)}
      />
    );
  }
}
