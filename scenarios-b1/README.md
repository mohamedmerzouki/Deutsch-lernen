# Scenario packs B1 (data only)

Real-life situation content for the Deutsch-lernen app: a learner reads a natural
dialogue, learns the key phrases, then does exercises where every answer comes with
the rule behind it and a second example.

**This folder is data only.** No existing app file is touched and nothing is wired
into the UI yet. Wiring is a separate task; everything needed for it is below.

## Files

| File | Contents |
| --- | --- |
| `index.json` | Manifest: pack list, titles, counts. Safe to load on its own. |
| `01-vorstellungsgespraech.json` | Job interview, including the Ausbildung angle |
| `02-hotelreservierung.json` | Booking a hotel room and checking in |
| `03-arztbesuch.json` | At the doctor |
| `04-flughafen.json` | At the airport |
| `05-alltag-kontakt.json` | Neighbours, appointments, phone calls, small talk |
| `scenarios-b1-data.js` | Generated loader: `window.SCENARIO_PACKS_B1` holds all five packs |
| `REVIEW.md` | Open questions and anything that was not certain |

## Pack object

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable pack id, equals the file name without `.json` |
| `order` | number | Display order, 1 to 5 |
| `level` | string | Always `"B1"` for now |
| `title` | `{de, ar}` | Pack title |
| `goal` | `{de, ar}` | One line: what the learner can do after the pack |
| `setting` | `{de, ar}` | Where the situation takes place |
| `roles` | array | `{key, de, ar}`. `key` is what `dialogue[].speaker` points to |
| `dialogue` | array | Turns: `{speaker, de, ar}` |
| `phrases` | array | `{de, ar}` plus an optional `note_ar`. Key phrases to memorise before the exercises |
| `exercises` | array | See below |

Every pack has 14 dialogue turns, 18 to 20 phrases, and 13 to 14 exercises.

## Exercise objects

Both types share these fields:

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable id, `<pack prefix>-NN`, e.g. `vg-07` |
| `type` | string | `"multiple_choice"` or `"gap_fill"` |
| `skill` | string | `"grammar"` or `"vocabulary"`. For the progress dashboard |
| `answer` | string | The correct answer, exactly as it should appear in the gap |
| `alt_answers` | string[] | Other answers the grader must accept. Empty when there is none |
| `explanation_ar` | string | Arabic: why this answer is right and which rule it follows |
| `rule` | string | Short German label of the rule, e.g. `sich bewerben um + Akkusativ` |
| `example` | `{de, ar}` | A second sentence that shows the same rule |

`multiple_choice` adds:

| Field | Type | Meaning |
| --- | --- | --- |
| `question` | `{de, ar}` | The sentence with one `___` gap, plus its Arabic meaning |
| `options` | string[] | Three or four options |
| `answer_index` | number | 0-based index of the right option. Always equals `options.indexOf(answer)` |

`gap_fill` adds:

| Field | Type | Meaning |
| --- | --- | --- |
| `sentence` | `{de, ar}` | The sentence with exactly one `___` gap, plus its Arabic meaning |

For `gap_fill`, put the answer where the `___` is. Where the hint in brackets shows
an infinitive, e.g. `___ (bestehen)`, the learner has to supply the inflected or
participle form: `bestanden`.

Grade a typed answer against `answer` plus every entry in `alt_answers`, trimmed and
case-insensitive. Five exercises carry alternatives, for example `ar-10` accepts
`Krankmeldung`, `Krankschreibung` or `Arbeitsunfähigkeitsbescheinigung`, and `ho-14`
accepts `liegt`, `ist` or `befindet sich`. `alt_answers` is always present, so the
grader does not need a fallback.

`phrases[].note_ar` is optional. It appears where a phrase needs a warning, for
example the pack 1 note explaining why `vergleichbar mit dem Abitur` is the safe way
to describe a Moroccan baccalauréat.

## Conventions

- German is standard German as used in Germany (no dialect, no Austrian variants).
- Arabic is simple Modern Standard Arabic, not academic. The audience speaks Moroccan
  Darija, so the Arabic stays close to everyday reading.
- Bilingual text is always an object `{de, ar}`. Arabic-only explanation fields end
  in `_ar`.
- The gap token is exactly three underscores: `___`.
- `answer_index` is 0-based.
- Exercise ids never change, so review state can be stored against them.

## Wiring it in

Either of these works, no build step:

1. Load the generated file before the app code, then read `window.SCENARIO_PACKS_B1`
   (same pattern as `exam-words-data.js`):

   ```html
   <script src="scenarios-b1/scenarios-b1-data.js"></script>
   ```

2. Fetch the JSON you need, for example `scenarios-b1/index.json` first and then the
   single pack file the learner picked.

If you edit a pack JSON, regenerate the loader so the two stay in step:

```bash
node -e "const fs=require('fs');const d='scenarios-b1';const p=fs.readdirSync(d).filter(f=>/^\d\d-.*\.json$/.test(f)).sort().map(f=>JSON.parse(fs.readFileSync(d+'/'+f,'utf8')));fs.writeFileSync(d+'/scenarios-b1-data.js',\"'use strict';\nwindow.SCENARIO_PACKS_B1 = \"+JSON.stringify(p,null,2)+';\n')"
```

Nothing else in the repo reads this folder yet, so adding it cannot break the
current app.
