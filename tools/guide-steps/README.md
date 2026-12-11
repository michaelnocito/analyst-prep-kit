# Guide step animations ("Watch it work")

Plan: Project Center, `2026-12_Guide-Animations/2026-12-08_Guide-Animations-Plan_v01.md`.

## Files
- `assets/guide-steps.js` is the one shared player. Guides load it with
  `<script src="../../assets/guide-steps.js?v=VERSION" defer></script>`.
- `tools/guide-steps/<guide>.json` is the spec for one guide: which step,
  which code box, the grids and the frames.
- `tools/guide-steps/build.py` turns a spec into the JSON blocks on the page.
- `tools/guide-steps/test.js` checks a page in jsdom (`npm i --no-save jsdom`).

## Add an animation to a SQL guide
1. Copy `sql-joins.json` to `<guide>.json`. Put the guide's practice-data SQL in `setup`.
2. Per step: `codebox` (0 = first code box in the step), `grids` (`"sql": "@code"`
   runs that code box) and `frames`.
3. `python3 tools/guide-steps/build.py tools/guide-steps/<guide>.json`
4. `node tools/guide-steps/test.js guides/<guide>/index.html`
5. `python3 tools/guide-steps/build.py tools/guide-steps/<guide>.json --check` must say ok.

Captions and chips use `{rows:NAME}` and `{cell:NAME:R:C}` so every number
comes from SQLite. Backticks in a caption show as code.

## Frame format (same keys as the Excel Sprint walkthrough, v1.20.0)
- `cap` caption, `chip` short result, `final` last step.
- `f` the code; `fx` lights up `[from, to]` pieces of it.
- `grids` hold `grid` arrays with the header as row 1, as in the Sprint's `SHEET`.
  Add `"coords": true` for an Excel sheet (column letters and row numbers).
- `hl` highlights: `{t: grid, rows | cols | rg: {r1,c1,r2,c2}, cls}`.
  Classes: `wr` being read, `wh` kept or matched, `wm` dropped or wrong, `wa` new in the result.
- Guide-only keys: `show` (which grids are visible) and `upto` (how many data rows of a grid are shown).

Excel guides use the same format with one `coords` grid; their frames are
written by hand (the Sprint's `XL.walk` can be reused later).
