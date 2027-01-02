export type LayoutLayers = {
    [name: string]: string[];
};
/** Conventional relative modifier proportions; label measurements may grow them. */
export declare const modifierWidth: (key: string, desktop?: boolean) => number;
/** Normalize separators only. Never invent invisible keys to make unequal
 * linguistic layers have the same number of characters. */
export declare const stabilizeShiftLayers: (layout: LayoutLayers) => LayoutLayers;
/** Responsive weights belong to physical slots shared by both layers. */
export declare const applyResponsiveLanguageGeometry: (keyboard: any, context: CanvasRenderingContext2D | null) => void;
/** Observe the available container, not the resized key bank itself. */
export declare const observeStableGeometry: (keyboard: any) => (() => void);
/** Geometry belongs to a position across layers, never to its current glyph.
 * Apply after rendering through the existing onRender hook. No core behavior
 * or source layout is modified. Inline grid sizing overrides legacy flex rules.
 */
export declare const applyStableGeometry: (keyboard: any) => void;
