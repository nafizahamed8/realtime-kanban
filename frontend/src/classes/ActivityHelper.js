export class ActivityHelper {
  constructor(maxItems = 20) {
    this.maxItems = maxItems;
  }
  prepend(list, entry) {
    if (!entry) return list;
    const exists = list.some((item) => item.id === entry.id);
    if (exists) return list;
    return [entry].concat(list).slice(0, this.maxItems);
  }
}
