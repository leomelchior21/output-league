import { beforeEach, describe, expect, it } from 'vitest';
import { getLastLanguage, getProgress, rememberLanguage, saveProgress } from '../src/data/storage';

class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string) { return this.data.has(key) ? this.data.get(key)! : null; }
  setItem(key: string, value: string) { this.data.set(key, String(value)); }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
  key(index: number) { return Array.from(this.data.keys())[index] ?? null; }
  get length() { return this.data.size; }
}

describe('open-play local progress', () => {
  beforeEach(() => { Object.defineProperty(globalThis, 'localStorage', { value: new MemoryStorage(), configurable: true }); });

  it('keeps the best score and stars per language and level', () => {
    saveProgress(300, 2, 2, 'swift');
    saveProgress(120, 1, 2, 'swift');
    expect(getProgress(2, 'swift')).toEqual({ bestScore: 300, stars: 2, complete: true });
    expect(getProgress(2, 'python')).toEqual({ bestScore: 0, stars: 0, complete: false });
  });

  it('remembers the last language picked', () => {
    expect(getLastLanguage()).toBe('python');
    rememberLanguage('csharp');
    expect(getLastLanguage()).toBe('csharp');
  });
});
