export class DebounceTimer {
  constructor(delayMs = 250) {
    this.delayMs = delayMs;
    this.timerId = null;
  }

  schedule(callback) {
    this.cancel();
    this.timerId = setTimeout(() => {
      this.timerId = null;
      callback();
    }, this.delayMs);
  }

  cancel() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}
