export class CardListHelper {
  add(cards, newCard) {
    const exists = cards.some((c) => c.id === newCard.id);
    if (exists) return this.replace(cards, newCard);
    return cards.concat(newCard);
  }

  replace(cards, updatedCard) {
    return cards.map((c) => {
      if (c.id === updatedCard.id) return updatedCard;
      return c;
    });
  }

  remove(cards, cardId) {
    return cards.filter((c) => c.id !== cardId);
  }

  filterByColumn(cards, columnId, query) {
    const text = (query || '').trim().toLowerCase();
    return cards.filter((c) => {
      if (c.columnId !== columnId) return false;
      if (!text) return true;
      return c.title.toLowerCase().includes(text);
    });
  }
}
