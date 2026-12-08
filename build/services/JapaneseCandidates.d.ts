/** Project-authored Unicode kana rules; no external word corpus. */
export declare const toKatakana: (kana: string) => string;
export declare const createKanaCandidates: () => {
    [input: string]: string;
};
/** Syllable candidates, not an automatic sentence-level Romaji composer. */
export declare const createRomajiCandidates: () => {
    [input: string]: string;
};
