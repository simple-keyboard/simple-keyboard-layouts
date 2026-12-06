/** Japanese 12-key Kana groups: center, left, up, right, down. */
export declare const japaneseFlickGroups: {
    [key: string]: string[];
};
export declare const getFlickIndex: (dx: number, dy: number, threshold?: number) => number;
export declare const resolveJapaneseFlick: (key: string, dx: number, dy: number, katakana?: boolean) => string | null;
