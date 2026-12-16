# B1 vocabulary — data notes

Files on branch `vocab-b1`. No app code was changed, nothing is wired into the UI, nothing is merged.

## Counts

| Set | Level tag | Entries |
| --- | --- | --- |
| Wortliste set (batches 1-15) | `B1` | 1973 |
| Supplementary set | `B1-ZUSATZ` | 61 |
| **Total new** | | **2034** |

The app already ships 450 words (300 in `index.html` + 150 in `exam-words-data.js`), so the deck reaches about 2484 entries.

## Schema

Each row is an 8-element array, the app's existing 7 fields first, then the new one:

```
[de, art, ar, ex, exAr, cat, lvl, plural]
```

| Position | Field | Notes |
| --- | --- | --- |
| 0 | `de` | German word, no article for nouns. Verbs in the infinitive, reflexive as `sich anmelden`. |
| 1 | `art` | `der` / `die` / `das` for nouns, empty string otherwise. |
| 2 | `ar` | Arabic meaning, everyday Modern Standard Arabic. |
| 3 | `ex` | One short B1-level German example sentence. |
| 4 | `exAr` | Arabic translation of that sentence. |
| 5 | `cat` | Arabic category label, reusing the app's existing labels where they fit. |
| 6 | `lvl` | `B1` for the Wortliste set, `B1-ZUSATZ` for the supplementary set. |
| 7 | `plural` | **New, optional.** Full plural form, e.g. `die Anfänge`. `-` means the noun has no plural (Jazz, Fitness). Empty for non-nouns. |

The current code maps only `r[0]`..`r[6]`, so the extra element is ignored until the app reads `r[7]`.

## Loading

Every file appends to one global, so script-tag order does not matter:

```html
<script src="vocab-b1-01.js"></script>
...
<script src="vocab-b1-15.js"></script>
<script src="vocab-supplement.js"></script>
<script>
  RAW.push.apply(RAW, window.VOCAB_B1_RAW || []);
</script>
```

Ids continue from the existing deck because the entries are appended to `RAW` after `EXAM_WORDS_RAW`, exactly like the exam words are appended today.

## Review file

There is no review file: no entry was kept with an uncertain translation. Where I could not settle a word's meaning or form, I left the word out instead of guessing. Words that turned out not to be in the official Wortliste were removed from the B1 set and, when they genuinely matter for daily life in Germany, moved to the supplementary set.

## Where the words come from

Word set and order follow the Goethe-Institut / ÖSD Zertifikat B1 Wortliste. The PDF is not in this repository and no text from it was copied: every Arabic meaning, every German example sentence and every Arabic translation here is written for this app. The Wortliste was used only to decide which words belong at B1 and in what order.

## Ordering

Batches are ordered by usefulness for someone moving to Germany for an Ausbildung: work and job, Ausbildung and school, housing, food and shopping, health, travel and appointments, official letters and forms, then the rarer thematic groups and finally the remaining general vocabulary in alphabetical order.
