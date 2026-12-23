/**
 * Pinyin dictionary type: maps pinyin syllables to ranked hanzi candidates.
 */
export type PinyinDictionary = Map<string, string[]>;

/**
 * Load the pinyin→hanzi dictionary for the Chinese composition engine.
 *
 * Returns a Promise that resolves to a PinyinDictionary (Map<string, string[]>)
 * mapping pinyin syllables to ranked hanzi candidates.
 *
 * Usage:
 *   import { loadPinyinDictionary } from "simple-keyboard-layouts";
 *   const dict = await loadPinyinDictionary();
 *   const engine = new PinyinComposition({ dictionary: dict });
 */

let pinyinDictCache: PinyinDictionary | null = null;
let pinyinDictPromise: Promise<PinyinDictionary> | null = null;

export const loadPinyinDictionary = (): Promise<PinyinDictionary> => {
  if (pinyinDictCache) return Promise.resolve(pinyinDictCache);
  if (!pinyinDictPromise) {
    pinyinDictPromise = fetch("data/pinyin-dictionary.json")
      .then((response) => response.json())
      .then((raw: Record<string, string[]>) => {
        const dict = new Map<string, string[]>();
        for (const [key, values] of Object.entries(raw)) {
          dict.set(key, values);
        }
        pinyinDictCache = dict;
        return dict;
      });
  }
  return pinyinDictPromise;
};
