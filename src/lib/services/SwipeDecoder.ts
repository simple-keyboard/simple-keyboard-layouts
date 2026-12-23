export interface Point { x: number; y: number; }
export interface SwipeChoice { word: string; score: number; }

// Project-authored demonstration vocabulary. Not a production prediction corpus.
export const demoWords = [
  "hello", "help", "world", "word", "work", "welcome", "keyboard", "type",
  "typing", "swipe", "swift", "quick", "quickly", "simple", "react", "great",
  "good", "morning", "night", "thank", "thanks", "please", "test", "text",
  "home", "house", "how", "you", "your", "yes", "no", "love", "like", "local",
  "demo", "candidate", "change", "clear", "input", "new", "now", "this", "that",
];

export const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);

export const resample = (points: Point[], count = 40): Point[] => {
  if (!points.length) return [];
  const lengths = [0];
  for (let index = 1; index < points.length; index++) lengths.push(lengths[index - 1] + distance(points[index - 1], points[index]));
  const total = lengths[lengths.length - 1];
  if (!total) return Array.from({ length: count }, () => ({ ...points[0] }));
  let segment = 1;
  return Array.from({ length: count }, (_, index) => {
    const offset = total * index / (count - 1);
    while (segment < lengths.length - 1 && lengths[segment] < offset) segment++;
    const span = lengths[segment] - lengths[segment - 1];
    const fraction = span ? (offset - lengths[segment - 1]) / span : 0;
    return {
      x: points[segment - 1].x + (points[segment].x - points[segment - 1].x) * fraction,
      y: points[segment - 1].y + (points[segment].y - points[segment - 1].y) * fraction,
    };
  });
};

/** Geometry-only ranked suggestions; caller chooses whether to commit. */
export const decodeSwipe = (trace: Point[], centers: {[letter: string]: Point}, words = demoWords, keySize = 40): SwipeChoice[] => {
  if (trace.length < 2 || keySize <= 0) return [];
  const actual = resample(trace);
  // Match any non-empty path whose characters have actual key geometry. Language
  // entries supply their own paths; do not silently discard non-English letters.
  return words.filter(word => {
    if (!word.length || !word.split("").every(letter => !!centers[letter])) return false;
    // The endpoint contribution alone lower-bounds the score. Prune before
    // resampling so CJK candidate tables do not allocate a path for every entry.
    return distance(trace[0],centers[word[0]]) + distance(trace[trace.length-1],centers[word[word.length-1]]) < 1.25 * keySize;
  })
    .map(word => {
      const letters = word.replace(/(.)\1+/g, "$1").split("");
      const ideal = resample(letters.map(letter => centers[letter]));
      const shape = actual.reduce((sum, point, index) => sum + distance(point, ideal[index]), 0) / actual.length;
      const endpoints = distance(trace[0], centers[letters[0]]) + distance(trace[trace.length - 1], centers[letters[letters.length - 1]]);
      return { word, score: (shape + endpoints) / keySize };
    })
    .filter(choice => choice.score < 1.25)
    .sort((a, b) => a.score - b.score || a.word.localeCompare(b.word))
    .slice(0, 3);
};