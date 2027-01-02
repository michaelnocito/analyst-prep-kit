# Page pieces (v03, 2027-01-01)

Six pieces from the redone guides, ready to copy into any page.

- `index.html` shows all six. Each one sits between numbered comments.
- `page-pieces.css` holds their styles. It uses the color tokens every Skill by Skill page already has. Copy the parts you need into the page's own style block, after the older styles.

| Piece | Where it goes | What changes on each page |
|---|---|---|
| 1. Opening | Top of the page | The title, the reader's problem in one sentence, the good news in one or two, and a small picture of the result |
| 2. Wellness ad | Between two sections, after the first useful result or where the reader has to wait | The line under "Neck or wrist tension?", so it fits what the reader is doing |
| 3. Product ad | Right after the part it continues | One product, one or two sentences that start from what the reader just did |
| 4. Product list | Near the end | Two or three products that fit the reader, each with who it helps |
| 5. Fold-out | Under the main steps | A plain statement as its label, never a question |
| 6. Kit pointer | Right after something the reader can practice in a kit | The kit that leads (Excel or SQL), a line that starts from what the reader just did, the lesson it opens, and one line for the other kit |
| 7. Helper screenshot (`helper-screenshot.html`) | Inside a step that uses a menu, tab, button or box | The whole window from the real app, with a ring the page draws on top, alt text, and one line if the button is named or placed differently somewhere |

## Rules

- Ads sit in the page and scroll with it. They never float, cover anything, or need closing.
- At most one wellness ad, one kit pointer and one product ad before the end of a page, with a full section between any two.
- Small pictures in the ad tiles only. Nothing sits at the start of a row.
- Links name the product and the store. Keep the `utm` tags and the `gumroad_click`, `wellness_click` and `kit_click` events, and change `kit`, `utm_campaign` and `placement` to match the page.
- Wellness tiles need the small script that counts `[data-well]` taps. Copy it from the guide.
- Check every product link on the live store before using it.
