"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var JapaneseCandidates_1 = require("../services/JapaneseCandidates");
/** Optional Latin-key layout with Hiragana/Katakana syllable candidates. */
var japaneseRomaji = {
    layout: {
        default: [
            "1 2 3 4 5 6 7 8 9 0 - {bksp}", "q w e r t y u i o p",
            "a s d f g h j k l {enter}", "{shift} z x c v b n m ' {shift}", "、 。 ー {space}",
        ],
        shift: [
            "! @ # $ % ^ & * ( ) _ {bksp}", "Q W E R T Y U I O P",
            "A S D F G H J K L {enter}", "{shift} Z X C V B N M ' {shift}", "「 」 ・ {space}",
        ],
    },
    layoutCandidates: (0, JapaneseCandidates_1.createRomajiCandidates)(),
};
exports.default = japaneseRomaji;
