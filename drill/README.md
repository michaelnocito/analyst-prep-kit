# SQL Drill

Live: https://michaelnocito.github.io/analyst-prep-kit/drill/ · Version 2.4.0 (2026-12-24) · Candy shell (design N)

## Question

Can a learner write a working query from a business question, one new idea at a time? Each drill is the query from the drill before plus one new thing. The page opens straight on the next drill with the cursor in the query box (2.1, Michael: "this was a jump in code"). The learner types it, with "Stuck? Build it with blocks" one tap away, and it is checked on the rows it returns. A miss keeps the drill open: half the query first, the whole query second; finishing after the whole query moves on without marking the drill done. The last right query carries into the next drill.

The idea sits in a line or two above every question (2.4). Show hint holds the shape of the query and the guide link. The screen also states everything a drill is graded on: the rows to use (`keep`), the labels (in `q`), and the decimals and the sort, which `readRules()` reads off the drill's own `sql`.

After any miss, the help also asks "Could you say what went wrong in one sentence?" (2.2). Yes, Not yet (which shows one way to see it, by comparing the moves in the learner's query with one that works) and just typing on are all fine. Nothing is logged.

**Keep going mode** (2.2, `?ladder=mix`): mixed questions with no end, no score and no count, so the practice is choosing the right move. The way in is one small link beside the step bar, and on the track-done screen. The first few questions use one table; then everything mixes. The same move never comes twice in a row. The move is named only after the query is finished.

## Source

- Content: the ladder files. `drills.js` (Country gems) and `ladders/*.js` hold `LADDER` (name, blurb, grain, drills). Each drill has `adds`, `q`, `why` (the idea, shown above the question, so it must not give the answer away), `guide`, `header`, `sql`, `pre`, `rows`, and where needed `keep` (rules carried over from earlier drills) and `after` (what the result shows, on the Match line).
- Keep going mode: `ladders/mix.js`, 39 kinds of question in 109 versions, over the Customer migration tables. Its own rules are in the file header. Grading there is looser than in the tracks: column names, text case and rounding past two decimals don't matter, and order is checked only where the question asks for it.
- Data: `data.js` (music gems), `ladders/*-data.js` (telco, Steam, migration, healthcare). Generated files; rerun the exporter or `ladders/build_migration_data.py`, never hand edit.
- Engine: sql.js 1.10.2 (SQLite) from cdnjs.
- Art: 3D objects (Fluent Emoji 3D by Microsoft, MIT), inlined: one object per track in the track list and on the next-track card, and a trophy at the end.

## Rebuild

There is no build step. `index.html` is the whole app. Blocks tiles, decoys, Fill blanks and the key strip are built in the browser from each drill's `sql` when the drill opens, so a new drill needs no extra fields.

To add a mixed question: add an entry to `pool` in `ladders/mix.js` with at least one wrong query in `slips`, then run `mix_test.js`.

To add a track: add its two files to `TRACKS` in `index.html` with the right `n`, then run the tests.

Tests (Playwright and `sql.js` from npm; set `CHROMIUM_PATH` if Playwright has no browser of its own):

```
cd drill/tests
node serve.js &            # serves the repo on http://localhost:8765
node items_test.js         # every drill: tiles pass, decoys miss, blanks break on a wrong word, typed answer passes
node mix_test.js           # Keep going mode: every version of every question, wrong queries miss, other right queries pass, picker
node ui_test.js            # screens, saving, the miss help, 45 mixed questions in a row, phone and PC sizes, access checks (needs axe-core)
node ui_test.js say        # planted bugs; each run must show failures: say, endless, save, lenient, link
SHOTS=/tmp node shots_run.js   # screenshots: phone light, dark, Matrix, Black; 1040, 1366, 1920
```

## Tables

Saved in `localStorage` key `sqlDrill.v1` (synced with sign-in through `assets/apk-cloud.js`). My data shows these as SQL tables.

| Table | Columns |
|---|---|
| tracks | track_id, track_name, drill_count |
| attempts | attempt_id, track_id, drill_number, attempted_at, attempt_number, is_correct, is_answer_shown, answer_mode, time_spent_seconds |
| drill_results | result_id, track_id, drill_number, finished_at, attempt_count, is_first_try, time_spent_seconds |

Other keys: `apk-sql-drill-ladder` (open track), `apk-sql-drill-rung-<track>` (last drill opened), both kept from v1; `apk-sql-drill-carry-<track>` (2.1: the last right query, carried into the next drill, not synced); `apk-sql-drill-mix` (2.2: which mixed questions came up lately, not synced). Keep going mode saves nothing in `sqlDrill.v1`. Shared Candy keys: `candy.theme.v1`, `candy.hint.v1` (not synced). 2.1 no longer reads `candy.answer.v1` or the break timer keys.

Tracks: Country gems 13, GROUP BY and HAVING 12, Customer migration 13, Telco churn 12, Steam hidden gems 13, Patient records 6. Total 69.

## Known issues

- Grading compares values, column names and sort order. Rows that tie on the sort columns may come back in any order (2.4). Five drills still pass with their ORDER BY line removed because the rows already come back in that order: Customer migration 11, Telco churn 7 to 10. Fix needs hidden variant rows or a reworded drill.
- Four drills have one decoy instead of two (Customer migration 12, Telco churn 4, Steam 4, Patient records 1). They are very short queries or one long merged line.
- Harmless decoy spots (the decoy passes if placed somewhere other than its own spot): Country gems 5 and 6, GROUP BY 4 and 5, Telco churn 8, Steam 3 and 9. Result grading allows them.
- Switching tracks reloads the page (each track file declares the same global names).
- All drills are open; nothing is locked. The hero always points at the first drill not yet done in the open track.
- Old v1 page archived at `99_Archive/drill-desktop_v1.html`.
- Deferred checks for Mike: phone and PC parity on the live page; save on PC and see it on iPhone after sign-in; long Blocks items on a real iPhone (Customer migration 11, Country gems 5).
