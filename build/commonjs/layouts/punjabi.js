"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var VisibleKeycaps_1 = require("../services/VisibleKeycaps");
/**
 * Layout: Punjabi
 */
exports.default = (0, VisibleKeycaps_1.withVisibleKeycaps)({
    layout: {
        default: [
            "{//} 1 2 3 4 5 6 7 8 9 0 - {//} {bksp}",
            "{tab} \u0A4C \u0A48 \u0A3E \u0A40 \u0A42 \u0A2C \u0A39 \u0A17 \u0A26 \u0A1C \u0A21 \u0A3C {//}",
            "{lock} \u0A4B \u0A47 \u0A4D \u0A3F \u0A41 \u0A2A \u0A30 \u0A15 \u0A24 \u0A1A \u0A1F {enter}",
            "{shift} {//} \u0A70 \u0A2E \u0A28 \u0A35 \u0A32 \u0A38 , . \u0A2F {shift}",
            ".com @ {space}"
        ],
        shift: [
            "\u0A4D\u0A39 \u0A4D\u0A35 \u0A4D\u0A2F \u0A4D\u0A30 \u0A71 {//} {//} {//} {//} ( ) {//} {//} {bksp}",
            "{tab} \u0A14 \u0A10 \u0A06 \u0A08 \u0A0A \u0A2D \u0A19 \u0A18 \u0A27 \u0A1D \u0A22 \u0A1E {//}",
            "{lock} \u0A13 \u0A0F \u0A05 \u0A07 \u0A09 \u0A2B \u0A5C \u0A16 \u0A25 \u0A1B \u0A20 {enter}",
            "{shift} {//} \u0A02 \u0A23 {//} \u0A72 \u0A33 \u0A36 {//} \u0964 {//} {shift}",
            ".com @ {space}"
        ]
    }
});
