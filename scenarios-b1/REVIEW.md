# Review notes: scenario packs B1

Decisions made rather than guessed, what the German correctness pass changed, and
what is still open. Nothing here blocks wiring the folder in.

## Decisions

1. **Germany, not Austria.** The German is standard German with German vocabulary
   throughout: `AOK` (Austria: ÖGK), `Krankmeldung` (Austria: Krankenstandsbestätigung),
   `Brötchen` (Austria: Semmel), `Jänner` not used. If a good share of the audience
   trains in Austria, the doctor pack is the one to duplicate with Austrian terms.
2. **Baccalauréat, not Abitur.** Pack 1 now says `Ich habe das Baccalauréat, das ist
   vergleichbar mit dem Abitur`, and the phrase carries an Arabic `note_ar` warning
   against claiming the Abitur outright, because an employer can check equivalence in
   anabin and a false claim would cost the applicant credibility.
3. **Masculine job titles.** Pack 1 says `Ausbildung zum Koch`. Change to
   `Koch (m/w/d)` or `Koch/Köchin` if you prefer neutral wording.

## Accepted alternatives, now machine-readable

Every exercise carries `alt_answers` (empty where there is none). The grader compares
the typed answer against `answer` plus `alt_answers`, trimmed and case-insensitive.

- `ar-07` also accepts `da`. `denn` is not accepted: it is correct German but needs
  the verb in second position, so dropping it into this gap would teach a wrong word
  order. The Arabic explanation says so.
- `ar-09` also accepts `muss`.
- `ar-10` also accepts `Krankschreibung` and `Arbeitsunfähigkeitsbescheinigung`.
- `ho-02` also accepts `enthalten`.
- `ho-14` also accepts `ist` and `befindet sich`.
- `ho-09` has no alternative. `damit` is a distractor there because it needs a full
  clause, so in that sentence only `um` is correct.

## German correctness pass

Read line by line for case after prepositions, article and gender agreement, verb
position in subordinate clauses, tense consistency inside each dialogue, and register.
What was already right: all prepositional case after `um`, `für`, `auf`, `über`,
`gegen`, `mit`, `bei`, `seit`, `nach`, `von`; every article and gender in the
dialogues; verb-final order in all `weil`, `dass`, `wenn`, `bevor` clauses; the
present plus Perfekt mix inside each dialogue. Register is deliberately different per
pack: full formal sentences in the interview, service formulas at the hotel,
short transactional turns at the airport, medical and direct at the doctor, and
lighter `Hallo`/`Tschüss` phrasing with the neighbour while still using `Sie`.

What changed:

- Pack 1: the Abitur line, in both the dialogue and the phrase list, plus the Arabic
  note (see decision 2). `vg-11` lost the `wenn` distractor, because `Ich hoffe, wenn
  ...` is defensible for a learner, and gained `wer`.
- Pack 2: `am Samstag` became `am Abreisetag` in the checkout question, since the
  weekday did not follow from the dates given in the dialogue. `ho-07` lost the `per`
  distractor, because `per Karte bezahlen` is also correct German.
- Pack 3: `Frau Doktor` became `Frau Doktor Weber`. `ar-06` lost the `wird`
  distractor, because `Mir wird schlecht` is correct German too. The example sentence
  `bei dem Regen` became `im Regen`.
- Pack 4: `fl-03` lost `dürfte` (correct with `sie`), `fl-05` lost `ab`
  (`ab Gate B12` is correct), `fl-09` lost `gekommen` (colloquially correct). The
  phrase `Von welchem Gate fliegt der Flug?` became `Von welchem Gate geht der Flug?`,
  which is what people actually say.
- Pack 5: `al-03` lost the `ist` distractor (`Um wie viel Uhr ist es los?` is
  colloquial but possible), and `al-14` uses `Konnte` instead of `Konnten`, so the
  wrong option is wrong on form and not only on tense.
- Rule labels are German only. One label had Arabic in it (`verschieben = تأجيل`) and
  is now `Wortschatz: den Termin verschieben`.

## Format choices

4. **JSON plus a generated `.js` loader.** The JSON files are the source of truth;
   `scenarios-b1-data.js` is generated from them so wiring can be a single script tag
   and the app keeps working offline through the service worker. If you would rather
   ship only `.js` data files, delete the JSON and keep the generated file.
5. **No audio.** The dialogues have no audio ids. If you want spoken lines, the
   existing audio pipeline needs a pass over these files.
6. **`skill` field** is `grammar` or `vocabulary` only. Reading, listening, speaking
   and writing are not tagged, because these exercises do not test those skills. The
   app side owns that mapping.

## Not verified

7. The correctness pass above is my own reading, not a native speaker's. Structure and
   answers are script-checked (every multiple choice answer sits in its options and
   matches `answer_index`, every gap has exactly one `___`, no `alt_answers` entry
   duplicates the answer). A German proofread before learners see the content is still
   worth doing.
8. The Arabic is Modern Standard Arabic written to be easy to read, with
   `الأوسبيلدونغ` kept as a loan word because your audience uses it. Replace it with
   `التكوين المهني` if you prefer pure Arabic.
