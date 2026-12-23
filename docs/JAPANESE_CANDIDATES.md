# Japanese candidates — first v4 increment

## Current default: JIS Kana

The requested v4 replacement is now applied: `japanese` exports the JIS Kana
layout (also named `japaneseJis`). The obsolete pre-v4 variant has been removed
at the user's request. Earlier notes below about the original rows
describe the previous increment, not the current default.

JIS positions put ふ on 2 and あ on 3, with Latin/Kana dual legends. All 46 basic
Hiragana are available across the normal/Shift layers; を uses Shift+0. This is
not a photograph-specific HP laptop hardware emulation or an OS IME controller.

The local v4 demo handles the in-layout `{kana}` command as a cycle through
**ひらがな → カタカナ → Romaji**. Labels, inserted characters and candidate
dictionaries change together, while existing text and Shift state are preserved.
Romaji in this cycle means literal Latin/JIS output; the separate Japanese Romaji
composition example performs live Romaji-to-Kana preedit. Switching input modes
does not retroactively convert committed text. Core users still handle command
buttons through `onKeyPress`; the mode adapter is currently in the demo.

Verified in browser: complete mode cycle and mixed output ふフqあ in language
and full examples, React/vanilla × standard/modern. Layout unit tests validate
positions, full inventory across Shift and dual legends. Existing label and
layout APIs are unchanged; the Japanese default mapping change is intentional.

The existing Japanese layout retains all original rows and adds original kana,
small kana, voiced/semi-voiced and Katakana choices. Spacing and combining
dakuten/handakuten sequences both offer composed forms.

The additive `japaneseRomaji` layout offers Hiragana/Katakana syllable candidates,
spelling aliases, contracted syllables and doubled consonants. Type a syllable,
then select a candidate. This is not automatic sentence transliteration, Kanji
conversion or a native IME. Use `nn` or `n'` for ん.

Rules and Unicode transformations are authored in this project under its MIT
license. No external lexical corpus is included. Broader linguistic review and
dictionary conversion remain subsequent work.

Core NFD insertion remains the default. The existing
`disableCandidateNormalization: true` option keeps composed kana when desired.
The existing `enableLayoutCandidates: false` option disables candidate popups.
Chinese and Korean data is unchanged.

## Japanese 12-key flick profile

The additive `japaneseFlick` layout and exported `JapaneseFlick` directional
helper supply center/left/up/right/down Kana groups. The optional local demo
adapter adds gesture handling; a layout object alone cannot intercept gestures.
Original `japanese` rows remain unchanged.

- あ group: あ / い / う / え / お.
- か group: か / き / く / け / こ; analogous groups through ら.
- や: center や, up ゆ, down よ; unused directions insert nothing.
- わ: わ / を / ん / ー / 〜.
- Shift in the demo toggles Hiragana/Katakana labels and insertion.
- Existing candidates offer voicing/small Kana after input. This is not yet an
	iOS-equivalent cycling modifier key, full preedit engine or Kanji converter.

Japanese Romaji glide in the demo additionally uses a small authored reading
preview list. Word decoding and dictionaries are separate from this layout data.