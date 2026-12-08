import { japaneseFlickGroups, getFlickIndex, resolveJapaneseFlick } from "../services/JapaneseFlick";
import japaneseFlick from "../layouts/japaneseFlick";

it("maps all five directions for standard Kana groups", () => {
  const movements = [[0,0],[-40,0],[0,-40],[40,0],[0,40]];
  Object.keys(japaneseFlickGroups).forEach(key => {
    movements.forEach(([dx,dy],index) => {
      expect(resolveJapaneseFlick(key,dx,dy)).toBe(japaneseFlickGroups[key][index] || null);
    });
  });
});
it("supports thresholds, empty directions, Katakana and punctuation", () => {
  expect(getFlickIndex(10,0)).toBe(0);
  expect(getFlickIndex(-30,5)).toBe(1);
  expect(getFlickIndex(5,-30)).toBe(2);
  expect(getFlickIndex(30,5)).toBe(3);
  expect(getFlickIndex(5,30)).toBe(4);
  expect(resolveJapaneseFlick("や",-40,0)).toBeNull();
  expect(resolveJapaneseFlick("か",0,-40,true)).toBe("ク");
  expect(resolveJapaneseFlick("わ",40,0,true)).toBe("ー");
  expect(resolveJapaneseFlick("missing",0,0)).toBeNull();
  expect(japaneseFlick.layout.default).toEqual(japaneseFlick.layout.shift);
});