export interface GestureEntry {
    path: string;
    text: string;
    variants?: string[];
}
export declare const gestureProfiles: {
    [profile: string]: GestureEntry[];
};
