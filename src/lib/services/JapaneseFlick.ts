/** Japanese 12-key Kana groups: center, left, up, right, down. */
export const japaneseFlickGroups: {[key: string]: string[]} = {
  あ: ["あ", "い", "う", "え", "お"],
  か: ["か", "き", "く", "け", "こ"],
  さ: ["さ", "し", "す", "せ", "そ"],
  た: ["た", "ち", "つ", "て", "と"],
  な: ["な", "に", "ぬ", "ね", "の"],
  は: ["は", "ひ", "ふ", "へ", "ほ"],
  ま: ["ま", "み", "む", "め", "も"],
  や: ["や", "", "ゆ", "", "よ"],
  ら: ["ら", "り", "る", "れ", "ろ"],
  わ: ["わ", "を", "ん", "ー", "〜"],
};

export const getFlickIndex = (dx: number, dy: number, threshold = 18): number => {
  if (Math.sqrt(dx * dx + dy * dy) < threshold) return 0;
  if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? 1 : 3;
  return dy < 0 ? 2 : 4;
};

export const resolveJapaneseFlick = (key: string, dx: number, dy: number, katakana = false): string | null => {
  const group = japaneseFlickGroups[key];
  if (!group) return null;
  const kana = group[getFlickIndex(dx, dy)];
  if (!kana) return null;
  return katakana ? kana.replace(/[ぁ-ゖ]/g, character => String.fromCharCode(character.charCodeAt(0) + 0x60)) : kana;
};