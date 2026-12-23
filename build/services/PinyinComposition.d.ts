import { CompositionEngine, CompositionTarget } from "../interfaces";
import type { PinyinDictionary } from "./PinyinDictionary";
/**
 * Chinese Pinyin composition engine.
 *
 * Type pinyin syllables (roman letters) → preedit shows the pinyin →
 * candidates show hanzi from the dictionary → select/commit.
 *
 * Usage:
 *   const dict = await loadPinyinDictionary();
 *   const engine = new PinyinComposition({ target, dictionary: dict });
 *   keyboard.ime = { mode: "composition", engine };
 */
export interface PinyinCompositionOptions {
    target?: CompositionTarget | null;
    dictionary?: PinyinDictionary | null;
}
export declare class PinyinComposition implements CompositionEngine {
    private target;
    private dictionary;
    private raw;
    private active;
    private hasInput;
    private onChange;
    constructor(options?: PinyinCompositionOptions);
    setDictionary(dict: PinyinDictionary | null): void;
    private getCandidates;
    private notify;
    handleKey(button: string): {
        handled: boolean;
        action?: string;
        text?: string;
        remaining?: string;
    } | null;
    getState(): {
        hasInput: boolean;
        visiblePreedit?: string;
        choices?: {
            text: string;
            reading: string;
            hint: string;
        }[];
        active?: number;
        [key: string]: any;
    };
    getMode(): string;
    setMode(_mode: string): void;
    commit(index?: number): boolean;
    clear(): void;
    destroy(): void;
    setOnChange(callback: (state: any) => void): void;
}
