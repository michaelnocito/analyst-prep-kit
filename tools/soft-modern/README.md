# Soft modern look (2026-12-20, v03 2026-12-24)

The homepage look (michaelnocito.github.io v4.8) for every Skill by Skill page.

    python3 tools/soft-modern/apply.py PAGE.html [PAGE.html ...]

Safe to run again: the block between `/* soft-modern:start */` and
`/* soft-modern:end */` is replaced, not doubled. Redirect stubs are skipped.
Edit `soft-modern.css` or `soft-modern.js`, then rerun on every live page.

v03 adds one heading weight, flat question bars and three picture classes:
`.pic-bars` (horizontal bars), `.pic-pair` (two pictures side by side) and
`.pic-sheet` (a few spreadsheet cells, `.on` for the colored ones).
