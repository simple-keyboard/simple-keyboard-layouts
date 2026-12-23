"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRomajiCandidates = exports.createKanaCandidates = exports.toKatakana = void 0;
/** Project-authored Unicode kana rules; no external word corpus. */
var toKatakana = function (kana) {
    return kana.replace(/[ぁ-ゖ]/g, function (character) { return String.fromCharCode(character.charCodeAt(0) + 0x60); });
};
exports.toKatakana = toKatakana;
var createKanaCandidates = function () {
    var candidates = {};
    var small = {
        あ: "ぁ", い: "ぃ", う: "ぅ", え: "ぇ", お: "ぉ",
        つ: "っ", や: "ゃ", ゆ: "ゅ", よ: "ょ", わ: "ゎ",
    };
    var voiced = {
        う: "ゔ", か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご",
        さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
        た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど",
        は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ",
    };
    var semiVoiced = { は: "ぱ", ひ: "ぴ", ふ: "ぷ", へ: "ぺ", ほ: "ぽ" };
    var inventory = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
    inventory.split("").forEach(function (kana) {
        var variants = [kana];
        if (small[kana])
            variants.push(small[kana]);
        if (voiced[kana])
            variants.push(voiced[kana]);
        if (semiVoiced[kana])
            variants.push(semiVoiced[kana]);
        candidates[kana] = variants.concat(variants.map(exports.toKatakana)).join(" ");
        // Keep existing choices/order and expose Shift+0's を from わ as well.
        if (kana === "わ")
            candidates[kana] += " を ヲ";
        if (voiced[kana]) {
            ["゛", "\u3099"].forEach(function (mark) {
                candidates[kana + mark] = "".concat(voiced[kana], " ").concat((0, exports.toKatakana)(voiced[kana]));
            });
        }
        if (semiVoiced[kana]) {
            ["゜", "\u309a"].forEach(function (mark) {
                candidates[kana + mark] = "".concat(semiVoiced[kana], " ").concat((0, exports.toKatakana)(semiVoiced[kana]));
            });
        }
    });
    return candidates;
};
exports.createKanaCandidates = createKanaCandidates;
/** Syllable candidates, not an automatic sentence-level Romaji composer. */
var createRomajiCandidates = function () {
    var candidates = {};
    var add = function (romaji, kana) { candidates[romaji] = "".concat(kana, " ").concat((0, exports.toKatakana)(kana)); };
    var rows = {
        "": "あいうえお", k: "かきくけこ", s: "さしすせそ", t: "たちつてと",
        n: "なにぬねの", h: "はひふへほ", m: "まみむめも", r: "らりるれろ",
        g: "がぎぐげご", z: "ざじずぜぞ", d: "だぢづでど", b: "ばびぶべぼ", p: "ぱぴぷぺぽ",
    };
    Object.keys(rows).forEach(function (consonant) {
        rows[consonant].split("").forEach(function (kana, index) { return add(consonant + "aiueo"[index], kana); });
    });
    var aliases = {
        shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ",
        ya: "や", yu: "ゆ", yo: "よ", wa: "わ", wo: "を", wi: "うぃ", we: "うぇ",
        "n'": "ん", nn: "ん", vu: "ゔ",
        xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ",
        la: "ぁ", li: "ぃ", lu: "ぅ", le: "ぇ", lo: "ぉ",
        xtsu: "っ", ltsu: "っ", xtu: "っ", ltu: "っ",
        xya: "ゃ", xyu: "ゅ", xyo: "ょ", lya: "ゃ", lyu: "ゅ", lyo: "ょ", xwa: "ゎ", lwa: "ゎ",
    };
    Object.keys(aliases).forEach(function (romaji) { return add(romaji, aliases[romaji]); });
    var contracted = {
        ky: "き", gy: "ぎ", sy: "し", sh: "し", zy: "じ", jy: "じ", j: "じ",
        ty: "ち", ch: "ち", cy: "ち", dy: "ぢ", ny: "に", hy: "ひ",
        by: "び", py: "ぴ", my: "み", ry: "り",
    };
    Object.keys(contracted).forEach(function (consonant) {
        ["a", "u", "o"].forEach(function (vowel, index) { return add(consonant + vowel, contracted[consonant] + "ゃゅょ"[index]); });
    });
    Object.keys(candidates).forEach(function (romaji) {
        // Exclude vowels, syllabic n, and non-geminating consonants.
        if (/^[kgsztdbpcrjf]/.test(romaji))
            add(romaji[0] + romaji, "っ" + candidates[romaji].split(" ")[0]);
    });
    return candidates;
};
exports.createRomajiCandidates = createRomajiCandidates;
