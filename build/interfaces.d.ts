export interface LayoutItem {
    layout: {
        [layoutName: string]: string[];
    };
    layoutCandidates?: {
        [input: string]: string;
    };
    display?: {
        [input: string]: string;
    };
    buttonAttributes?: {
        buttons: string;
        attribute: string;
        value: string;
    }[];
}
export interface LayoutItemObj {
    [layoutName: string]: LayoutItem;
}
export type ImeInputMode = "romaji" | "hiragana" | "katakana";
/**
 * Composition engine interface.
 * Implementations are provided by language-specific packages.
 */
export interface CompositionEngine {
    handleKey(button: string): {
        handled: boolean;
        action?: string;
        text?: string;
        remaining?: string;
    } | null;
    getState(): {
        hasInput: boolean;
    } & Record<string, any>;
    getMode(): string;
    setMode(mode: string): void;
    commit(index?: number): boolean;
    clear(): void;
    destroy(): void;
    setOnChange?(callback: (state: any) => void): void;
}
/** Host-provided access to the committed input the composition targets. */
export interface CompositionTarget {
    getText(): string;
    insert(text: string): void;
    replace?(text: string): void;
}
