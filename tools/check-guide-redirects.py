#!/usr/bin/env python3
"""Check that guide redirect stubs and the links to them are clean.

Checks, from the repo root:
  1. Every redirect stub in guides/<slug>/index.html points straight at a live
     guide (or the guides index), never at another stub.
  2. Every #anchor a stub can send a reader to (its default and every value in
     its small hash map) exists as an id on the target page. A stub whose old
     anchors now live in two guides (after the 2026-12-21 splits) carries a
     second map, x={...}, for the other guide: x[h]?'../<other>/#'+x[h]:...;
     those anchors are checked on that guide.
  3. No live page links to a stub: HTML pages and JS files outside 99_Archive,
     crosspost-src and the stubs themselves. Links are read from href/src
     attributes, href: '...' in JS, and absolute site URLs anywhere.
  4. Every link from a live page to a live guide with a #anchor finds that id.

Usage: python3 tools/check-guide-redirects.py   (exit 1 on any problem)
"""
import os, re, sys, posixpath, json

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SITE = 'https://michaelnocito.github.io/analyst-prep-kit/'
GUIDES = os.path.join(ROOT, 'guides')
SKIP_DIRS = {'.git', '99_Archive', 'crosspost-src', 'node_modules'}


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def is_stub(html):
    return 'http-equiv="refresh"' in html


def ids_of(html):
    return set(re.findall(r'\sid="([^"]+)"', html))


def parse_stub(html):
    """Return (target_slug or '' for the guides index, default_anchor, map, extra).

    extra is (other_slug, map) when the stub also sends some anchors to a
    second guide (x={...}), else None."""
    url = re.search(r'http-equiv="refresh"\s+content="0;\s*url=([^"]*)"', html).group(1)
    m = re.match(r'\.\./(?:([a-z0-9-]+)/)?(?:#(.*))?$', url)
    if not m:
        raise ValueError('unexpected stub url ' + url)
    target, default = m.group(1) or '', m.group(2) or ''
    hmap = {}
    js = re.search(r'm=\{([^}]*)\}', html)
    if js:
        for k, v in re.findall(r'["\']#?([^"\']+)["\']\s*:\s*["\']#?([^"\']+)["\']', js.group(1)):
            hmap[k] = v
    extra = None
    xs = re.search(r"x=\{([^}]*)\}", html)
    if xs:
        other = re.search(r"x\[h\]\?'\.\./([a-z0-9-]+)/#'", html).group(1)
        extra = (other, dict(re.findall(r'["\']#?([^"\']+)["\']\s*:\s*["\']#?([^"\']+)["\']', xs.group(1))))
    return target, default, hmap, extra


def load_guides():
    live, stubs, pages = set(), {}, {}
    for slug in sorted(os.listdir(GUIDES)):
        p = os.path.join(GUIDES, slug, 'index.html')
        if not os.path.isfile(p):
            continue
        h = read(p)
        pages[slug] = h
        if is_stub(h):
            stubs[slug] = parse_stub(h)
        else:
            live.add(slug)
    return live, stubs, pages


URL_RES = [
    re.compile(r'''(?:href|src)\s*=\s*["']([^"']+)["']'''),
    re.compile(r'''["']?href["']?\s*:\s*["']([^"']+)["']'''),
    re.compile(r'''(https://michaelnocito\.github\.io/analyst-prep-kit/[^"'\s)<>]*)'''),
]


def guide_ref(url, file_dir):
    """Map a URL to (slug, anchor) when it points at guides/<slug>/, else None."""
    if url.startswith(SITE):
        path = url[len(SITE):]
    elif re.match(r'^[a-z]+:', url) or url.startswith('//') or url.startswith('#'):
        return None
    else:
        path = posixpath.normpath(posixpath.join(file_dir, url)) if url else file_dir
    path, _, anchor = path.partition('#')
    path = path.split('?')[0]
    m = re.match(r'^guides/([a-z0-9-]+)(?:/(?:index\.html)?)?$', path)
    if not m:
        return None
    return m.group(1), anchor


def live_files():
    for d, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(d, ROOT)
        top = rel.split(os.sep)[0]
        if top in SKIP_DIRS:
            dirs[:] = []
            continue
        for f in files:
            if f.endswith(('.html', '.js')):
                yield os.path.join(rel, f) if rel != '.' else f


def main():
    live, stubs, pages = load_guides()
    ids = {s: ids_of(pages[s]) for s in live}
    problems = []

    for slug, (target, default, hmap, extra) in sorted(stubs.items()):
        if extra:
            other, xmap = extra
            if other not in live:
                problems.append('stub %s sends some anchors to %s, which is not a live guide' % (slug, other))
            else:
                for a in xmap.values():
                    if a not in ids[other]:
                        problems.append('stub %s sends readers to %s#%s, which has no such id' % (slug, other, a))
        if target == '':
            continue  # retired with no matching section: goes to the guides index
        if target in stubs:
            problems.append('stub %s points at another stub %s' % (slug, target))
            continue
        if target not in live:
            problems.append('stub %s points at missing guide %s' % (slug, target))
            continue
        for a in [default] + list(hmap.values()):
            if a and a not in ids[target]:
                problems.append('stub %s sends readers to %s#%s, which has no such id' % (slug, target, a))

    links = 0
    for rel in live_files():
        relp = rel.replace(os.sep, '/')
        if re.match(r'^guides/([a-z0-9-]+)/index\.html$', relp) and relp.split('/')[1] in stubs:
            continue
        text = read(os.path.join(ROOT, rel))
        fdir = posixpath.dirname(relp)
        seen = set()
        for rx in URL_RES:
            for m in rx.finditer(text):
                url = m.group(1)
                if (m.start(1), url) in seen:
                    continue
                seen.add((m.start(1), url))
                ref = guide_ref(url, fdir)
                if not ref:
                    continue
                slug, anchor = ref
                links += 1
                if slug in stubs:
                    problems.append('%s links to stub guides/%s/%s' % (relp, slug, '#' + anchor if anchor else ''))
                elif slug not in live:
                    problems.append('%s links to missing guide guides/%s/' % (relp, slug))
                elif anchor and anchor not in ids[slug] and '+' not in url:
                    problems.append('%s links to guides/%s/#%s, which has no such id' % (relp, slug, anchor))

    print('live guides: %d, stubs: %d, guide links checked: %d' % (len(live), len(stubs), links))
    for p in problems:
        print('  ' + p)
    print('OK' if not problems else '%d problem(s)' % len(problems))
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
