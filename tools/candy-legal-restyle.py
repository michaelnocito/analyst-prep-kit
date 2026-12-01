#!/usr/bin/env python3
"""candy-legal-restyle.py v01 (2026-12-01)

Restyles the four legal pages (about, contact, privacy, terms) into the
Candy design N reading shell with the site-standards musts, reusing
tools/candy-guide (guide.css, guide.js): skip link, header with breadcrumb
"Analyst Prep Kit / <Page>", main#main, one h1, sections as cards, site
footer with Privacy choices, Consent Mode defaults. No faces (legal pages).
Text is kept as written. Usage: python3 tools/candy-legal-restyle.py about.html ...
"""
import re, sys, os, html, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('g', os.path.join(HERE, 'candy-guide-restyle.py'))
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

PAGES = {  # file: (crumb label, eyebrow, description if missing)
 'about.html': ('About', 'About', None),
 'contact.html': ('Contact', 'Contact', None),
 'privacy.html': ('Privacy', 'Legal', 'How the Analyst Prep Kit handles your data: progress stays in your browser, anonymous Google Analytics you can switch off, and how ads and cookies work.'),
 'terms.html': ('Terms', 'Legal', 'Terms of use for the Analyst Prep Kit: free lessons, drills and guides for data analysts, provided as is with no outcome guarantee.'),
}

def convert(path):
    name = os.path.basename(path)
    label, eyebrow, desc = PAGES[name]
    src = open(path, encoding='utf-8').read()
    if 'Varela+Round' in src: return None
    head, body = src.split('<body>', 1)
    head = re.sub(r'<style>.*?</style>\s*', '', head, flags=re.S)
    if "gtag('consent'" not in head:
        head = head.replace("  gtag('config', 'G-6C09BL3WH1');", g.CONSENT + "  gtag('config', 'G-6C09BL3WH1');", 1)
    assert "gtag('consent'" in head, path
    head = re.sub(r'<meta name="viewport"[^>]*>', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', head)
    if 'name="description"' not in head:
        head = head.replace('<link rel="canonical"', f'<meta name="description" content="{desc}">\n<link rel="canonical"', 1)
    head = head.replace('</head>', f'{g.FONTS}\n<style>\n{g.CSS}.legal-sec h2{{margin:0}}\n/* site-standards tap44 v01 */ .pill,.top button,.xbtn,.palhint button{{min-height:44px}} .top button,.xbtn{{min-width:44px}} .palette .dot{{height:44px}}\n</style>\n</head>')
    head = re.sub(r'(<head>\n)', r'\1<!-- ' + name + ' · Candy design N + site-standards v01 (2026-12-01): restyled by tools/candy-legal-restyle.py v01. No faces on legal pages. -->\n', head, count=1)

    main = re.search(r'<main>(.*)</main>', body, re.S).group(1)
    main = re.sub(r'\s*<footer>.*?</footer>', '', main, flags=re.S)
    h1 = re.search(r'<h1>(.*?)</h1>', main, re.S)
    main = main.replace(h1.group(0), '', 1); h1 = h1.group(1).strip()
    meta = ''
    m = re.search(r'\s*<p class="meta"[^>]*>(.*?)</p>', main, re.S)
    if m: meta = m.group(1).strip(); main = main.replace(m.group(0), '', 1)
    if name == 'privacy.html' and 'Privacy choices' not in main:
        main = main.replace('The kits work fully without analytics cookies.',
            'You can also switch off <strong>Count my visits</strong> under <strong>Privacy choices</strong> at the bottom of any page. The kits work fully without analytics cookies.', 1)
    # split at h2 into card sections
    parts = re.split(r'(?=\s*<h2\b)', main)
    lead, secs = parts[0].strip(), [p.strip() for p in parts[1:] if p.strip()]
    lead = re.sub(r'<div class="note">', '<div class="note card">', lead)
    out = ''.join(f'\n<section class="card pad legal-sec">{s}</section>' for s in secs)
    intro = (f'<div class="intro"><div><span class="eyebrow">{eyebrow}</span><h1>{h1}</h1>'
             + (f'<p class="meta">{meta}</p>' if meta else '') + '</div></div>')
    new_body = (
        '<body>\n<a class="skip" href="#main">Skip to content</a><div class="app">\n'
        f'<header class="mast"><div class="top"><div data-site-crumb></div><span class="brand">Prep Kit</span>{g.PAL_BTN}</div>\n'
        '<div class="palette" id="palette" role="group" aria-label="Colors and light mode"></div>\n'
        '<div class="palhint" id="palhint" data-for="palette" role="note" hidden><span><b>New here?</b> Tap a color to make it yours. It follows you to every page.</span><button type="button" aria-label="Got it, hide the color tip">Got it</button></div>\n'
        '<p id="live" class="sr-only" aria-live="polite"></p></header>\n'
        '<main id="main" tabindex="-1">\n' + intro + ('\n' + lead if lead else '') + out + '\n</main>\n'
        '<div data-site-footer></div>\n'
        '<div class="dock"><a class="go" href="./">All kits</a></div>\n'
        "</div>\n<script>window.SITE_NAV = {crumb:['Analyst Prep Kit','./','" + label + "']};</script>\n"
        f'<script>\n{g.JS}</script>\n</body>\n</html>\n')
    open(path, 'w', encoding='utf-8').write(head + new_body)
    return label

if __name__ == '__main__':
    for p in sys.argv[1:]:
        print(convert(p) or 'skip', p)
