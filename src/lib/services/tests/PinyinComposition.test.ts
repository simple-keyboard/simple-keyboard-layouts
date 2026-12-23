import { PinyinComposition } from "../PinyinComposition";
import { PinyinDictionary } from "../PinyinDictionary";

function makeDict(entries: Record<string, string[]>): PinyinDictionary {
  return new Map(Object.entries(entries));
}

describe("PinyinComposition", () => {
  let dict: PinyinDictionary;
  let engine: PinyinComposition;

  beforeEach(() => {
    dict = makeDict({
      "ni": ["你", "尼", "泥"],
      "hao": ["好", "号", "毫"],
      "nihao": ["你好"],
      "zhong": ["中", "钟", "忠"],
      "guo": ["国", "果", "过"],
      "zhongguo": ["中国"],
      "wo": ["我", "卧"],
      "shi": ["是", "事", "市"],
      "ren": ["人", "认"],
      "men": ["们"],
    });
    engine = new PinyinComposition({ dictionary: dict });
  });

  afterEach(() => {
    engine.destroy();
  });

  describe("Basic composition", () => {
    it("shows preedit while typing", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      const state = engine.getState();
      expect(state.hasInput).toBe(true);
      expect(state.visiblePreedit).toBe("ni");
    });

    it("shows candidates for a complete syllable", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      const state = engine.getState();
      expect(state.choices.length).toBeGreaterThan(0);
      expect(state.choices[0].text).toBe("你");
    });

    it("commits on space", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("{space}");
      expect(inserted).toEqual(["你"]);
    });

    it("commits on enter", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("h");
      engine.handleKey("a");
      engine.handleKey("o");
      engine.handleKey("{enter}");
      expect(inserted).toEqual(["好"]);
    });

    it("selects candidate with arrow keys", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("{right}");
      engine.handleKey("{right}");
      engine.handleKey("{space}");
      expect(inserted).toEqual(["泥"]);
    });

    it("selects candidate with number keys", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("2");
      expect(inserted).toEqual(["尼"]);
    });

    it("backspace removes last character", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("{bksp}");
      const state = engine.getState();
      expect(state.visiblePreedit).toBe("n");
    });

    it("escape cancels composition", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("{esc}");
      expect(engine.getState().hasInput).toBe(false);
    });

    it("commits previous syllable when starting new one", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("n");
      engine.handleKey("i");
      engine.handleKey("h"); // Starts new syllable, commits "ni"
      expect(inserted).toEqual(["你"]);
    });
  });

  describe("Multi-syllable words", () => {
    it("composes two-syllable word (commits each syllable)", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("z");
      engine.handleKey("h");
      engine.handleKey("o");
      engine.handleKey("n");
      engine.handleKey("g");
      engine.handleKey("{space}"); // Commits "zhong"
      engine.handleKey("g");
      engine.handleKey("u");
      engine.handleKey("o");
      engine.handleKey("{space}"); // Commits "guo"
      expect(inserted).toEqual(["中", "国"]);
    });

    it("shows candidates for current syllable", () => {
      engine.handleKey("z");
      engine.handleKey("h");
      engine.handleKey("o");
      engine.handleKey("n");
      engine.handleKey("g");
      const state = engine.getState();
      expect(state.choices.length).toBeGreaterThan(0);
      expect(state.choices[0].text).toBe("中");
    });
  });

  describe("Edge cases", () => {
    it("handles unknown pinyin (no candidates)", () => {
      engine.handleKey("x");
      engine.handleKey("y");
      const state = engine.getState();
      expect(state.hasInput).toBe(true);
      expect(state.choices.length).toBe(0);
    });

    it("commits raw text when no candidates", () => {
      const inserted: string[] = [];
      const target = {
        getText: () => inserted.join(""),
        insert: (t: string) => inserted.push(t),
      };
      engine = new PinyinComposition({ dictionary: dict, target });
      engine.handleKey("x");
      engine.handleKey("y");
      engine.handleKey("{space}");
      expect(inserted).toEqual(["xy"]);
    });

    it("handles empty dictionary", () => {
      engine = new PinyinComposition({ dictionary: new Map() });
      engine.handleKey("n");
      engine.handleKey("i");
      const state = engine.getState();
      expect(state.choices.length).toBe(0);
    });

    it("setDictionary updates candidates", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      expect(engine.getState().choices.length).toBe(3);
      engine.setDictionary(makeDict({ "ni": ["新"] }));
      const state = engine.getState();
      expect(state.choices.length).toBe(1);
      expect(state.choices[0].text).toBe("新");
    });
  });

  describe("CompositionEngine interface", () => {
    it("implements getState", () => {
      const state = engine.getState();
      expect(state.hasInput).toBe(false);
    });

    it("implements getMode/setMode", () => {
      expect(engine.getMode()).toBe("pinyin");
    });

    it("implements commit", () => {
      engine.handleKey("n");
      engine.handleKey("i");
      expect(engine.commit()).toBe(true);
      expect(engine.getState().hasInput).toBe(false);
    });

    it("implements clear", () => {
      engine.handleKey("n");
      engine.handleKey("i");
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
      engine.handleKey("n");
      expect(states.length).toBe(1);
    });
  });
});
