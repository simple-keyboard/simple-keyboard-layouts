import { demoWords } from "./SwipeDecoder";

export interface GestureEntry { path: string; text: string; variants?: string[]; }
const literal = (words: string[]): GestureEntry[] => words.map(word => ({path:word,text:word}));
const fromCandidates = (candidates: {[path: string]: string}): GestureEntry[] => Object.keys(candidates).map(path => {
  const variants = candidates[path].split(" ").filter(Boolean);
  return { path, text:variants[0], variants };
});
// Small authored preview lists, not licensed full language/prediction dictionaries.
export const gestureProfiles: {[profile: string]: GestureEntry[]} = {
  english: literal(demoWords),
  french: literal(["bonjour","merci","salut","monde","clavier","maison","oui","non","demain","amour","jour","nuit","vite","simple","texte","travail"]),
  german: literal(["hallo","danke","welt","tastatur","haus","ja","nein","morgen","guten","nacht","bitte","schnell","text","arbeit","größe","schön"]),
  spanish: literal(["hola","gracias","mundo","teclado","casa","buenos","buenas","dias","noches","mañana","niño","texto","trabajo","rapido","amor"]),
};
// Large layouts loaded dynamically
import("../layouts/chinese").then(m=>{
  gestureProfiles.chinese = fromCandidates((m.default as any).layoutCandidates || {});
});
import("../layouts/korean").then(m=>{
  gestureProfiles.korean = fromCandidates((m.default as any).layoutCandidates || {});
});