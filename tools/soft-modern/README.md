# Soft modern look (2026-12-20)

The homepage look (michaelnocito.github.io v4.8) for every Skill by Skill page.

    python3 tools/soft-modern/apply.py PAGE.html [PAGE.html ...]

Safe to run again: the block between `/* soft-modern:start */` and
`/* soft-modern:end */` is replaced, not doubled. Redirect stubs are skipped.
Edit `soft-modern.css` or `soft-modern.js`, then rerun on every live page.
