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
    clear(): void;
    destroy(): void;
}
