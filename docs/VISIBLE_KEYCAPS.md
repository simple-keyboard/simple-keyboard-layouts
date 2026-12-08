# Visible combining marks and unassigned positions

Arabic primary/Shift mappings were checked against the Windows Arabic (101)
reference: https://kbdlayout.info/00000401/shiftstates
The seemingly empty Shift keys are combining vowels/marks. They remain enabled;
the dotted-circle guide is display-only (`◌َ` inserts only U+064E, not U+25CC).
Other supported mark-only legends in registered layouts receive the same guide.
Explicit custom display mappings are preserved.

Explicit source `{//}` positions now become unique named no-output commands with
visible em-dash legends and disabled/accessible attributes. Positions no longer
collapse on Shift. Direct Arabic/Punjabi/Telugu imports and the layout registry
apply the same helper. The physical arrow-bank gaps remain a separate policy.

Punjabi's missing V-position Shift slot was restored using the Windows mapping:
https://kbdlayout.info/00000446/shiftstates
No arbitrary padding or guessed characters were added to other unequal layouts.
Those require individually verified source mapping corrections.

Targeted browser DOM/core-transaction checks (not real pointer certification):
32 cases, Arabic/Punjabi/Telugu/Assamese × language/full × React/vanilla ×
standard/modern. All measured zero relative key movement. Arabic retained enabled
mark keys and inserted only the original combining mark. Punjabi/Telugu/Assamese
showed 11/8/5 disabled positions respectively in Shift.