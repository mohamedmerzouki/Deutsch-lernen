# Review notes: scenario packs B1

Things I decided rather than guessed, plus anything a German speaker should look at
before this goes live. Nothing here blocks wiring the folder in.

## Worth a decision

1. **Germany or Austria?** The German is standard German with German vocabulary
   throughout. Where Germany and Austria differ, I used the German form:
   `AOK` (Austria: ÖGK), `Krankmeldung` (Austria: Krankenstandsbestätigung),
   `Brötchen` (Austria: Semmel), `Jänner` not used. If a good share of the audience
   trains in Austria, the doctor pack is the one to duplicate with Austrian terms.
2. **"Abitur" for a Moroccan baccalauréat.** In pack 1 the applicant says
   `Ich habe das Abitur`. Moroccans often say this in interviews, but the formal
   equivalence depends on anabin recognition. If you prefer to be precise, change it
   to `Ich habe das Baccalauréat, das ist vergleichbar mit dem Abitur`. Your call;
   I left the shorter, natural version.
3. **Two exercises accept a second correct variant.** `ar-07` (weil) also works with
   `denn` if the word order changes; the Arabic explanation says so. `ho-09`
   (um ... zu) also works with `damit` when the subject stays the same. If the grader
   is strict, it will mark a defensible answer wrong. Recommendation: accept the
   variant the explanation names.
4. **Masculine job titles.** Pack 1 says `Ausbildung zum Koch`. If you want neutral
   wording, it becomes `Ausbildung zum Koch (m/w/d)` or `Koch/Köchin`. I kept the
   simple form because it is what appears in real job ads most often.

## Illustrative details, not real facts

Prices, dates, times, gate numbers, room numbers and names are invented for the
dialogues: 89 Euro per night, Gate B12, room 304, 38,5 Grad, Hotel Sonnenhof,
Frau Sahin, Frau Dr. Weber. Do not treat them as current prices or real places.
`Hotel Sonnenhof` appears in packs 1 and 2 on purpose, so the interview and the
check-in feel like the same story.

## Format choices

5. **JSON plus a generated `.js` loader.** The JSON files are the source of truth;
   `scenarios-b1-data.js` is generated from them so wiring can be a single script tag
   and the app keeps working offline through the service worker. If you would rather
   ship only `.js` data files, delete the JSON and keep the generated file.
6. **No audio.** The dialogues have no audio ids. If you want spoken lines, the
   existing audio pipeline needs a pass over these files.
7. **`skill` field** is `grammar` or `vocabulary` only. Reading, listening, speaking
   and writing are not tagged, because these exercises do not test those skills yet.
   The dashboard will need its own mapping for those four.

## Not verified

8. No native German speaker has read these files. I checked structure, grammar
   patterns and answers by script (every multiple choice answer sits in its options
   and matches `answer_index`, every gap has exactly one `___`), but a proofread by a
   German speaker is still worth it before learners see the content.
9. The Arabic is Modern Standard Arabic written to be easy to read, with
   `الأوسبيلدونغ` kept as a loan word because your audience uses it. If you prefer
   pure Arabic, replace it with `التكوين المهني`.
