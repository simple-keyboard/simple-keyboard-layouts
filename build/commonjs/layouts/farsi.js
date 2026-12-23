"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var VisibleKeycaps_1 = require("../services/VisibleKeycaps");
/**
 * Layout: Farsi
 * Source: Alireza Jahandideh (https://github.com/Youhan)
 */
exports.default = (0, VisibleKeycaps_1.withVisibleKeycaps)({
    layout: {
        default: [
            "` \u06f1 \u06f2 \u06f3 \u06f4 \u06f5 \u06f6 \u06f7 \u06f8 \u06f9 \u06f0 - = {bksp}",
            "{tab} \u0636 \u0635 \u062b \u0642 \u0641 \u063a \u0639 \u0647 \u062e \u062d \u062c \u0686 \\",
            "{lock} \u0634 \u0633 \u06cc \u0628 \u0644 \u0627 \u062a \u0646 \u0645 \u06a9 \u06af {enter}",
            "{shift} \u0638 \u0637 \u0632 \u0631 \u0630 \u062f \u067e \u0648 \u002e \u002f {shift}",
            "{space}",
        ],
        shift: [
            "\u00f7 \u0021 \u066c \u066b \ufdfc \u066a \u00d7 \u06f7 \u002a \u0029 \u0028 \u0640 \u002b {bksp}",
            "{tab} \u25CC\u0652 \u25CC\u064c \u25CC\u064d \u25CC\u064b \u25CC\u064f \u25CC\u0650 \u25CC\u064e \u25CC\u0651 \u005d \u005b \u007d \u007b |",
            "{lock} \u0624 \u0626 \u064a \u0625 \u0623 \u0622 \u0629 \u00bb \u00ab \u003a \u061b {enter}",
            "{shift} \u0643 \u25CC\u0653 \u0698 \u25CC\u0670 \u200c \u25CC\u0654 \u0621 \u003c \u003e \u061f {shift}",
            "{space}",
        ],
    },
});
