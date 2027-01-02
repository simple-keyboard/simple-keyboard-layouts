import { CompositionEngine, CompositionTarget } from "../interfaces";

/**
 * Korean Hangul composition engine.
 *
 * Two input modes:
 * - "jamo": direct Jamo keys - the standard Korean keyboard.
 * - "roman": Revised Romanization (g=ㄱ, n=ㄴ, d=ㄷ, a=ㅏ, ...) - QWERTY.
 *
 * Composes Jamo into Unicode syllables algorithmically:
 *   Syllable = 0xAC00 + (initial * 21 + vowel) * 28 + final
 *
 * No dictionary needed.
 */

const INITIALS: Record<string, number> = {
  "ㄱ": 0, "ㄲ": 1, "ㄴ": 2, "ㄷ": 3, "ㄸ": 4, "ㄹ": 5,
  "ㅁ": 6, "ㅂ": 7, "ㅃ": 8, "ㅅ": 9, "ㅆ": 10, "ㅇ": 11,
  "ㅈ": 12, "ㅉ": 13, "ㅋ": 14, "ㅌ": 15, "ㅍ": 16, "ㅎ": 17,
};

const VOWELS: Record<string, number> = {
  "ㅏ": 0, "ㅐ": 1, "ㅑ": 2, "ㅒ": 3, "ㅓ": 4, "ㅔ": 5,
  "ㅕ": 6, "ㅖ": 7, "ㅗ": 8, "ㅘ": 9, "ㅙ": 10, "ㅚ": 11,
  "ㅛ": 12, "ㅜ": 13, "ㅝ": 14, "ㅞ": 15, "ㅟ": 16, "ㅠ": 17,
  "ㅡ": 18, "ㅢ": 19, "ㅣ": 20,
};

const FINALS: Record<string, number> = {
  "ㄱ": 1, "ㄲ": 2, "ㄴ": 3, "ㄷ": 4, "ㄹ": 5,
  "ㅁ": 6, "ㅂ": 7, "ㅅ": 8, "ㅇ": 9, "ㅈ": 10,
  "ㅋ": 11, "ㅌ": 12, "ㅍ": 13, "ㅎ": 14,
};

const INITIAL_SET = new Set(Object.keys(INITIALS));
const FINAL_SET = new Set(Object.keys(FINALS));

const INITIAL_REVERSE = Object.entries(INITIALS).map(([k]) => k);
const VOWEL_REVERSE = Object.entries(VOWELS).map(([k]) => k);
const FINAL_REVERSE = ["", ...Object.entries(FINALS).map(([k]) => k)];

const ROMAN_INITIALS: [string, string][] = [
  ["gg", "ㄲ"], ["dd", "ㄸ"], ["bb", "ㅃ"], ["ss", "ㅆ"], ["jj", "ㅉ"],
  ["g", "ㄱ"], ["n", "ㄴ"], ["d", "ㄷ"], ["r", "ㄹ"], ["m", "ㅁ"],
  ["b", "ㅂ"], ["s", "ㅅ"], ["j", "ㅈ"], ["k", "ㅋ"], ["t", "ㅌ"],
  ["p", "ㅍ"], ["h", "ㅎ"],
];

const ROMAN_VOWELS: [string, string][] = [
  ["yae", "ㅒ"], ["wae", "ㅙ"], ["yeo", "ㅖ"], ["yeu", "ㅢ"],
  ["ae", "ㅐ"], ["eo", "ㅓ"], ["yo", "ㅕ"], ["wo", "ㅝ"],
  ["we", "ㅞ"], ["wi", "ㅟ"], ["yu", "ㅠ"], ["eu", "ㅡ"],
  ["wa", "ㅘ"], ["oe", "ㅚ"], ["ya", "ㅑ"],
  ["a", "ㅏ"], ["e", "ㅔ"], ["o", "ㅗ"], ["u", "ㅜ"], ["i", "ㅣ"],
];

const ROMAN_FINALS: [string, string][] = [
  ["ng", "ㅇ"], ["nn", "ㄴ"], ["nd", "ㄷ"], ["nk", "ㄴ"],
  ["g", "ㄱ"], ["n", "ㄴ"], ["d", "ㄷ"], ["r", "ㄹ"], ["m", "ㅁ"],
  ["b", "ㅂ"], ["s", "ㅅ"], ["j", "ㅈ"], ["k", "ㅋ"], ["t", "ㅌ"],
  ["p", "ㅍ"], ["h", "ㅎ"],
];

export type HangulMode = "jamo" | "roman";

export interface HangulCompositionOptions {
  target?: CompositionTarget | null;
  mode?: HangulMode;
}

export class HangulComposition implements CompositionEngine {
  private target: CompositionTarget | null;
  private mode: HangulMode;
  private initial: number | null = null;
  private vowel: number | null = null;
  private final: number | null = null;
  private hasInput = false;
  private onChange: ((state: any) => void) | null = null;
  private romanBuffer = "";
  private romanStage: "initial" | "vowel" | "final" = "initial";

  constructor(options: HangulCompositionOptions = {}) {
    this.target = options.target || null;
    this.mode = options.mode || "jamo";
  }

  private compose(): string | null {
    if (this.initial === null || this.vowel === null) return null;
    const code = 0xAC00 + (this.initial * 21 + this.vowel) * 28 + (this.final || 0);
    return String.fromCharCode(code);
  }

  private getPreedit(): string {
    const composed = this.compose();
    if (composed) return composed;
    let raw = "";
    if (this.initial !== null) raw += INITIAL_REVERSE[this.initial] || "";
    if (this.vowel !== null) raw += VOWEL_REVERSE[this.vowel] || "";
    if (this.final !== null) raw += FINAL_REVERSE[this.final] || "";
    if (this.mode === "roman" && this.romanBuffer) raw += this.romanBuffer;
    return raw;
  }

  private commitCurrent(): boolean {
    const syllable = this.compose();
    if (!syllable) return false;
    if (this.target) this.target.insert(syllable);
    this.reset();
    return true;
  }

  private reset() {
    this.initial = null;
    this.vowel = null;
    this.final = null;
    this.hasInput = false;
    this.romanBuffer = "";
    this.romanStage = "initial";
  }

  private flushRomanBuffer(): void {
    if (!this.romanBuffer) return;
    const table = this.romanStage === "initial" ? ROMAN_INITIALS
      : this.romanStage === "vowel" ? ROMAN_VOWELS : ROMAN_FINALS;
    // Try to match the buffer
    const jamo = this.matchRoman(table, this.romanBuffer);
    if (jamo) {
      this.applyRomanJamo(jamo);
    } else {
      // Try longest prefix
      for (let len = this.romanBuffer.length - 1; len >= 1; len--) {
        const prefix = this.romanBuffer.substring(0, len);
        const prefixJamo = this.matchRoman(table, prefix);
        if (prefixJamo) {
          this.applyRomanJamo(prefixJamo);
          this.romanBuffer = this.romanBuffer.substring(len);
          break;
        }
      }
    }
    this.romanBuffer = "";
  }

  private notify() {
    if (this.onChange) this.onChange(this.getState());
  }

  private matchRoman(table: [string, string][], buffer: string): string | null {
    for (const [roman, jamo] of table) {
      if (buffer === roman) return jamo;
    }
    return null;
  }

  private isRomanPrefix(table: [string, string][], buffer: string): boolean {
    if (!buffer) return true;
    for (const [roman] of table) {
      if (roman.startsWith(buffer) && buffer.length < roman.length) return true;
    }
    return false;
  }

  private processRomanChar(ch: string): { handled: boolean; committed?: boolean; text?: string } {
    this.romanBuffer += ch;
    const table = this.romanStage === "initial" ? ROMAN_INITIALS
      : this.romanStage === "vowel" ? ROMAN_VOWELS : ROMAN_FINALS;

    // Try exact match
    const jamo = this.matchRoman(table, this.romanBuffer);
    if (jamo) {
      // If this is also a prefix of a longer match, wait for more input
      if (this.isRomanPrefix(table, this.romanBuffer)) {
        return { handled: true };
      }
      // Definitive match - apply
      this.applyRomanJamo(jamo);
      this.romanBuffer = "";
      return { handled: true };
    }

    // No exact match - try to find longest committed prefix
    for (let len = this.romanBuffer.length - 1; len >= 1; len--) {
      const prefix = this.romanBuffer.substring(0, len);
      const prefixJamo = this.matchRoman(table, prefix);
      if (prefixJamo) {
        this.applyRomanJamo(prefixJamo);
        const remainder = this.romanBuffer.substring(len);
        this.romanBuffer = "";
        // Process remainder recursively
        for (const c of remainder) {
          const r = this.processRomanChar(c);
          if (!r.handled) return { handled: false, text: c };
        }
        return { handled: true, committed: true };
      }
    }

    // No match at all - check if still a valid prefix
    if (!this.isRomanPrefix(table, this.romanBuffer)) {
      this.romanBuffer = "";
      return { handled: false };
    }
    return { handled: true };
  }

  private applyRomanJamo(jamo: string): void {
    if (this.romanStage === "initial") {
      this.initial = INITIALS[jamo];
      this.romanStage = "vowel";
      this.hasInput = true;
    } else if (this.romanStage === "vowel") {
      this.vowel = VOWELS[jamo];
      this.romanStage = "final";
      this.hasInput = true;
    } else {
      // Final stage
      if (jamo in FINALS) {
        this.final = FINALS[jamo];
        this.hasInput = true;
      } else if (jamo in INITIALS) {
        // New initial - commit current and start new
        if (this.hasInput && this.vowel !== null) this.commitCurrent();
        this.initial = INITIALS[jamo];
        this.romanStage = "vowel";
        this.hasInput = true;
      }
    }
  }

  handleKey(button: string): { handled: boolean; action?: string; text?: string; remaining?: string } | null {
    if (button === "{bksp}" || button === "{backspace}") {
      if (this.mode === "roman" && this.romanBuffer) {
        this.romanBuffer = this.romanBuffer.slice(0, -1);
        this.notify();
        return { handled: true, action: "backspace" };
      }
      if (!this.hasInput) return null;
      if (this.final !== null) this.final = null;
      else if (this.vowel !== null) this.vowel = null;
      else if (this.initial !== null) this.initial = null;
      if (this.initial === null && this.vowel === null && this.final === null) {
        this.hasInput = false;
        this.romanStage = "initial";
      } else if (this.vowel === null && this.final === null) {
        this.romanStage = "initial";
      } else if (this.final === null) {
        this.romanStage = "vowel";
      }
      this.notify();
      return { handled: true, action: "backspace" };
    }

    if (button === "{space}" || button === " ") {
      if (this.mode === "roman" && this.romanBuffer) {
        // Flush pending roman buffer
        this.flushRomanBuffer();
      }
      if (this.hasInput) {
        const committed = this.commitCurrent();
        if (committed) { this.notify(); return { handled: true, action: "commit", text: " " }; }
      }
      return { handled: false, text: " " };
    }

    if (button === "{enter}") {
      if (this.mode === "roman" && this.romanBuffer) {
        this.flushRomanBuffer();
      }
      if (this.hasInput) {
        const committed = this.commitCurrent();
        if (committed) { this.notify(); return { handled: true, action: "commit" }; }
      }
      return { handled: false };
    }

    if (button === "{esc}" || button === "Escape") {
      if (this.hasInput || this.romanBuffer) {
        this.reset();
        this.notify();
        return { handled: true, action: "cancel" };
      }
      return null;
    }

    // Arrow keys: jamo composition has no candidate list to navigate — consume ←/→ while a syllable is being composed so physical arrows never leak a literal "{next}"/"{prev}" into the input. Pass through when nothing is composing so arrows move the caret normally. Canonical forms are {next}/{prev}; also accept {left}/{right}.
    if (button === "{next}" || button === "{prev}" || button === "{left}" || button === "{right}") {
      if (this.hasInput) return { handled: true, action: "navigate" };
      return null;
    }

    if (this.mode === "jamo") {
      // Check final first if we have a vowel (consonants like ㄱ are both initial and final)
      if (FINAL_SET.has(button) && this.vowel !== null) {
        if (this.final !== null) {
          this.commitCurrent();
          this.initial = INITIALS[button] !== undefined ? INITIALS[button] : null;
          this.vowel = null;
          this.final = null;
        } else {
          this.final = FINALS[button];
        }
        this.hasInput = true;
        this.notify();
        return { handled: true, action: "insert" };
      }
      if (INITIAL_SET.has(button)) {
        if (this.hasInput && this.vowel !== null) this.commitCurrent();
        this.initial = INITIALS[button];
        this.vowel = null;
        this.final = null;
        this.hasInput = true;
        this.notify();
        return { handled: true, action: "insert" };
      }
      if (VOWELS.hasOwnProperty(button)) {
        if (this.initial === null) this.initial = 11;
        this.vowel = VOWELS[button];
        this.final = null;
        this.hasInput = true;
        this.notify();
        return { handled: true, action: "insert" };
      }
      return null;
    }

    if (this.mode === "roman") {
      if (/^[a-z]$/.test(button)) {
        // If in initial stage and char is not a valid initial (exact or prefix), skip to vowel
        if (this.romanStage === "initial" && !this.matchRoman(ROMAN_INITIALS, button) && !this.isRomanPrefix(ROMAN_INITIALS, button)) {
          // Flush any pending initial first
          if (this.romanBuffer) {
            this.flushRomanBuffer();
          }
          if (this.initial === null) {
            this.initial = 11; // ㅇ
          }
          this.romanStage = "vowel";
          this.romanBuffer = ""; // Clear stale buffer
          this.hasInput = true;
        }
        const result = this.processRomanChar(button);
        if (result.handled) {
          this.notify();
          return { handled: true, action: result.committed ? "commit" : "insert" };
        }
        return { handled: false, text: button };
      }
      if (this.hasInput) { this.commitCurrent(); this.notify(); }
      return { handled: false, text: button };
    }

    return null;
  }

  getState(): {
    hasInput: boolean;
    visiblePreedit?: string;
    choices?: { text: string; reading: string; hint: string }[];
    active?: number;
    [key: string]: any;
  } {
    return {
      hasInput: this.hasInput,
      visiblePreedit: this.hasInput || this.romanBuffer ? this.getPreedit() : undefined,
      choices: [],
      active: 0,
    };
  }

  getMode(): string { return this.mode; }

  setMode(mode: string): void {
    if (mode === "jamo" || mode === "roman") {
      this.reset();
      this.mode = mode;
      this.notify();
    }
  }

  commit(index?: number): boolean { void index; return this.commitCurrent(); }
  clear(): void { this.reset(); this.notify(); }
  isActive(): boolean { return this.hasInput; }
  cancel(): void { this.clear(); }
  destroy(): void { this.target = null; this.onChange = null; this.reset(); }
  setOnChange(callback: (state: any) => void): void { this.onChange = callback; }
}
