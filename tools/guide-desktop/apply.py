#!/usr/bin/env python3
"""apply.py v04 (2026-12-26; v01 2026-12-20): add the desktop layout and the reading fixes to an explain-first guide.

Usage: python3 tools/guide-desktop/apply.py guides/<slug>/index.html [...]
Safe to run again: it replaces the block between the guide-desktop markers.
What it does:
- wraps the header row, color strip and color tip in <header class="mast">
- adds a desktop-only pill to the guide's kit (from the guidefoot link)
- adds a desktop-only rail button inside #contents that repeats the dock button
- inlines guide-desktop.css (after the last <style>) and guide-desktop.js (before </body>)
- keeps the soft-modern block, which tools/soft-modern/apply.py puts inside the same <style>
"""
import re, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, 'guide-desktop.css'), encoding='utf-8').read().strip()
JS = open(os.path.join(HERE, 'guide-desktop.js'), encoding='utf-8').read().strip()
CSS_BLOCK = '<style id="guide-desktop">\n' + CSS + '\n</style>'
JS_BLOCK = '<script id="guide-desktop-js">\n' + JS + '\n</script>'

def apply(path):
    s = open(path, encoding='utf-8').read()
    # 1. header
    if '<header class="mast">' not in s:
        m = re.search(r'<header class="top">(.*?)</header>\n?(<div class="palette" id="palette"[^>]*></div>)\n?(<div class="palhint".*?</div>)', s, re.S)
        if not m:
            raise SystemExit(path + ': header pattern not found')
        top, pal, hint = m.groups()
        kit = re.search(r'<div class="guidefoot"><p><a href="[^"]*">[^<]*</a> · <a href="([^"]+)">([^<]+)</a>', s)
        kit = kit if kit and kit.group(1) != '../' else None  # no second Guides pill
        kitlink = f'<a class="hdlink deskonly" href="{kit.group(1)}">{kit.group(2)}</a>' if kit else ''
        s = s[:m.start()] + f'<header class="mast"><div class="top">{top}{kitlink}</div>\n{pal}\n{hint}</header>' + s[m.end():]
    s = re.sub(r'<a class="hdlink deskonly" href="\.\./">[^<]*</a>', '', s)
    # 2. rail button
    if 'class="go railgo' not in s:
        i = s.index('id="contents"')
        j = s.index('</ol>', i) + len('</ol>')
        s = s[:j] + '<button class="go railgo deskonly" type="button">Start section 1</button>' + s[j:]
    # 3. fix the step walk: $$ takes one argument, so count each section's own checks
    s = s.replace("$$('.check',s)", "[...s.querySelectorAll('.check')]")
    # 4. css + js (the soft-modern block lives inside this <style>: carry it over untouched)
    sm = re.search(r'/\* soft-modern:start \*/.*?/\* soft-modern:end \*/\n?', s, re.S)
    inside = sm and 'id="guide-desktop"' in s and s.index('<style id="guide-desktop">') < sm.start()
    block = CSS_BLOCK.replace('\n</style>', '\n' + sm.group(0) + '</style>') if inside else CSS_BLOCK
    s = re.sub(r'\n?<style id="guide-desktop">.*?</style>', '', s, flags=re.S)
    k = s.rindex('</style>', 0, s.index('</head>')) + len('</style>')
    s = s[:k] + '\n' + block + s[k:]
    old_js = re.search(r'<script id="guide-desktop-js">.*?</script>', s, re.S)
    if old_js:  # keep its place, so a run changes only what changed
        s = s[:old_js.start()] + JS_BLOCK + s[old_js.end():]
    else:
        k = s.rindex('</body>')
        s = s[:k] + JS_BLOCK + '\n' + s[k:]
    open(path, 'w', encoding='utf-8').write(s)
    print('ok', path)

for p in sys.argv[1:]:
    apply(p)
