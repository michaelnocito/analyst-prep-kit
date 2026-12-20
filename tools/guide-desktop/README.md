# Guide desktop layout (v01, 2026-12-20)

Desktop layout for the explain-first guides (1024px and wider). Phones keep the 560px column exactly as before.

- `guide-desktop.css`: top bar (back pill, brand, color strip, kit pill), deep color title panel, sticky contents rail on the left, reading column on the right.
- `guide-desktop.js`: the rail button repeats the dock button (the dock is hidden on PC), the rail marks the section being read, and the kit pill follows the guide's footer link. It adds the rail button itself if a rebuild dropped it.
- `apply.py`: puts both into a guide and wraps the header row, color strip and color tip in `<header class="mast">`. Safe to run again.

## New or merged guides
A guide built by copying a live explain-first guide already carries this block. After any build or merge, run:

    python3 tools/guide-desktop/apply.py guides/<slug>/index.html

It also fixes the step walk in copies made from older templates (the walk counted every check on the page as part of each section).
