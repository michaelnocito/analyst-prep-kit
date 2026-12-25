#!/usr/bin/env python3
"""check.py v01 (2026-12-25): find guide pages that would be hard to read on a phone.

Usage: python3 tools/guide-desktop/check.py [guides/<slug>/index.html ...]   (default: every live guide)
Lists code lines over 47 characters (what fits a 500px phone window), bars drawn longer than their value,
and a header with two Guides pills. Excel formulas, shell commands, output and plain text wrap by themselves
at any width, so they are counted but not listed as problems.
"""
import glob, html, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FIT = 47
CODE = re.compile(r'(?m)^\s*(SELECT|WITH|INSERT|CREATE|UPDATE|DELETE|FROM|import |from \w+ import|VAR |RETURN|CALCULATE|SUMX|DIVIDE)\b')
files = sys.argv[1:] or sorted(f for f in glob.glob(os.path.join(ROOT, 'guides/*/index.html'))
                               if not re.search(r'http-equiv="?refresh', open(f, encoding='utf-8').read()))
bad = wraps = 0
for f in files:
    s = open(f, encoding='utf-8').read()
    m = s[s.index('<main'):s.index('</main>')]
    name = os.path.basename(os.path.dirname(f))
    for x in re.finditer(r'<pre([^>]*)><code>(.*?)</code></pre>', m, re.S):
        text = html.unescape(x.group(2))
        for line in text.split('\n'):
            if len(line) <= FIT:
                continue
            if x.group(1) or not CODE.search(text) or re.match(r'\s*(=|\\|csv_text|MATCH\()', line) or ',' in line and re.match(r'\d{4},', line):
                wraps += 1
                continue
            bad += 1
            print(f'{name}: {len(line)} characters: {line.strip()[:90]}')
    for x in re.finditer(r'<i(?: class="on")? style="(width:[^"]*)">([^<]*)</i>', m):
        if 'min-width' in x.group(1) or (x.group(1).startswith('width:0') and x.group(2)):
            bad += 1
            print(f'{name}: bar not true to its value: {x.group(1)} "{x.group(2)}"')
    if re.search(r'<a class="hdlink deskonly" href="\.\./">', s):
        bad += 1
        print(f'{name}: second Guides pill in the header')
print(f'{len(files)} guides, {bad} problems, {wraps} long lines that wrap by themselves')
sys.exit(1 if bad else 0)
