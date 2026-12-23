/**
 * Pinyin dictionary type: maps pinyin syllables to ranked hanzi candidates.
 */
export type PinyinDictionary = Map<string, string[]>;
export declare const loadPinyinDictionary: () => Promise<PinyinDictionary>;
