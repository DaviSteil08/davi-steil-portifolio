/* Busca sem acento e sem ordem de palavras, sem acesso à página. */

/** @param {string} text */
export const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const words = /** @param {string} text */ text => normalize(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/* Quanto mais perto do início de uma palavra do título, melhor. */
const WEIGHTS = { label: 10, keywords: 6, detail: 3 };

/**
 * @template {{ label: string, detail: string, keywords?: string }} T
 * @param {T[]} entries
 * @returns {(query: string) => T[]}
 */
export function createSearch(entries) {
  const indexed = entries.map(entry => ({
    entry,
    fields: /** @type {const} */ (['label', 'keywords', 'detail']).map(name => ({ weight: WEIGHTS[name], words: words(entry[name] ?? '') }))
  }));

  /* Cada palavra buscada precisa aparecer em algum campo. */
  const score = /** @type {(fields: { weight: number, words: string[] }[], terms: string[]) => number} */ (fields, terms) => {
    let total = 0;
    for (const term of terms) {
      const best = Math.max(...fields.map(({ weight, words: list }) => {
        if (list.includes(term)) return weight * 3;
        if (list.some(word => word.startsWith(term))) return weight * 2;
        return term.length > 2 && list.some(word => word.includes(term)) ? weight : 0;
      }));
      if (!best) return 0;
      total += best;
    }
    return total;
  };

  return query => {
    const terms = words(query);
    if (!terms.length) return entries;
    return indexed
      .map(({ entry, fields }) => ({ entry, points: score(fields, terms) }))
      .filter(({ points }) => points > 0)
      .sort((a, b) => b.points - a.points)
      .map(({ entry }) => entry);
  };
}
