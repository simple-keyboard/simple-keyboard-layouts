# Dictionary Sources

## Data Sources

### JMdict (EDRDG) — CC-BY-SA 4.0
- **Source:** JMdict English-Japanese Dictionary
- **Version:** 3.6.2+20261208010459
- **Download:** https://github.com/scriptin/jmdict-simplified/releases
- **License:** Creative Commons Attribution-ShareAlike 4.0 International (CC-BY-SA 4.0)
- **License URL:** https://creativecommons.org/licenses/by-sa/4.0/
- **Attribution:** "This work is based on JMdict, the English-Japanese dictionary maintained by the Electronic Dictionary Research and Development Group (EDRDG). Available under CC-BY-SA 4.0."

### Our Own Layer
The following elements are original to this project and not derived from JMdict:
- **Ranking algorithm:** Frequency-based scoring derived from JMdict entry counts, with manual boosts for high-frequency words
- **Particle categorization:** Identification and ranking of Japanese particles (は, が, を, に, で, etc.)
- **Hint text:** Short English glosses truncated and formatted for UI display
- **POS tagging:** Part-of-speech tags extracted and normalized from JMdict sense data
- **Inflection rules:** Morphological analysis rules for verb/adjective conjugation
- **Categorization:** Grouping of words by function (particles, verbs, nouns, etc.)

## License

This dictionary is a derivative work based on JMdict (CC-BY-SA 4.0). Under the ShareAlike clause, this combined work must also be licensed under CC-BY-SA 4.0.

**Commercial use:** Permitted. No requirement to open-source the consuming application.

**Attribution requirement:** This file (DICT_SOURCES.md) must be included in distributions.

## Build Process

The dictionary is built from JMdict JSON using `build_dict.py`:
1. Parse JMdict word entries (kanji, readings, glosses, POS)
2. Filter to pure hiragana readings (1-12 characters)
3. Group by reading, rank by entry frequency
4. Add particle layer (manual ranking for particles)
5. Add boost layer (manual ranking for high-frequency words)
6. Output compact JSON: `{ reading: [{ t, r, h, p? }] }`

- `t`: text (kanji/word)
- `r`: rank (0-100, higher = more common)
- `h`: hint (short English gloss, ≤40 chars)
- `p`: POS tags (optional)
