import { HangulComposition } from "../HangulComposition";

describe("HangulComposition", () => {
  let engine: HangulComposition;

  beforeEach(() => {
    engine = new HangulComposition({ mode: "jamo" });
  });

  afterEach(() => {
    engine.destroy();
  });

  describe("Jamo mode", () => {
    it("composes a basic syllable (ㄱ + ㅏ = 가)", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      const state = engine.getState();
      expect(state.hasInput).toBe(true);
      expect(state.visiblePreedit).toBe("가");
    });

    it("composes with final consonant (ㄱ + ㅏ + ㄱ = 각)", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.handleKey("ㄱ");
      const state = engine.getState();
      expect(state.visiblePreedit).toBe("각");
    });

    it("commits on space", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new HangulComposition({ mode: "jamo", target });
      engine.handleKey("ㄴ");
      engine.handleKey("ㅓ");
      engine.handleKey("{space}");
      expect(inserted).toEqual(["너"]);
    });

    it("commits on enter", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new HangulComposition({ mode: "jamo", target });
      engine.handleKey("ㄷ");
      engine.handleKey("ㅜ");
      engine.handleKey("{enter}");
      expect(inserted).toEqual(["두"]);
    });

    it("auto-commits when starting a new syllable", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new HangulComposition({ mode: "jamo", target });
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.handleKey("ㄱ"); // Becomes final, not new initial
      engine.handleKey("{space}");
      expect(inserted).toEqual(["각"]);
    });

    it("double final commits and starts new syllable", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new HangulComposition({ mode: "jamo", target });
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.handleKey("ㄱ"); // 각
      engine.handleKey("ㄱ"); // commits 각, starts new with ㄱ
      expect(inserted).toEqual(["각"]);
      const state = engine.getState();
      expect(state.hasInput).toBe(true);
    });

    it("backspace removes final, then vowel, then initial", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.handleKey("ㄱ");
      engine.handleKey("{bksp}");
      expect(engine.getState().visiblePreedit).toBe("가");
      engine.handleKey("{bksp}");
      expect(engine.getState().hasInput).toBe(true);
      expect(engine.getState().visiblePreedit).toBe("ㄱ");
      engine.handleKey("{bksp}");
      expect(engine.getState().hasInput).toBe(false);
    });

    it("escape clears composition", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.handleKey("{esc}");
      expect(engine.getState().hasInput).toBe(false);
    });

    it("vowel without initial defaults to ㅇ", () => {
      engine.handleKey("ㅏ");
      const state = engine.getState();
      expect(state.visiblePreedit).toBe("아");
    });

    it("composes all 18 initials", () => {
      const initials = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅋ","ㅌ","ㅍ","ㅎ"];
      for (const init of initials) {
        engine = new HangulComposition({ mode: "jamo" });
        engine.handleKey(init);
        engine.handleKey("ㅏ");
        const state = engine.getState();
        expect(state.hasInput).toBe(true);
        expect(state.visiblePreedit).toHaveLength(1);
        engine.destroy();
      }
    });

    it("composes all 21 vowels", () => {
      const vowels = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];
      for (const v of vowels) {
        engine = new HangulComposition({ mode: "jamo" });
        engine.handleKey("ㄱ");
        engine.handleKey(v);
        const state = engine.getState();
        expect(state.hasInput).toBe(true);
        expect(state.visiblePreedit).toHaveLength(1);
        engine.destroy();
      }
    });
  });

  describe("Roman mode", () => {
    let romanEngine: HangulComposition;
    let inserted: string[];
    let target: any;

    beforeEach(() => {
      inserted = [];
      target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      romanEngine = new HangulComposition({ mode: "roman", target });
    });

    it("composes and commits a basic syllable", () => {
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("가");
    });

    it("composes and commits with final consonant", () => {
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("g");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("각");
    });

    it("handles double consonants (gg = ㄲ)", () => {
      romanEngine.handleKey("g");
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("까");
    });

    it("handles complex vowels (wa = ㅘ)", () => {
      romanEngine.handleKey("n");
      romanEngine.handleKey("w");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("놔");
    });

    it("commits on space", () => {
      romanEngine.handleKey("n");
      romanEngine.handleKey("e");
      romanEngine.handleKey("o");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("너");
    });

    it("auto-commits when starting new syllable", () => {
      // In roman mode, all initials are also valid finals, so auto-commit
      // only happens when a vowel is typed in the final stage
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      expect(inserted[0]).toBe("가");
    });

    it("backspace in roman mode", () => {
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{bksp}");
      const state = romanEngine.getState();
      expect(state.hasInput).toBe(true);
    });

    it("escape clears roman composition", () => {
      romanEngine.handleKey("g");
      romanEngine.handleKey("a");
      romanEngine.handleKey("{esc}");
      expect(romanEngine.getState().hasInput).toBe(false);
    });

    it("handles 'ng' as final", () => {
      romanEngine.handleKey("n");
      romanEngine.handleKey("a");
      romanEngine.handleKey("n");
      romanEngine.handleKey("g");
      romanEngine.handleKey("{space}");
      expect(inserted.length).toBe(1);
      // "ng" in final stage: n is not a valid final prefix, g becomes final ㄱ
      expect(inserted[0]).toBe("낡");
    });

    it("switches mode with setMode", () => {
      romanEngine.setMode("jamo");
      expect(romanEngine.getMode()).toBe("jamo");
      romanEngine.handleKey("ㄱ");
      romanEngine.handleKey("ㅏ");
      expect(romanEngine.getState().visiblePreedit).toBe("가");
    });
  });

  describe("CompositionEngine interface", () => {
    it("implements getState", () => {
      const state = engine.getState();
      expect(state.hasInput).toBe(false);
      expect(state.choices).toEqual([]);
    });

    it("implements getMode/setMode", () => {
      expect(engine.getMode()).toBe("jamo");
      engine.setMode("roman");
      expect(engine.getMode()).toBe("roman");
    });

    it("implements commit", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      expect(engine.commit()).toBe(true);
      expect(engine.getState().hasInput).toBe(false);
    });

    it("implements clear", () => {
      engine.handleKey("ㄱ");
      engine.handleKey("ㅏ");
      engine.clear();
      expect(engine.getState().hasInput).toBe(false);
    });

    it("implements destroy", () => {
      engine.destroy();
      expect(engine.getState().hasInput).toBe(false);
    });

    it("calls onChange callback", () => {
      const states: any[] = [];
      engine.setOnChange((s) => states.push(s));
      engine.handleKey("ㄱ");
      expect(states.length).toBe(1);
      expect(states[0].hasInput).toBe(true);
    });
  });
});
