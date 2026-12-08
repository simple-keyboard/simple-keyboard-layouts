import japanese from "../layouts/japanese";
import japaneseJis from "../layouts/japaneseJis";
import japaneseRomaji from "../layouts/japaneseRomaji";
import korean from "../layouts/korean";
import Keyboard from "simple-keyboard";
import { createKanaCandidates, createRomajiCandidates, toKatakana } from "../services/JapaneseCandidates";

it("uses JIS by default", () => {
  expect(japanese).toBe(japaneseJis);
  expect(japanese.layoutCandidates!.か).toBe("か が カ ガ");
  expect(japanese.layoutCandidates!.は).toBe("は ば ぱ ハ バ パ");
  expect(japanese.layoutCandidates!.つ).toBe("つ っ づ ツ ッ ヅ");
});

it("supports spacing and combining voicing marks", () => {
  const candidates = createKanaCandidates();
  expect(candidates["か゛"]).toBe("が ガ");
  expect(candidates["か\u3099"]).toBe("が ガ");
  expect(candidates["は゜"]).toBe("ぱ パ");
  expect(candidates["は\u309a"]).toBe("ぱ パ");
  expect(toKatakana("がっこう、ー")).toBe("ガッコウ、ー");
});

it("offers aliases, contracted and doubled consonant syllables", () => {
  const candidates = createRomajiCandidates();
  expect(candidates.shi).toBe("し シ");
  expect(candidates.si).toBe(candidates.shi);
  expect(candidates.kya).toBe("きゃ キャ");
  expect(candidates.kkya).toBe("っきゃ ッキャ");
  expect(candidates.kka).toBe("っか ッカ");
  expect(candidates["n'"]).toBe("ん ン");
  expect(candidates.nn).toBe("ん ン");
  expect(candidates.n).toBeUndefined();
  expect(candidates.aa).toBeUndefined();
  expect(japaneseRomaji.layoutCandidates).toEqual(candidates);
});

it("generates deterministic, unique, NFC plain-text data", () => {
  [createKanaCandidates(), createRomajiCandidates()].forEach(candidates => {
    Object.keys(candidates).forEach(key => {
      expect(key.length).toBeGreaterThan(0);
      const values = candidates[key].split(" ");
      expect(new Set(values).size).toBe(values.length);
      values.forEach(value => {
        expect(value).toBe(value.normalize("NFC"));
        expect(value).toMatch(/^[ぁ-ゖァ-ヶ]+$/);
      });
    });
  });
  expect(createKanaCandidates()).toEqual(createKanaCandidates());
  expect(createRomajiCandidates()).toEqual(createRomajiCandidates());
});

it("selects voiced candidates using the real core", () => {
  const element = document.createElement("div");
  element.className = "japanese-test";
  document.body.appendChild(element);
  const onChange = jest.fn();
  const keyboard = new Keyboard(element, { ...japanese, onChange, disableCandidateNormalization: true });
  try {
    (keyboard.getButtonElement("か") as HTMLElement).click();
    const choices = element.querySelectorAll(".hg-candidate-box-list-item");
    expect(choices[0].textContent).toContain("か");
    expect(Array.from(choices).slice(1).map(choice => choice.textContent)).toEqual(["が", "カ", "ガ"]);
    (choices[1] as HTMLElement).click();
    expect(keyboard.getInput()).toBe("が");
    expect(keyboard.getCaretPosition()).toBe(1);
    expect(onChange.mock.calls.map(call => call[0])).toEqual(["か", "が"]);
  } finally {
    keyboard.destroy();
    element.remove();
  }
});

it("preserves all 11172 legacy Hangul syllable mappings", () => {
  const candidates = korean.layoutCandidates!;
  expect(Object.keys(candidates)).toHaveLength(11172);
  // Legacy keys encode actual keyboard Jamo sequences (including leading
  // consonants in final position), not Unicode's canonical NFD syllables.
  const values = new Set(Object.keys(candidates).map(key => candidates[key]));
  expect(values.size).toBe(11172);
  for (let code = 0xac00; code <= 0xd7a3; code++) {
    const syllable = String.fromCharCode(code);
    expect(values.has(syllable)).toBe(true);
  }
  expect(candidates["가ᄀ"]).toBe("각");
  expect(candidates["가ᄀᄉ"]).toBe("갃");
});

it("makes all 46 basic Hiragana directly reachable, including a and fu", () => {
  const inventory = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
  const keys = new Set(Object.keys(japanese.layout).map(layer=>japanese.layout[layer].join(" ")).join(" ").split(/\s+/));
  expect(Array.from(inventory)).toHaveLength(46);
  expect(Array.from(inventory).filter(kana => !keys.has(kana))).toEqual([]);
  Array.from(inventory).forEach(kana => {
    expect(japanese.layoutCandidates![kana].split(" ")).toContain(kana);
    expect(japanese.layoutCandidates![kana].split(" ")).toContain(toKatakana(kana));
  });
  expect(japanese.layoutCandidates!.あ).toContain("ア");
  expect(japanese.layoutCandidates!.ふ).toBe("ふ ぶ ぷ フ ブ プ");
  expect(japanese.layout.default[0]).toContain("ぬ ふ あ う え お");
});