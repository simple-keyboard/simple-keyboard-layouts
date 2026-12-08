# Assamese InScript source correction

The v4 Assamese recipe uses the primary/Shift positions documented for Windows
Assamese InScript, KLID 0000044D (KBDINASA). Mapping reference:
https://kbdlayout.info/0000044d/shiftstates
This is a Windows implementation reference, not a claim of BIS certification.

- Restores Shift+3–8: ্ৰ, ৰ্, জ্ঞ, ত্ৰ, ক্ষ, শ্ৰ.
- Corrects Shift+R to ঈ, retains J/ৰ at its actual home-row position, and
  restores bottom-row শ/ষ/।/য positions without compacting the row.
- Both layers have 14/13/13/11/3 keys; controls retain the same positions.
- Five genuinely unassigned Shift positions are named no-output commands with
  an em dash display and disabled/accessible attributes. The demo shows muted
  outlined keycaps, not invisible spacer tracks. They do not insert characters.
- Omits Z and backslash positions unassigned in both primary layers. The .com/@
  bottom-row shortcuts are virtual conveniences, not physical InScript mappings.
- AltGr/Control mappings (ZWJ, ZWNJ, rupee) are outside this two-layer recipe.

The obsolete compact variant has been removed at the user's request.
Other language sources have not been silently converted to different standards.

Browser checks compared every key's x/y/width/height relative to its keyboard
before Shift, after Shift and after restoring the primary layer. All 16
language/full × React/vanilla × standard/modern × icons/text configurations
measured zero movement. Actual key clicks produced জ্ঞঈ and all five no-output
positions were disabled. Browser auto-scroll is excluded from relative geometry.