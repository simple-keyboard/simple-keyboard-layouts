import { indexJapaneseReadings, JapaneseDictionary } from "./Composition";

/**
 * Load the kanji dictionary from the bundled JSON data file.
 * Returns a JapaneseDictionary (Map) ready for use with Composition.setDictionary().
 *
 * Usage:
 *   import { loadKanjiDictionary } from "simple-keyboard-layouts";
 *   const dict = await loadKanjiDictionary();
 *   composition.setDictionary(dict);
 */
let cache: JapaneseDictionary | null = null;
let promise: Promise<JapaneseDictionary> | null = null;

export const loadKanjiDictionary = (): Promise<JapaneseDictionary> => {
  if (cache) return Promise.resolve(cache);
  if (!promise) {
    promise = fetch("data/kanji-dictionary-hiragana.json")
      .then((res) => res.json())
      .then((raw: { [reading: string]: { t: string; r: number; h: string; p?: string[] }[] }) => {
        const rows = Object.entries(raw).flatMap(([reading, entries]) =>
          entries.map((e) => [reading, e.t, e.r, e.h, e.p || []] as [string, string, number, string, string[]])
        );
        cache = indexJapaneseReadings(rows);
        return cache;
      });
  }
  return promise;
};
