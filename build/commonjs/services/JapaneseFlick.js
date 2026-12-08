"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveJapaneseFlick = exports.getFlickIndex = exports.japaneseFlickGroups = void 0;
/** Japanese 12-key Kana groups: center, left, up, right, down. */
exports.japaneseFlickGroups = {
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
var getFlickIndex = function (dx, dy, threshold) {
    if (threshold === void 0) { threshold = 18; }
    if (Math.sqrt(dx * dx + dy * dy) < threshold)
        return 0;
    if (Math.abs(dx) > Math.abs(dy))
        return dx < 0 ? 1 : 3;
    return dy < 0 ? 2 : 4;
};
exports.getFlickIndex = getFlickIndex;
var resolveJapaneseFlick = function (key, dx, dy, katakana) {
    if (katakana === void 0) { katakana = false; }
    var group = exports.japaneseFlickGroups[key];
    if (!group)
        return null;
    var kana = group[(0, exports.getFlickIndex)(dx, dy)];
    if (!kana)
        return null;
    return katakana ? kana.replace(/[ぁ-ゖ]/g, function (character) { return String.fromCharCode(character.charCodeAt(0) + 0x60); }) : kana;
};
exports.resolveJapaneseFlick = resolveJapaneseFlick;
