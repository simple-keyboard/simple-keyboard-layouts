"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var JapaneseCandidates_1 = require("../services/JapaneseCandidates");
var JapaneseFlick_1 = require("../services/JapaneseFlick");
/** Additive 12-key layout. Directional input requires the optional flick adapter. */
var groups = Object.keys(JapaneseFlick_1.japaneseFlickGroups);
var rows = [groups.slice(0, 3).join(" "), groups.slice(3, 6).join(" "), groups.slice(6, 9).join(" "), "{shift} ".concat(groups[9], " {bksp}"), "{space} 、 。 {enter}"];
var japaneseFlick = {
    // Key identifiers stay stable across script modes for the gesture adapter.
    layout: { default: rows.slice(), shift: rows.slice() },
    layoutCandidates: (0, JapaneseCandidates_1.createKanaCandidates)(),
};
exports.default = japaneseFlick;
