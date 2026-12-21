#!/usr/bin/env node
/* check-no-prices.js
   Fails (exit 1) if any page offers something for money: a price on a
   Gumroad link or book pointer, Buy Me a Coffee, "pay what you want",
   "$0 minimum", "paid version" and similar.
   Rule (Michael, 2026-11-30): never show a price or cost for the books,
   guides, kits or apps. Updated 2026-12-20: never call them free either.
   Link text for a
   Gumroad book is "Get the book on Gumroad".
   Lesson content about money (revenue, unit_price, exam fees) is fine;
   this only looks at selling wording.
   Usage: node tools/check-no-prices.js [dir]   (default: repo root) */
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const SKIP_DIRS = new Set(['.git', 'node_modules', '99_Archive', 'archive', '_archive']);
const EXTS = new Set(['.html', '.htm', '.js', '.py']);
// Markdown: only READMEs (shown as pages on GitHub). Notes and changelogs record history.
const MD_OK = /^readme\.md$/i;
const SELF = path.resolve(__filename);

const RULES = [
  [/buymeacoffee|buy\s+me\s+a\s+coffee|ko-fi\.com/i, 'Buy Me a Coffee / donation link'],
  [/pay\s+what\s+you\s+want|\$0\s*min(imum)?/i, 'pay-what-you-want wording'],
  [/\bpaid\s+(version|tier|plan|pass|upgrade|book|guide|edition)\b/i, '"paid ..." wording'],
  [/\$\s?\d+(\.\d\d)?\s*(once|one[- ]time)\b/i, 'price with "once"'],
  // A dollar amount inside a Gumroad link, or in its link text.
  [/<a\b[^>]*gumroad[^>]*>[^<]*\$\s?\d/i, 'price in a Gumroad link'],
  // A dollar amount right before an arrow: "Book Title, $19 →"
  [/\$\s?\d+(\.\d\d)?\s*(&rarr;|→|&#8594;)\s*<\/a>/, 'price on a call-to-action'],
  // A price right after a link: "<a ...>The SQL Comment System</a> · $29"
  [/<\/a>\s*(·|&middot;|-|–|—|\(|,)?\s*\$\s?\d/i, 'price next to a link'],
  // Book/guide/kit names followed by a price: "SQL for Analysts, $19"
  [/\b(for Analysts|Playbook|Library|Pack|Bundle|Comment System|Analyst OS|Pass)\b[^<\n]{0,6},?\s*\$\s?\d/, 'price after a product name'],
  // "$19 on Gumroad", "Gumroad ($12)"
  [/gumroad[^<\n]{0,40}\$\s?\d|\$\s?\d+[^<\n]{0,40}gumroad/i, 'price near Gumroad'],
  // 2026-12-20: no "free" claims about Michael's own books, guides, kits or apps.
  [/download (the |it )?free|\bfree (guide|book|download|sql bundle|excel guide)\b|always free|free to use|free to start|free practice app|free learning resources/i, '"free" claim'],
];

// Lines that look like lesson SQL or data, not selling copy.
const IGNORE_LINE = /unit_price|\bSELECT\b|\bSUM\(|=SUM|=IF\(/i;

function walk(dir, out) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!SKIP_DIRS.has(ent.name)) walk(path.join(dir, ent.name), out);
    } else if (EXTS.has(path.extname(ent.name).toLowerCase()) || MD_OK.test(ent.name)) {
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

let problems = 0;
for (const file of walk(root, [])) {
  if (path.resolve(file) === SELF) continue;
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8');
  if (text.length > 2_000_000) continue; // data dumps
  text.split(/\r?\n/).forEach((line, i) => {
    if (IGNORE_LINE.test(line)) return;
    for (const [re, why] of RULES) {
      if (re.test(line)) {
        problems++;
        const m = line.match(re);
        const at = Math.max(0, m.index - 40);
        console.log(`${rel}:${i + 1}: ${why}: ...${line.slice(at, at + 140).trim()}...`);
        break;
      }
    }
  });
}

if (problems) {
  console.log(`\n${problems} price, money or "free" mention(s) found. Pages must not show prices or call Michael's work free.`);
  console.log('Use "Get the book on Gumroad" for Gumroad links.');
  process.exit(1);
}
console.log('No prices found.');
