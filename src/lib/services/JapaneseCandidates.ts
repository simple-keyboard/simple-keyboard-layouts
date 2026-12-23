/** Project-authored Unicode kana rules; no external word corpus. */
export const toKatakana = (kana: string): string =>
  kana.replace(/[ぁ-ゖ]/g, character => String.fromCharCode(character.charCodeAt(0) + 0x60));

export const createKanaCandidates = (): {[input: string]: string} => {
  const candidates: {[input: string]: string} = {};
  const small: {[kana: string]: string} = {
    あ: "ぁ", い: "ぃ", う: "ぅ", え: "ぇ", お: "ぉ",
    つ: "っ", や: "ゃ", ゆ: "ゅ", よ: "ょ", わ: "ゎ",
  };
  const voiced: {[kana: string]: string} = {
    う: "ゔ", か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご",
    さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
    た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど",
    は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ",
  };
  const semiVoiced: {[kana: string]: string} = { は: "ぱ", ひ: "ぴ", ふ: "ぷ", へ: "ぺ", ほ: "ぽ" };
  const inventory = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
  inventory.split("").forEach(kana => {
    const variants = [kana];
    if (small[kana]) variants.push(small[kana]);
    if (voiced[kana]) variants.push(voiced[kana]);
    if (semiVoiced[kana]) variants.push(semiVoiced[kana]);
    candidates[kana] = variants.concat(variants.map(toKatakana)).join(" ");
    // Keep existing choices/order and expose Shift+0's を from わ as well.
    if(kana==="わ")candidates[kana]+=" を ヲ";
    if (voiced[kana]) {
      ["゛", "\u3099"].forEach(mark => {
        candidates[kana + mark] = `${voiced[kana]} ${toKatakana(voiced[kana])}`;
      });
    }
    if (semiVoiced[kana]) {
      ["゜", "\u309a"].forEach(mark => {
        candidates[kana + mark] = `${semiVoiced[kana]} ${toKatakana(semiVoiced[kana])}`;
      });
    }
  });
  return candidates;
};

/** Syllable candidates, not an automatic sentence-level Romaji composer. */
export const createRomajiCandidates = (): {[input: string]: string} => {
  const candidates: {[input: string]: string} = {};
  const add = (romaji: string, kana: string) => { candidates[romaji] = `${kana} ${toKatakana(kana)}`; };
  const rows: {[consonant: string]: string} = {
    "": "あいうえお", k: "かきくけこ", s: "さしすせそ", t: "たちつてと",
    n: "なにぬねの", h: "はひふへほ", m: "まみむめも", r: "らりるれろ",
    g: "がぎぐげご", z: "ざじずぜぞ", d: "だぢづでど", b: "ばびぶべぼ", p: "ぱぴぷぺぽ",
  };
  Object.keys(rows).forEach(consonant => {
    rows[consonant].split("").forEach((kana, index) => add(consonant + "aiueo"[index], kana));
  });
  const aliases: {[romaji: string]: string} = {
    shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ",
    ya: "や", yu: "ゆ", yo: "よ", wa: "わ", wo: "を", wi: "うぃ", we: "うぇ",
    "n'": "ん", nn: "ん", vu: "ゔ",
    xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ",
    la: "ぁ", li: "ぃ", lu: "ぅ", le: "ぇ", lo: "ぉ",
    xtsu: "っ", ltsu: "っ", xtu: "っ", ltu: "っ",
    xya: "ゃ", xyu: "ゅ", xyo: "ょ", lya: "ゃ", lyu: "ゅ", lyo: "ょ", xwa: "ゎ", lwa: "ゎ",
  };
  Object.keys(aliases).forEach(romaji => add(romaji, aliases[romaji]));
  const contracted: {[consonant: string]: string} = {
    ky: "き", gy: "ぎ", sy: "し", sh: "し", zy: "じ", jy: "じ", j: "じ",
    ty: "ち", ch: "ち", cy: "ち", dy: "ぢ", ny: "に", hy: "ひ",
    by: "び", py: "ぴ", my: "み", ry: "り",
  };
  Object.keys(contracted).forEach(consonant => {
    ["a", "u", "o"].forEach((vowel, index) => add(consonant + vowel, contracted[consonant] + "ゃゅょ"[index]));
  });
  Object.keys(candidates).forEach(romaji => {
    // Exclude vowels, syllabic n, and non-geminating consonants.
    if (/^[kgsztdbpcrjf]/.test(romaji)) add(romaji[0] + romaji, "っ" + candidates[romaji].split(" ")[0]);
  });
  return candidates;
};