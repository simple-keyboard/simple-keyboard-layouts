"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Assamese InScript primary/Shift mappings: Windows KLID 0000044D.
 * Reference: https://kbdlayout.info/0000044d/shiftstates
 * Named unassigned keys retain physical positions without inserting text.
 * Z/backslash (unassigned in both layers) omitted; AltGr is not implemented.
 */
exports.default = {
    layout: {
        default: [
            "\u0965 \u09e7 \u09e8 \u09e9 \u09ea \u09eb \u09ec \u09ed \u09ee \u09ef \u09e6 \u002d \u09c3 {bksp}",
            "{tab} \u09cc \u09c8 \u09be \u09c0 \u09c2 \u09ac \u09b9 \u0997 \u09a6 \u099c \u09a1 \u09bc",
            "{lock} ো ে ্ ি ু প ৰ ক ত চ ট {enter}",
            "{shift} \u0982 \u09ae \u09a8 \u09f1 \u09b2 \u09b8 \u002c \u002e \u09df {shift}",
            ".com @ {space}",
        ],
        shift: [
            "{as-unassigned-E00} ! @ ্ৰ ৰ্ জ্ঞ ত্ৰ ক্ষ শ্ৰ ( ) ঃ ঋ {bksp}",
            "{tab} ঔ ঐ আ ঈ ঊ ভ ঙ ঘ ধ ঝ ঢ ঞ",
            "{lock} ও এ অ ই উ ফ {as-unassigned-J} খ থ ছ ঠ {enter}",
            "{shift} ঁ ণ {as-unassigned-V} {as-unassigned-B} {as-unassigned-N} শ ষ । য {shift}",
            ".com @ {space}",
        ],
    },
    display: {
        "{as-unassigned-E00}": "—", "{as-unassigned-J}": "—",
        "{as-unassigned-V}": "—", "{as-unassigned-B}": "—", "{as-unassigned-N}": "—",
    },
    buttonAttributes: [
        { buttons: "{as-unassigned-E00} {as-unassigned-J} {as-unassigned-V} {as-unassigned-B} {as-unassigned-N}", attribute: "disabled", value: "" },
        { buttons: "{as-unassigned-E00} {as-unassigned-J} {as-unassigned-V} {as-unassigned-B} {as-unassigned-N}", attribute: "aria-label", value: "Unassigned Shift position" },
    ],
};
