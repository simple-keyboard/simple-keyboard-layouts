import { createKanaCandidates } from "../services/JapaneseCandidates";
import { japaneseFlickGroups } from "../services/JapaneseFlick";
/** Additive 12-key layout. Directional input requires the optional flick adapter. */
var groups = Object.keys(japaneseFlickGroups);
var rows = [groups.slice(0, 3).join(" "), groups.slice(3, 6).join(" "), groups.slice(6, 9).join(" "), "{shift} ".concat(groups[9], " {bksp}"), "{space} 、 。 {enter}"];
var japaneseFlick = {
    // Key identifiers stay stable across script modes for the gesture adapter.
    layout: { default: rows.slice(), shift: rows.slice() },
    layoutCandidates: createKanaCandidates(),
};
export default japaneseFlick;
