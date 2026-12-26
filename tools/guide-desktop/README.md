# Guide desktop layout (v03, 2026-12-25)

Desktop layout for the explain-first guides (1024px and wider), plus the reading fixes both widths share: code that wraps, answers that stay in one flow, tables that fit, dates that never split, and bars true to their value.

- `guide-desktop.css`: top bar (back pill, brand, color strip, kit pill), deep color title panel, sticky contents rail on the left, reading column on the right.
- `guide-desktop.js`: the rail button repeats the dock button (the dock is hidden on PC), the rail marks the section being read, and the kit pill follows the guide's footer link. It adds the rail button itself if a rebuild dropped it.
- `apply.py`: puts both into a guide and wraps the header row, color strip and color tip in `<header class="mast">`. Safe to run again.

## New or merged guides
A guide built by copying a live explain-first guide already carries this block. After any build or merge, run:

    python3 tools/guide-desktop/apply.py guides/<slug>/index.html

It also fixes the step walk in copies made from older templates (the walk counted every check on the page as part of each section).

## Writing code and pictures for a guide (v02)
- Keep SQL and Python lines at 47 characters or fewer and put comments on their own line above. Keep an Excel formula on ONE line: it wraps by itself, and a pasted line break would split it over two cells.
- `<pre class="fx">`: Excel labels and formulas. A line that doesn't start with `=` shows as a small label.
- `<pre class="say">`: plain text to read or send (an email, menu steps), in the reading font.
- Bars: a value too long for its bar goes beside it, `<div class="barout"><i style="width:12%"></i><b>0.10</b></div>`. For 0, leave the `<i>` out. Never add a min-width.
- `python3 tools/guide-desktop/check.py` lists long code lines, untrue bars and a doubled Guides pill.
