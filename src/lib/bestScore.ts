/**
 * A game's saved best, kept in localStorage. Browsers that block storage (all cookies blocked,
 * some private modes) throw on access; the game then plays on with no saved best.
 */
export function readBest(key: string): number {
  try {
    return Number(window.localStorage.getItem(key) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function writeBest(key: string, value: number) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // The best simply won't persist.
  }
}
