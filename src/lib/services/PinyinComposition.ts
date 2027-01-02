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

// All valid pinyin syllables (for detecting when a syllable is complete)
const PINYIN_SYLLABLES = new Set([
  // a
  "a", "ai", "an", "ang", "ao",
  // b
  "ba", "bai", "ban", "bang", "bao", "bei", "ben", "beng", "bi", "bian", "biao", "bie", "bin", "bing", "bo", "bu",
  // c
  "ca", "cai", "can", "cang", "cao", "ce", "cen", "ceng", "cha", "chai", "chan", "chang", "chao", "che", "chen", "cheng", "chi", "chong", "chou", "chu", "chua", "chuai", "chuan", "chuang", "chui", "chun", "chuo", "ci", "cong", "cou", "cu", "cuan", "cui", "cun", "cuo",
  // d
  "da", "dai", "dan", "dang", "dao", "de", "dei", "den", "deng", "di", "dia", "dian", "diao", "die", "ding", "diu", "dong", "dou", "du", "duan", "dun", "duo",
  // e
  "e", "ei", "en", "eng", "er",
  // f
  "fa", "fan", "fang", "fei", "fen", "feng", "fo", "fou", "fu",
  // g
  "ga", "gai", "gan", "gang", "gao", "ge", "gei", "gen", "geng", "gong", "gou", "gu", "gua", "guai", "guan", "guang", "gui", "gun", "guo",
  // h
  "ha", "hai", "han", "hang", "hao", "he", "hei", "hen", "heng", "hong", "hou", "hu", "hua", "huai", "huan", "huang", "hui", "hun", "huo",
  // j
  "ji", "jia", "jian", "jiang", "jiao", "jie", "jin", "jing", "jiong", "jiu", "ju", "juan", "jue", "jun",
  // k
  "ka", "kai", "kan", "kang", "kao", "ke", "ken", "keng", "kong", "kou", "ku", "kua", "kuai", "kuan", "kuang", "kun", "kuo",
  // l
  "la", "lai", "lan", "lang", "lao", "le", "lei", "leng", "li", "lia", "lian", "liang", "liao", "lie", "lin", "ling", "liu", "long", "lou", "lu", "luan", "lun", "luo", "lv", "lve",
  // m
  "ma", "mai", "man", "mang", "mao", "me", "mei", "men", "meng", "mi", "mian", "miao", "mie", "min", "ming", "miu", "mo", "mou", "mu",
  // n
  "na", "nai", "nan", "nang", "nao", "ne", "nei", "nen", "neng", "ni", "nian", "niang", "niao", "nie", "nin", "ning", "niu", "nong", "nou", "nu", "nuan", "nun", "nuo", "nv", "nve",
  // o
  "o",
  // p
  "pa", "pai", "pan", "pang", "pao", "pei", "pen", "peng", "pi", "pian", "piao", "pie", "pin", "ping", "po", "pou", "pu",
  // q
  "qi", "qia", "qian", "qiang", "qiao", "qie", "qin", "qing", "qiong", "qiu", "qu", "quan", "que", "qun",
  // r
  "ra", "rai", "ran", "rang", "rao", "re", "rei", "ren", "reng", "ri", "rong", "rou", "ru", "ruan", "rui", "run", "ruo",
  // s
  "sa", "sai", "san", "sang", "sao", "se", "sei", "sen", "seng", "si", "song", "sou", "su", "suan", "sui", "sun", "suo",
  // t
  "ta", "tai", "tan", "tang", "tao", "te", "tei", "teng", "ti", "tian", "tiao", "tie", "ting", "tong", "tou", "tu", "tuan", "tun", "tuo",
  // w
  "wa", "wai", "wan", "wang", "wei", "wen", "weng", "wo", "wu",
  // x
  "xi", "xia", "xian", "xiang", "xiao", "xie", "xin", "xing", "xiong", "xiu", "xu", "xuan", "xue", "xun",
  // y
  "ya", "yan", "yang", "yao", "ye", "yi", "yin", "ying", "yo", "yong", "you", "yu", "yuan", "yue", "yun",
  // z
  "za", "zai", "zan", "zang", "zao", "ze", "zei", "zen", "zeng", "zha", "zhai", "zhan", "zhang", "zhao", "zhe", "zhen", "zheng", "zhi", "zhong", "zhou", "zhu", "zhua", "zhuai", "zhuan", "zhuang", "zhui", "zhun", "zhuo", "zi", "zong", "zou", "zu", "zuan", "zui", "zun", "zuo",
]);

// Prefixes that are part of a longer syllable (for incremental matching)
const isPinyinPrefix = (str: string): boolean => {
  if (!str) return true;
  for (const syl of PINYIN_SYLLABLES) {
    if (syl.startsWith(str) && str.length < syl.length) return true;
  }
  return false;
};

export class PinyinComposition implements CompositionEngine {
  private target: CompositionTarget | null;
  private dictionary: PinyinDictionary;
  private raw = "";
  private active = 0;
  private hasInput = false;
  private onChange: ((state: any) => void) | null = null;

  constructor(options: PinyinCompositionOptions = {}) {
    this.target = options.target || null;
    this.dictionary = options.dictionary || new Map();
  }

  setDictionary(dict: PinyinDictionary | null): void {
    this.dictionary = dict || new Map();
    this.notify();
  }

  private getCandidates(): string[] {
    if (!this.raw) return [];
    // Exact match first
    const exact = this.dictionary.get(this.raw);
    if (exact && exact.length > 0) return exact;
    // Prefix match
    const results: string[] = [];
    for (const [key, values] of this.dictionary) {
      if (key.startsWith(this.raw)) {
        results.push(...values);
      }
    }
    return results.slice(0, 20);
  }

  private notify() {
    if (this.onChange) this.onChange(this.getState());
  }

  handleKey(button: string): { handled: boolean; action?: string; text?: string; remaining?: string } | null {
    // Backspace
    if (button === "{bksp}" || button === "{backspace}") {
      if (!this.hasInput) return null;
      this.raw = this.raw.slice(0, -1);
      this.active = 0;
      if (!this.raw) this.hasInput = false;
      this.notify();
      return { handled: true, action: "backspace" };
    }

    // Space: commit active candidate
    if (button === "{space}" || button === " ") {
      if (this.hasInput) {
        const candidates = this.getCandidates();
        if (candidates.length > 0) {
          const chosen = candidates[this.active];
          if (this.target) this.target.insert(chosen);
          this.raw = "";
          this.active = 0;
          this.hasInput = false;
          this.notify();
          return { handled: true, action: "commit", text: chosen };
        } else {
          // No candidates - commit raw pinyin
          if (this.target) this.target.insert(this.raw);
          this.raw = "";
          this.active = 0;
          this.hasInput = false;
          this.notify();
          return { handled: true, action: "commit", text: this.raw };
        }
      }
      return { handled: false, text: " " };
    }

    // Enter: commit active candidate
    if (button === "{enter}") {
      if (this.hasInput) {
        const candidates = this.getCandidates();
        if (candidates.length > 0) {
          const chosen = candidates[this.active];
          if (this.target) this.target.insert(chosen);
          this.raw = "";
          this.active = 0;
          this.hasInput = false;
          this.notify();
          return { handled: true, action: "commit", text: chosen };
        }
      }
      return { handled: false };
    }

    // Escape: cancel
    if (button === "{esc}" || button === "Escape") {
      if (this.hasInput) {
        this.raw = "";
        this.active = 0;
        this.hasInput = false;
        this.notify();
        return { handled: true, action: "cancel" };
      }
      return null;
    }

    // Arrow keys: navigate candidates. Canonical forms are {next}/{prev} (what core emits for physical ←/→ when candidate arrows are on); also accept {left}/{right} for on-screen buttons. Consume the arrow whenever a pinyin buffer is active so physical ←/→ never leak a literal "{next}"/"{prev}" into the input; navigation is a no-op when there's only one candidate.
    if (button === "{left}" || button === "{prev}") {
      if (!this.hasInput) return null;
      const candidates = this.getCandidates();
      if (candidates.length > 1) {
        this.active = (this.active - 1 + candidates.length) % candidates.length;
        this.notify();
      }
      return { handled: true, action: "navigate" };
    }

    if (button === "{right}" || button === "{next}") {
      if (!this.hasInput) return null;
      const candidates = this.getCandidates();
      if (candidates.length > 1) {
        this.active = (this.active + 1) % candidates.length;
        this.notify();
      }
      return { handled: true, action: "navigate" };
    }

    // Number keys: select candidate
    if (/^[1-9]$/.test(button) && this.hasInput) {
      const candidates = this.getCandidates();
      const idx = parseInt(button, 10) - 1;
      if (idx < candidates.length) {
        const chosen = candidates[idx];
        if (this.target) this.target.insert(chosen);
        this.raw = "";
        this.active = 0;
        this.hasInput = false;
        this.notify();
        return { handled: true, action: "commit", text: chosen };
      }
    }

    // Letter keys: build pinyin
    if (/^[a-z]$/.test(button)) {
      // Check if current raw is a complete syllable and new char starts a new one
      if (this.raw && PINYIN_SYLLABLES.has(this.raw)) {
        const extended = this.raw + button;
        if (PINYIN_SYLLABLES.has(extended) || isPinyinPrefix(extended)) {
          // Extended is a valid syllable or prefix - keep it
          this.raw = extended;
        } else {
          // Commit current syllable, start new one
          const candidates = this.getCandidates();
          if (candidates.length > 0 && this.target) {
            this.target.insert(candidates[this.active]);
          } else if (this.target) {
            this.target.insert(this.raw);
          }
          this.raw = button;
        }
      } else {
        this.raw += button;
      }
      this.active = 0;
      this.hasInput = true;
      this.notify();
      return { handled: true, action: "insert" };
    }

    // Uppercase letter
    if (/^[A-Z]$/.test(button)) {
      this.raw += button.toLowerCase();
      this.active = 0;
      this.hasInput = true;
      this.notify();
      return { handled: true, action: "insert" };
    }

    // Number or symbol: commit current pinyin if any, then insert the char
    if (this.hasInput) {
      const candidates = this.getCandidates();
      if (candidates.length > 0) {
        const chosen = candidates[this.active];
        if (this.target) this.target.insert(chosen);
      } else {
        // No candidates, commit the raw pinyin
        if (this.target) this.target.insert(this.raw);
      }
      this.raw = "";
      this.active = 0;
      this.hasInput = false;
      this.notify();
    }
    return { handled: false, text: button };
  }

  getState(): {
    hasInput: boolean;
    visiblePreedit?: string;
    choices?: { text: string; reading: string; hint: string }[];
    active?: number;
    [key: string]: any;
  } {
    const candidates = this.hasInput ? this.getCandidates() : [];
    return {
      hasInput: this.hasInput,
      visiblePreedit: this.hasInput ? this.raw : undefined,
      choices: candidates.map((text, i) => ({
        text,
        reading: this.raw,
        hint: String(i + 1),
      })),
      active: this.active,
    };
  }

  getMode(): string {
    return "pinyin";
  }

  setMode(_mode: string): void {
    // Pinyin has no mode switching
  }

  commit(index?: number): boolean {
    if (!this.hasInput) return false;
    const candidates = this.getCandidates();
    if (candidates.length === 0) return false;
    const idx = index !== undefined ? index : this.active;
    const chosen = candidates[idx];
    if (!chosen) return false;
    if (this.target) this.target.insert(chosen);
    this.raw = "";
    this.active = 0;
    this.hasInput = false;
    this.notify();
    return true;
  }

  clear(): void {
    this.raw = "";
    this.active = 0;
    this.hasInput = false;
    this.notify();
  }

  isActive(): boolean { return this.hasInput; }

  cancel(): void { this.clear(); }

  destroy(): void {
    this.target = null;
    this.onChange = null;
    this.dictionary = new Map();
    this.raw = "";
    this.active = 0;
    this.hasInput = false;
  }

  setOnChange(callback: (state: any) => void): void {
    this.onChange = callback;
  }
}
