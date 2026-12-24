# Working notes for Claude

## Planning notes stay private (Michael, 2026-12-24)

This repo is public, and GitHub Pages serves every file in it. Handoffs,
roadmaps, run logs and plans live in the private `playtest-tracker` repo under
`public-repo-notes/analyst-prep-kit/`. Write new ones there, never here.
CHANGELOG.md, README.md and this file stay.

## No prices, and no "free" claims (Michael, 2026-11-30; updated 2026-12-20)

Never show a price, cost, "$0 minimum", "pay what you want", "paid
version", Buy Me a Coffee or any other money wording for Michael's own
products. Since 2026-12-20, also never call his books, guides, kits, apps
or pages free (Michael: "remove all free language just to be safe"; the
Gumroad books are being redone to sell). Price wording was removed on
2026-11-20 and came back through old copy on rebuilt pages, so:

- Gumroad book links say "Get the book on Gumroad" with no amount.
- The tip line says "Help keep the lights on: tip the author on Gumroad if it helped."
- App footers say "Names and data are fictional. © 2026 Michael Nocito".
- Facts about other companies' products stay (Tableau Public is free, an
  exam's free retake), and so do words that aren't about price
  (free-text, Free Lab, free datasets).
- When you copy or rebuild a page, check its footer and book pointer for
  old price text before you commit.
- Run `node tools/check-no-prices.js` before every commit. CI runs it too
  (`.github/workflows/no-prices.yml`) and fails on any price.
- Money inside lesson content (revenue, unit_price, exam fees) is fine.

## Guide layout (Michael, 2026-12-12)

Guides should read straight through, like an article. Michael picked this
on the SQL comments merge ("C and update skills").

- Steps are open by default: `<details class="card step raised" id="..." open>`.
- About 10 steps per guide at most. Fold short related steps into one,
  with each folded part as `<h3 class="substep" id="old-step-id">` so old
  anchors still work.
- Every step ends with at least one knowledge check (`.check`), labeled
  "Knowledge check" or "Knowledge check 1 of 2".
- Each check ends with a link "Not sure? Review “<part title>”" back to the
  part of the step it tests.
- The dock button walks the reader in order: step 1, step 1's checks,
  step 2, and so on ("Start step 1", "Knowledge check · step 1",
  "Next: step 2"). It follows the reader when they scroll, and it never
  closes a step.
- Merging guides: move the retired guide to 99_Archive/guides/<slug>/ and
  leave a redirect stub that points to the matching part of the merged
  guide (for example `../sql-comments/#teach`).
- Review-pass pattern (Michael picked A, 2026-12-13): steps 2 and on open with one link-back line (`<p class="linkback">`) that ties the step to the one before.
- Knowledge check options are of similar length, so the right answer never stands out as the longest. Write for business generalists ("a new teammate", not "a new analyst") and define a term like "schema" the first time it appears.
- A step's number turns into a gray check once all its checks are answered right (in-page only, nothing saved).
- No new guide animations (Michael, 2026-12-13, "B"): keep the one on SQL joins, build no more.
- Result tables fit their content (`width:auto`), so a small query result looks small, not stretched across the page.
- Desktop layout (Michael, 2026-12-19/20, straight to live): every explain-first guide carries the guide-desktop block (top bar, deep color title panel, sticky contents rail). After building or merging a guide, run `python3 tools/guide-desktop/apply.py guides/<slug>/index.html`. See tools/guide-desktop/README.md.
- After the last check, a "That was enough for today" panel shows checks right on the first try and steps done, with "Keep going" (the kit) and "Stop here" (Guides). It is announced in a status region and has no motion under reduced motion.

## Soft modern look (Michael, 2026-12-20, straight to live)

Every live page carries the soft modern block (Figtree type, flat borders,
plain background, Aqua default, color picker closed until tapped, no
"New here?" tip, press sparkle). After building, merging or rebuilding a
page, run `python3 tools/soft-modern/apply.py <page>.html` (after
guide-desktop for guides). Visible text never says "analyst"; the
/analyst-prep-kit/ path stays. Michael's job title "Implementation
Analyst" stays where it names him.

## No people drawings (Michael, 2026-12-24)

He found the old art pack too cartoonish and picked 3D objects in its place.
Use `pic(mood, size)`: a laptop on the story card, a check mark on a right
answer, a light bulb on a miss, a trophy at the end. Art is Fluent Emoji 3D by
Microsoft (MIT): credit it in About and keep the license text with it (`assets/art/LICENSE_fluent-emoji.txt`).
Character names stay in the story text.
