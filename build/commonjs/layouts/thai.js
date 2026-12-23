"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Layout: Thai Kedmanee (standard TIS 820-2538)
 * Reference: https://www.unicode.org/cldr/cldr-aux/charts/32/keyboards/layouts/th.html
 * Note: Combining marks use dotted circle base (U+25CC) for visibility.
 */
exports.default = {
    layout: {
        default: [
            "1 2 3 4 5 6 7 8 9 0 - = {bksp}",
            "{tab} ๆ ไ ำ พ ะ ◌ั ◌ี ร น ย บ ล",
            "{lock} ฟ ห ก ด เ ◌้ ◌่ า ส ว ง {enter}",
            "{shift} ฃ ผ ป แ อ ◌ิ ◌ื ท ม ใ ฝ {shift}",
            "{space}",
        ],
        shift: [
            "! @ # $ % ^ & * ( ) _ + {bksp}",
            "{tab} \u0E50 \" \u0E0E \u0E11 \u0E18 \u25CC\u0E4D \u25CC\u0E4A \u0E13 \u0E2F \u0E0D \u0E10 ,",
            "{lock} ฤ ฆ ฏ โ ฌ ◌็ ◌๋ ษ ศ ซ . {enter}",
            "{shift} ( ) ฉ ฮ ◌ฺ ◌์ ? ฒ ฬ ฦ ฅ {shift}",
            "{space}",
        ],
    },
};
