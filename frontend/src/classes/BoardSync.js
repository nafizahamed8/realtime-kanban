export class BoardSync {
  constructor(client, store, onUpdate) {
    this.client = client;
    this.store = store;
    this.onUpdate = onUpdate;
  }
  start(onConnected) {
    this.client.connect({
      onConnect: onConnected,
      onDisconnect: () => this.onUpdate({ status: 'Disconnected' }),
      onError: () => this.onUpdate({ status: 'Waking up server...' }),
      onPresence: (data) => this.onUpdate({ viewers: data.viewers }),
      onCardCreated: (data) => {
        this.store.applyCreated(data.card, data.activity);
        this.onUpdate({ notice: '' });
      },
      onCardMoved: (data) => {
        this.store.applyMoved(data.card, data.activity);
        this.onUpdate({ notice: '' });
      },
      onCardDeleted: (data) => {
        this.store.applyDeleted(data.cardId || data.id, data.activity);
        this.onUpdate({ notice: '' });
      },
    });
  }
  stop() {
    this.client.disconnect();
  }
}
