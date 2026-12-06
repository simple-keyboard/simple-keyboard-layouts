import { LayoutItem } from "../interfaces";
import { createKanaCandidates } from "../services/JapaneseCandidates";
import { japaneseFlickGroups } from "../services/JapaneseFlick";

/** Additive 12-key layout. Directional input requires the optional flick adapter. */
const groups = Object.keys(japaneseFlickGroups);
const rows = [groups.slice(0,3).join(" "), groups.slice(3,6).join(" "), groups.slice(6,9).join(" "), `{shift} ${groups[9]} {bksp}`, "{space} 、 。 {enter}"];
const japaneseFlick: LayoutItem = {
  // Key identifiers stay stable across script modes for the gesture adapter.
  layout: { default: rows.slice(), shift: rows.slice() },
  layoutCandidates: createKanaCandidates(),
};
export default japaneseFlick;