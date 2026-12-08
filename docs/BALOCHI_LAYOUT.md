# Balochi layer alignment

The contributed recipe had 14/14/13/12 keys in the primary typing rows but
15/13/13/12 in Shift. This caused key movement even with responsive geometry.

The surplus Shadda (U+0651) is now a shared utility key in both layers. The
number-row punctuation retains `_` and `+` before Backspace. The absent Shift
backslash counterpart is a named, visible disabled position. All existing
characters remain accessible; no undocumented replacement character is guessed.

This is a positional repair of the contributed virtual recipe, not a claim of
verified national-standard Balochi mappings. Further standards review is needed
before such a claim. Both layers now have 14/14/13/12/4 keys and aligned controls.

Browser DOM checks across React/vanilla, standard/modern and icons/text at actual
390/960 CSSpx measured zero relative key movement and no horizontal keyboard
overflow or clipped legends. Shared responsive tracks preserve both layer shapes.