import { CompositionEngine, CompositionTarget } from "../interfaces";
export type HangulMode = "jamo" | "roman";
export interface HangulCompositionOptions {
    target?: CompositionTarget | null;
    mode?: HangulMode;
}
export declare class HangulComposition implements CompositionEngine {
    private target;
    private mode;
    private initial;
    private vowel;
    private final;
    private hasInput;
    private onChange;
    private romanBuffer;
    private romanStage;
    constructor(options?: HangulCompositionOptions);
    private compose;
    private getPreedit;
    private commitCurrent;
    private reset;
    private flushRomanBuffer;
    private notify;
    private matchRoman;
    private isRomanPrefix;
    private processRomanChar;
    private applyRomanJamo;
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
    setMode(mode: string): void;
    commit(index?: number): boolean;
    clear(): void;
    destroy(): void;
    setOnChange(callback: (state: any) => void): void;
}
