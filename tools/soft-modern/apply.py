#!/usr/bin/env python3
"""Apply the soft modern look (2026-12-20) to Skill by Skill pages, in place.
Usage: python3 tools/soft-modern/apply.py PAGE.html [PAGE.html ...]
Idempotent: a page that already has the block is refreshed, not doubled.
Changes: Figtree font link, Aqua default color, color picker closed by default,
first-visit color tip removed, look CSS before </style>, press sparkle before </body>."""
import re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(here, 'soft-modern.css'), encoding='utf-8').read().strip()
JS = open(os.path.join(here, 'soft-modern.js'), encoding='utf-8').read().strip()
C0, C1 = '/* soft-modern:start */', '/* soft-modern:end */'
J0, J1 = '<!-- soft-modern-js:start -->', '<!-- soft-modern-js:end -->'
FONT = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Cousine:wght@400;700&display=swap'
BLUE = '--fa:#94b8f5;--fb:#3f7be0;--fc:#2a5fc0;--fink:#fff;--fsoft:#e3ecfc;--fdeep:#1d4590'
AQUA = '--fa:#6fd3ee;--fb:#1aa3c7;--fc:#0f86a8;--fink:#fff;--fsoft:#dff3fa;--fdeep:#0a5f78'

def apply(p):
    s = open(p, encoding='utf-8').read()
    if 'http-equiv="refresh"' in s or '</style>' not in s:
        return 'skip'
    o = s
    s = re.sub(r'https://fonts\.googleapis\.com/css2\?family=Varela\+Round[^"\']*', FONT, s)
    s = s.replace(BLUE, AQUA)
    s = s.replace("?t.flavor:'blueberry'", "?t.flavor:'aqua'")
    s = re.sub(r'(id="pal"[^>]*?)aria-expanded="true"', r'\1aria-expanded="false"', s)
    s = re.sub(r'<div class="palette" id="palette"(?![^>]*\bhidden\b)([^>]*)>', r'<div class="palette" id="palette"\1 hidden>', s)
    s = re.sub(r'<div class="palhint" id="palhint"[\s\S]*?</div>', '', s, count=1)
    s = re.sub(re.escape(C0) + r'[\s\S]*?' + re.escape(C1) + r'\n?', '', s)
    end = s.find('</head>') if '</head>' in s else len(s)
    i = s.rfind('</style>', 0, end)
    while i > 0 and s.rfind('<noscript', 0, i) > s.rfind('</noscript>', 0, i):
        i = s.rfind('</style>', 0, s.rfind('<noscript', 0, i))
    s = s[:i] + C0 + '\n' + CSS + '\n' + C1 + '\n' + s[i:]
    s = re.sub(re.escape(J0) + r'[\s\S]*?' + re.escape(J1) + r'\n?', '', s)
    j = s.rfind('</body>')
    if j > 0:
        s = s[:j] + J0 + '<script>\n' + JS + '\n</script>' + J1 + '\n' + s[j:]
    if s != o:
        open(p, 'w', encoding='utf-8').write(s)
        return 'ok'
    return 'same'

if __name__ == '__main__':
    from collections import Counter
    c = Counter(apply(p) for p in sys.argv[1:])
    print(dict(c))
