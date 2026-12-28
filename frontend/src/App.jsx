import { Component } from 'react';
import { KanbanAppEngine } from './classes/KanbanAppEngine';
import { HeaderBar } from './components/HeaderBar';
import { RoomControls } from './components/RoomControls';
import { SearchBox } from './components/SearchBox';
import { CardForm } from './components/CardForm';
import { BoardWorkspace } from './components/BoardWorkspace';
export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { boardId: 'demo', actor: 'Guest', query: '', status: 'Connecting...', viewers: 0, notice: '' };
    this.engine = new KanbanAppEngine((patch) => this.setState(patch));
  }
  componentDidMount() { this.engine.start(() => this.state.boardId); }
  componentWillUnmount() { this.engine.stop(); }
  render() {
    const { boardId, actor, query, status, viewers, notice } = this.state;
    const { store, controller, moveRunner } = this.engine;
    return (
      <main className="app-shell">
        <HeaderBar status={status} viewers={viewers} boardId={boardId} notice={notice} />
        <div className="toolbar">
          <RoomControls boardId={boardId} actor={actor} onActorChange={(a) => this.setState({ actor: a })} onSwitchBoard={(id) => controller.join(id)} />
          <SearchBox onSearch={(q) => this.setState({ query: q })} />
        </div>
        <CardForm onCreate={(t, col, pri) => controller.create(t, col, pri, actor)} />
        <BoardWorkspace store={store} query={query} onDropCard={(id, col) => moveRunner.run(id, col, actor)} onDeleteCard={(id) => controller.remove(id, actor)} />
      </main>
    );
  }
}
