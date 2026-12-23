export interface Point {
    x: number;
    y: number;
}
export interface SwipeChoice {
    word: string;
    score: number;
}
export declare const demoWords: string[];
export declare const distance: (a: Point, b: Point) => number;
export declare const resample: (points: Point[], count?: number) => Point[];
/** Geometry-only ranked suggestions; caller chooses whether to commit. */
export declare const decodeSwipe: (trace: Point[], centers: {
    [letter: string]: Point;
}, words?: string[], keySize?: number) => SwipeChoice[];
