#!/usr/bin/env python3
"""candy-guide-restyle.py v01 (2026-12-01)

Restyles an old-template guide (white card layout, <main> with .step cards)
into the Candy design N guide shell with the site-standards musts:
skip link, header with breadcrumb + palette, main#main, site footer with
Privacy choices, Consent Mode defaults, one thumb-dock action, no faces.
Content (text, tables, code, figures, ids) is kept as written. Removes the
Gumroad tip line (money wording) and old SQL/Excel kit feature claims
(flash cards, mock exam) that those kits no longer have.

Usage: python3 tools/candy-guide-restyle.py guides/<slug>/index.html [...]
Skips Candy pages (Varela Round already present) and redirect stubs.
"""
import re, sys, os, html

CONSENT = ("  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });\n"
           "  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] });\n")
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Varela+Round&family=Nunito:wght@600;700;800&family=Cousine:wght@400;700&display=swap" rel="stylesheet">'

HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, 'candy-guide', 'guide.css')).read()
JS = open(os.path.join(HERE, 'candy-guide', 'guide.js')).read()

PAL_BTN = ('<button class="xbtn" id="pal" type="button" aria-label="Colors" aria-expanded="true" aria-controls="palette">'
           '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">'
           '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/>'
           '<circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg></button>')

# family: (eyebrow, spot svg body). Spots are 52px, flavor-colored, decorative.
def spot(inner):
    return f'<span class="spot" aria-hidden="true"><svg width="52" height="52" viewBox="0 0 64 64">{inner}</svg></span>'
SPOTS = {
 'SQL': '<ellipse cx="32" cy="16" rx="20" ry="7" fill="var(--fb)"/><path d="M12 16v32c0 4 9 7 20 7s20-3 20-7V16" fill="var(--card)" stroke="var(--fb)" stroke-width="3"/><path d="M12 30c0 4 9 7 20 7s20-3 20-7" fill="none" stroke="var(--fa)" stroke-width="3"/>',
 'Excel': '<rect x="8" y="10" width="48" height="44" rx="7" fill="var(--card)"/><rect x="8" y="10" width="48" height="11" rx="5" fill="var(--fb)"/><path d="M8 32h48M8 43h48M24 21v33M40 21v33" stroke="var(--line)" stroke-width="2"/><rect x="25" y="33" width="14" height="9" fill="var(--fa)"/>',
 'Python': '<rect x="8" y="12" width="48" height="40" rx="8" fill="var(--card)"/><path d="M18 26l8 6-8 6" fill="none" stroke="var(--fb)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 40h16" stroke="var(--fa)" stroke-width="3.5" stroke-linecap="round"/>',
 'Power BI': '<rect x="10" y="30" width="10" height="22" rx="3" fill="var(--fa)"/><rect x="27" y="20" width="10" height="32" rx="3" fill="var(--fb)"/><rect x="44" y="10" width="10" height="42" rx="3" fill="var(--fc)"/>',
 'Tableau': '<path d="M32 8v20M22 18h20M32 36v20M22 46h20M12 26v14M6 33h12M52 26v14M46 33h12" stroke="var(--fb)" stroke-width="3.5" stroke-linecap="round"/>',
 'Statistics': '<path d="M6 52h52" stroke="var(--line)" stroke-width="2"/><path d="M8 50C20 50 22 14 32 14s12 36 24 36" fill="var(--fa)" stroke="var(--fb)" stroke-width="3"/><path d="M32 14v36" stroke="var(--fc)" stroke-width="2" stroke-dasharray="3 3"/>',
 'Charts': '<rect x="8" y="10" width="48" height="44" rx="7" fill="var(--card)"/><path d="M16 44l10-12 8 6 14-16" fill="none" stroke="var(--fb)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="22" r="3.5" fill="var(--fc)"/>',
 'Finance': '<rect x="8" y="14" width="48" height="36" rx="7" fill="var(--card)"/><path d="M16 26h20M16 34h14M16 42h18" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="34" r="7" fill="var(--fb)"/><path d="M46 30v8M43 34h6" stroke="var(--fink)" stroke-width="2"/>',
 'Data migration': '<rect x="6" y="18" width="20" height="28" rx="4" fill="var(--card)" stroke="var(--fa)" stroke-width="2.5"/><rect x="38" y="18" width="20" height="28" rx="4" fill="var(--fb)"/><path d="M24 32h14m-5-5 5 5-5 5" fill="none" stroke="var(--fc)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
 'Organizing work': '<path d="M8 18a4 4 0 0 1 4-4h12l5 6h23a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="var(--fb)"/><rect x="8" y="26" width="48" height="26" rx="4" fill="var(--fa)"/>',
 'Analyst skills': '<circle cx="28" cy="28" r="15" fill="var(--card)" stroke="var(--fb)" stroke-width="4"/><path d="M39 39l13 13" stroke="var(--fc)" stroke-width="5" stroke-linecap="round"/><path d="M21 31l5-6 4 4 6-7" fill="none" stroke="var(--fa)" stroke-width="3" stroke-linecap="round"/>',
}
KIT_FAMILY = {'sql/': 'SQL', 'drill/': 'SQL', 'excel/': 'Excel', 'python/': 'Python', 'powerbi/': 'Power BI',
              'tableau/': 'Tableau', 'tableau/viz-drill/': 'Charts', 'stats/': 'Statistics'}
SLUG_RULES = [
 (r'^(migration-|data-migration|what-is-data-migration|entity-resolution|deduplicate|fuzzy-matching)', 'Data migration'),
 (r'^folder-', 'Organizing work'),
 (r'^(contribution-margin|gross-vs|liquidity|net-present|variance-analysis|budget-vs)', 'Finance'),
 (r'^(chart-|choose-the-right-chart|pie-chart|stacked-vs|how-charts|excel-pick-the-chart|excel-chart)', 'Charts'),
 (r'^(confidence|p-values|mean-vs|standard-dev|percentiles|correlation|ab-testing|moving-av|forecast)', 'Statistics'),
 (r'^(sql-|install-postgres|which-sql|practice-sql|sample-database|set-up-|database-setup|csv-to-database|review-ai-generated-sql|export-sql)', 'SQL'),
 (r'^(excel-|vlookup|xlookup|lookup-returns|connect-excel|open-a-large-csv)', 'Excel'),
 (r'^(pandas-|python-|install-python|install-jupyter|connect-python)', 'Python'),
 (r'^(powerbi-|install-power-bi|import-a-csv-into-power-bi)', 'Power BI'),
 (r'^(tableau-|build-a-tableau|connect-tableau|install-tableau)', 'Tableau'),
]
def family(slug):
    for pat, fam in SLUG_RULES:
        if re.match(pat, slug): return fam
    return 'Analyst skills'

KIT_LINE = {
 'sql/': 'The <a href="../../sql/">SQL Kit</a> has short lessons where you write real queries against practice tables in your browser and get instant feedback. Nothing to install, no account needed.',
 'excel/': 'The <a href="../../excel/">Excel Kit</a> has 43 short lessons where you write real formulas against a practice workbook and get instant feedback. Nothing to install, no account needed.',
}
STALE = re.compile(r'flash ?cards?|mock exam', re.I)

def strip_tags(s): return re.sub(r'<[^>]+>', '', s)

def convert(path):
    src = open(path, encoding='utf-8').read()
    if 'Varela+Round' in src or 'http-equiv="refresh"' in src or '<main>' not in src:
        return None
    slug = os.path.basename(os.path.dirname(path))
    head, body = src.split('<body>', 1)

    # ---- head ----
    head = re.sub(r'<style>.*?</style>\s*', '', head, flags=re.S)
    if "gtag('consent'" not in head:
        head = head.replace("  gtag('config', 'G-6C09BL3WH1');", CONSENT + "  gtag('config', 'G-6C09BL3WH1');", 1)
    assert "gtag('consent'" in head, 'consent not inserted: ' + path
    head = re.sub(r'<meta name="viewport"[^>]*>', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', head)
    head = head.replace('</head>', f'{FONTS}\n<style>\n{CSS}</style>\n</head>')
    head = re.sub(r'(<head>\n)', r'\1<!-- guides/' + slug + '/index.html · Candy design N + site-standards v01 (2026-12-01): restyled by tools/candy-guide-restyle.py v01. No faces on guides. -->\n', head, count=1)

    main = re.search(r'<main>(.*)</main>', body, re.S).group(1)

    # ---- pull header parts ----
    main = re.sub(r'\s*<p class="crumb">.*?</p>', '', main, count=1, flags=re.S)
    h1 = re.search(r'<h1>(.*?)</h1>', main, re.S).group(1).strip()
    main = main.replace(re.search(r'<h1>.*?</h1>', main, re.S).group(0), '', 1)
    sub = ''
    m = re.search(r'\s*<p class="meta">(.*?)</p>', main, re.S)
    if m and main.find(m.group(0)) < 400:
        sub = m.group(1).strip(); main = main.replace(m.group(0), '', 1)
    by = ''
    m = re.search(r'\s*<p class="byline"[^>]*>(.*?)</p>', main, re.S)
    if m:
        by = re.sub(r' style="[^"]*"', '', m.group(1).strip()); main = main.replace(m.group(0), '', 1)

    # ---- footer -> related guides ----
    rel = []
    m = re.search(r'\s*<footer>(.*?)</footer>', main, re.S)
    if m:
        for href, txt in re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', m.group(1), re.S):
            t = strip_tags(txt).replace('←', '').strip()
            if href.startswith('../../') and not re.match(r'\.\./\.\./(about|contact|privacy|terms)\.html', href) and href != '../../':
                rel.append((href, t))
            elif href.startswith('../') and not href.startswith('../../'):
                rel.append((href, t))
        main = main.replace(m.group(0), '', 1)

    # ---- CTA -> practice card + dock action ----
    dock_href, dock_txt = '../', 'All guides'
    m = re.search(r'\s*<div class="cta">(.*?)\n  </div>', main, re.S)
    practice = ''
    if m:
        inner = m.group(1)
        b = re.search(r'<a class="btn" href="([^"]+)">(.*?)</a>', inner, re.S)
        if b:
            dock_href = b.group(1); dock_txt = html.unescape(strip_tags(b.group(2))).replace('→', '').strip()
            if dock_href.endswith('.xlsx'): dock_href, dock_txt = '../', 'All guides'
        title = re.search(r'<strong>(.*?)</strong>', inner, re.S)
        paras = re.findall(r'<p[^>]*>(.*?)</p>', inner, re.S)
        kit = re.match(r'\.\./\.\./(sql|excel|drill)/', b.group(1)) if b else None
        out = []
        for p in paras:
            if STALE.search(p) and re.search(r'\.\./\.\./(sql|excel)/', p):
                k = 'excel/' if '../../excel/' in p else 'sql/'
                p = KIT_LINE[k]
            out.append(f'<p>{p.strip()}</p>')
        keep_btn = b and b.group(1).endswith('.xlsx')
        practice = ('\n  <div class="card pad practice"><span class="eyebrow">Practice</span>' +
                    (f'<h2>{title.group(1)}</h2>' if title else '') + ''.join(out) +
                    (f'<p><a href="{b.group(1)}">{b.group(2)}</a></p>' if keep_btn else '') + '</div>')
        main = main.replace(m.group(0), practice, 1)

    # stale claims in any other paragraph about the SQL/Excel kit
    def fixp(mm):
        p = mm.group(0)
        if STALE.search(p) and re.search(r'href="\.\./\.\./(sql|excel)/"', p) and 'class="book' not in p:
            k = 'excel/' if '../../excel/' in p else 'sql/'
            return '<p>' + KIT_LINE[k] + '</p>'
        return p
    main = re.sub(r'<p>(?:(?!</p>).)*</p>', fixp, main, flags=re.S)

    # ---- book block: drop tip line, keep free download link ----
    main = re.sub(r'\s*<p class="tipline"[^>]*>.*?</p>', '', main, flags=re.S)
    main = re.sub(r'<a class="coffee".*?</a>', '', main, flags=re.S)

    # ---- inline styles from the old template ----
    main = re.sub(r' style="(margin[^"]*|font-size:1[34]px[^"]*|color:#0E7490|color:#52525B[^"]*)"', '', main)

    # ---- components ----
    main = main.replace('class="step"', 'class="step card pad"')
    main = main.replace('class="tw"', 'class="scroll"')
    # wrap bare tables
    def wrap_tables(s):
        out, i = [], 0
        for mm in re.finditer(r'<table\b.*?</table>', s, re.S):
            pre = s[max(0, mm.start() - 60):mm.start()]
            out.append(s[i:mm.start()])
            if re.search(r'class="scroll"[^>]*>\s*$', pre):
                out.append(mm.group(0))
            else:
                out.append('<div class="scroll">' + mm.group(0) + '</div>')
            i = mm.end()
        out.append(s[i:]); return ''.join(out)
    main = wrap_tables(main)
    main = re.sub(r'(<pre\b[^>]*>.*?</pre>)', r'<div class="codebox"><button class="copy" type="button">Copy</button>\1</div>', main, flags=re.S)

    # ---- intro ----
    m = re.search(r'href="\.\./\.\./([a-z\-/]+)"', dock_href and f'href="{dock_href}"')
    fam = family(slug)
    intro = (f'<div class="intro"><div><span class="eyebrow">Guide · {fam}</span><h1>{h1}</h1>'
             + (f'<p class="lead">{sub}</p>' if sub else '')
             + (f'<p class="meta">{by}</p>' if by else '') + f'</div>{spot(SPOTS[fam])}</div>')

    related = ''
    if rel:
        seen, items = set(), []
        for h, t in rel:
            if h in seen or not t: continue
            seen.add(h); items.append(f'<li><a href="{h}">{t}</a></li>')
        related = (f'\n  <details class="card more"><summary class="rowbtn press"><span class="rowtext"><span>Related guides and kits</span>'
                   f'<small>{len(items)} links</small></span><span class="chev" aria-hidden="true">›</span></summary>'
                   f'<ul class="rel">{"".join(items)}</ul></details>')

    dock_txt = re.sub(r'\s+', ' ', dock_txt)
    full = html.unescape(strip_tags(h1)).strip()
    short = full.split(':')[0].strip()
    if len(short) < 14: short = full
    if len(short) > 40: short = short[:38].rsplit(' ', 1)[0] + '…'
    short_js = short.replace('\\', '').replace("'", "\\'")
    new_body = (
        '<body>\n<a class="skip" href="#main">Skip to content</a><div class="app">\n'
        f'<header class="mast"><div class="top"><div data-site-crumb></div><span class="brand">Skill by Skill</span>{PAL_BTN}</div>\n'
        '<div class="palette" id="palette" role="group" aria-label="Colors and light mode"></div>\n'
        '<div class="palhint" id="palhint" data-for="palette" role="note" hidden><span><b>New here?</b> Tap a color to make it yours. It follows you to every page.</span><button type="button" aria-label="Got it, hide the color tip">Got it</button></div>\n'
        '<p id="live" class="sr-only" aria-live="polite"></p></header>\n'
        '<main id="main" tabindex="-1">\n' + intro + '\n' + main.strip() + related + '\n</main>\n'
        '<div data-site-footer></div>\n'
        f'<div class="dock"><a class="go" href="{dock_href}">{html.escape(dock_txt, quote=False)}</a></div>\n'
        '</div>\n<script>window.SITE_NAV = {crumb:[\'Guides\',\'../\',\'' + short_js + '\']};</script>\n'
        f'<script>\n{JS}</script>\n</body>\n</html>\n')
    out = head + new_body
    open(path, 'w', encoding='utf-8').write(out)
    return fam

if __name__ == '__main__':
    for p in sys.argv[1:]:
        r = convert(p)
        print(('done ' + r) if r else 'skip', p)
