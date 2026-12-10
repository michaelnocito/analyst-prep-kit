/* guide-steps.js v1.0.0 (2026-12-10): "Watch it work" step animations for guide pages.
   One shared file for every guide. A guide step carries a JSON block:
     <script type="application/json" data-guide-steps="STEP-ID">{...}<\/script>
   The player puts a "Watch it work" button where the block sits (above the
   result table, which stays for screen readers and copying).
   Frame format (shared with the Excel Sprint walkthrough, v1.20.0):
     { v:1, title, f (code text), grids:{name:{label, grid:[[header...],[row...]], num:[cols], coords}},
       steps:[{ cap, fx:[[from,to]], show:[names], upto:{name:n}, hl:[{t, rows|cols|rg, cls}], chip, final }] }
   Grid rows and columns are 1-based and row 1 is the header, as in the Sprint.
   Classes: wr = being read, wh = kept / matched, wm = dropped or wrong, wa = new in the result.
   No autoplay: nothing moves until the reader presses the button. Reduced motion: steps wait for Next.
   The numbers come from tools/guide-steps/build.py, which runs the guide's own SQL in SQLite. */
(() => {
  'use strict';
  const VERSION = '1.0.0';
  if (window.__guideSteps) return;

  const STYLE = `
.gs{margin:4px 0 2px}
.gs .gs-open{display:inline-flex;align-items:center;gap:8px;min-height:44px;width:auto;padding:0 18px;border:2px solid var(--fb,#3f7be0);border-radius:999px;background:var(--card,#fff);color:var(--tdeep,#1d4590);font:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:none}
.gs .gs-open svg{flex:none}
.gs .gs-open:focus-visible,.gs .gs-b:focus-visible,.gs-read summary:focus-visible{outline:3px solid var(--fb,#3f7be0);outline-offset:2px}
.gs-card{margin-top:8px;padding:12px 12px 10px;border:2px solid var(--line,#d7e3ea);border-radius:16px;background:var(--card,#fff);display:flex;flex-direction:column;gap:8px;min-width:0}
.gs-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.gs-n{font-size:13px;font-weight:700;color:var(--muted,#5a6b7a)}
.gs-fx{margin:0;padding:8px 10px;border-radius:10px;background:var(--code,#f3f8fb);overflow-x:auto;font-family:var(--mono,ui-monospace,monospace);font-size:12.5px;line-height:1.45;white-space:pre;color:var(--ink,#203040)}
.gs-fx code{font:inherit;background:none;padding:0;color:inherit;white-space:pre}
.gs-fx mark{background:color-mix(in srgb,var(--fb,#3f7be0) 26%,transparent);color:inherit;border-radius:3px;box-shadow:0 0 0 2px color-mix(in srgb,var(--fb,#3f7be0) 55%,transparent);font-weight:700}
.gs-grids{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;cursor:pointer}
.gs-g{margin:0;min-width:0;max-width:100%;flex:0 1 auto}
.gs-g figcaption{font-size:12px;font-weight:800;color:var(--muted,#5a6b7a);margin:0 0 3px}
.gs-tw{overflow-x:auto;max-width:100%}
.gs-g table{border-collapse:separate;border-spacing:2px;width:auto;font-size:13px;font-family:var(--mono,ui-monospace,monospace)}
.gs-g th,.gs-g td{padding:4px 7px;border-radius:6px;text-align:left;white-space:nowrap;color:var(--ink,#203040)}
.gs-g th{font-size:11.5px;font-weight:800;color:var(--muted,#5a6b7a);background:var(--sep,#eef3f6)}
.gs-g td{background:var(--code,#f3f8fb);transition:background-color .25s,box-shadow .25s}
.gs-g td.n{text-align:right}
.gs-g td.null{color:var(--muted,#5a6b7a);font-style:italic}
.gs-g th.co{background:none;font-weight:700;text-align:center}
.gs-g td.wr{background:color-mix(in srgb,var(--fb,#3f7be0) 12%,var(--card,#fff));box-shadow:inset 0 0 0 2px var(--fb,#3f7be0)}
.gs-g td.wh{background:color-mix(in srgb,var(--fb,#3f7be0) 24%,var(--card,#fff));box-shadow:inset 0 0 0 2px var(--fb,#3f7be0);font-weight:700}
.gs-g td.wm{background:var(--warm,#fff3dc);color:var(--warm-ink,#8a5a00);box-shadow:inset 0 0 0 2px var(--warm-ink,#8a5a00);text-decoration:line-through;font-weight:700}
.gs-g td.wa{background:color-mix(in srgb,var(--fb,#3f7be0) 24%,var(--card,#fff));box-shadow:inset 0 0 0 3px var(--fb,#3f7be0);font-weight:800;animation:gspop .5s ease-out}
.gs-g .gs-empty td{background:none;color:var(--muted,#5a6b7a);font-family:var(--sans,system-ui,sans-serif);font-style:italic}
@keyframes gspop{0%{transform:scale(.92)}70%{transform:scale(1.04)}100%{transform:none}}
.gs-res{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gs-lab{font-size:12px;font-weight:800;color:var(--muted,#5a6b7a)}
.gs-chip{display:inline-block;padding:4px 12px;border-radius:999px;background:color-mix(in srgb,var(--fb,#3f7be0) 16%,var(--card,#fff));color:var(--ink,#203040);font-weight:800;font-size:14px}
.gs-cap{margin:0;min-height:3em;font-weight:700;font-size:15px;line-height:1.4}
.gs-cap code{font-size:.92em;background:var(--code,#f3f8fb);border-radius:4px;padding:0 4px}
.gs-ctl{display:flex;gap:6px;flex-wrap:wrap}
.gs .gs-b{display:inline-flex;align-items:center;justify-content:center;flex:1 1 0;min-width:64px;min-height:44px;width:auto;padding:0 10px;border:2px solid var(--line,#d7e3ea);border-radius:999px;background:var(--card,#fff);color:var(--ink,#203040);font:inherit;font-weight:800;font-size:14px;cursor:pointer;box-shadow:none;text-align:center}
.gs .gs-b.main{background:var(--fdeep,#1d4590);border-color:var(--fdeep,#1d4590);color:#fff}
.gs .gs-b:disabled{opacity:.5;cursor:default}
.gs-read{font-size:14px}
.gs-read summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:800;color:var(--tdeep,#1d4590)}
.gs-read ol{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:4px}
@media (prefers-reduced-motion:reduce){.gs-g td{transition:none}.gs-g td.wa{animation:none}}
`;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Captions may mark code with backticks: `ON`. */
  const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const colL = c => { let s = ''; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s; };
  const ICON = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M3 1.8v10.4L12 7z" fill="currentColor"/></svg>';

  function fxHTML(f, spans) {
    if (!spans || !spans.length) return esc(f);
    const pts = [...new Set([0, f.length].concat(...spans.map(s => [s[0], s[1]])))].sort((a, b) => a - b);
    let out = '';
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], hit = spans.some(s => s[0] <= a && b <= s[1]), seg = esc(f.slice(a, b));
      out += hit ? `<mark>${seg}</mark>` : seg;
    }
    return out;
  }

  /* Cells a highlight covers, as "row,col" keys (1-based, row 1 = header). */
  function cellsOf(h, grid) {
    const out = [], nr = grid.length, nc = grid[0].length;
    if (h.rows) h.rows.forEach(r => { for (let c = 1; c <= nc; c++) out.push(r + ',' + c); });
    if (h.cols) h.cols.forEach(c => { for (let r = 2; r <= nr; r++) out.push(r + ',' + c); });
    if (h.rg) for (let r = h.rg.r1; r <= h.rg.r2; r++) for (let c = h.rg.c1; c <= h.rg.c2; c++) out.push(r + ',' + c);
    return out;
  }

  /* Check a block before it is shown; a bad block is skipped, never half-drawn. */
  function valid(d) {
    if (!d || d.v !== 1 || !d.grids || !Array.isArray(d.steps) || !d.steps.length) return false;
    for (const name in d.grids) { const g = d.grids[name].grid; if (!Array.isArray(g) || !g.length || !Array.isArray(g[0])) return false; }
    return d.steps.every(s => typeof s.cap === 'string' && (s.hl || []).every(h => d.grids[h.t]));
  }

  let seq = 0;
  function mount(block) {
    let d; try { d = JSON.parse(block.textContent); } catch (e) { return null; }
    if (!valid(d)) return null;
    const id = 'gs-' + (block.dataset.guideSteps || ++seq);
    const names = Object.keys(d.grids);
    const wrap = document.createElement('div');
    wrap.className = 'gs';
    wrap.innerHTML = `<button type="button" class="gs-open" aria-expanded="false" aria-controls="${esc(id)}">${ICON}<span>Watch it work</span></button>
<section class="gs-card" id="${esc(id)}" hidden aria-label="${esc('Step-by-step animation: ' + (d.title || 'this step'))}">
  <div class="gs-head"><span class="eyebrow">Watch it work</span><span class="gs-n"></span></div>
  ${d.f ? '<pre class="gs-fx" aria-hidden="true"><code></code></pre>' : ''}
  <div class="gs-grids" aria-hidden="true" title="Tap to pause or play">${names.map(n => `<figure class="gs-g" data-g="${esc(n)}"><figcaption>${esc(d.grids[n].label || n)}</figcaption><div class="gs-tw"><table></table></div></figure>`).join('')}</div>
  <div class="gs-res"><span class="gs-lab">Result</span><b class="gs-chip"></b></div>
  <p class="gs-cap" aria-live="polite"></p>
  <div class="gs-ctl"><button type="button" class="gs-b" data-a="back">Back</button><button type="button" class="gs-b" data-a="play">Pause</button><button type="button" class="gs-b" data-a="next">Next</button><button type="button" class="gs-b" data-a="replay">Replay</button></div>
  <details class="gs-read"><summary>Read the steps</summary><ol>${d.steps.map(s => `<li>${fmt(s.cap)}</li>`).join('')}</ol></details>
</section>`;
    block.parentNode.insertBefore(wrap, block);
    const $ = s => wrap.querySelector(s);
    const st = { i: 0, paused: false, done: false, timer: 0 };

    function tableHTML(name, step) {
      const G = d.grids[name], g = G.grid, num = new Set(G.num || []), map = {};
      (step.hl || []).filter(h => h.t === name).forEach(h => cellsOf(h, g).forEach(k => { map[k] = h.cls; }));
      const upto = step.upto && name in step.upto ? step.upto[name] : g.length - 1;
      const rows = g.slice(1, 1 + Math.max(0, upto));
      const head = (G.coords ? `<tr><th class="co"></th>${g[0].map((_, c) => `<th class="co">${colL(c + 1)}</th>`).join('')}</tr>` : '')
        + `<tr>${G.coords ? '<th class="co">1</th>' : ''}${g[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr>`;
      const body = rows.map((row, k) => {
        const r = k + 2;
        return `<tr>${G.coords ? `<th class="co">${r}</th>` : ''}${row.map((v, c) => {
          const cls = [num.has(c + 1) ? 'n' : '', v === null ? 'null' : '', map[r + ',' + (c + 1)] || ''].filter(Boolean).join(' ');
          return `<td${cls ? ` class="${cls}"` : ''}>${v === null ? 'NULL' : esc(v)}</td>`;
        }).join('')}</tr>`;
      }).join('');
      const empty = rows.length ? '' : `<tr class="gs-empty"><td colspan="${g[0].length + (G.coords ? 1 : 0)}">No rows yet</td></tr>`;
      return head + body + empty;
    }

    function paint() {
      const step = d.steps[st.i], show = step.show || names;
      $('.gs-n').textContent = `Step ${st.i + 1} of ${d.steps.length}`;
      if (d.f) $('.gs-fx code').innerHTML = fxHTML(d.f, step.fx);
      names.forEach(n => {
        const fig = [...wrap.querySelectorAll(".gs-g")].find(x => x.dataset.g === n);
        fig.hidden = !show.includes(n);
        if (!fig.hidden) fig.querySelector('table').innerHTML = tableHTML(n, step);
      });
      $('.gs-chip').textContent = step.chip || '…';
      $('.gs-cap').innerHTML = fmt(step.cap);
      $('[data-a="back"]').disabled = st.i === 0;
      $('[data-a="next"]').disabled = st.i >= d.steps.length - 1;
      $('[data-a="play"]').textContent = st.paused || st.done ? 'Play' : 'Pause';
      $('[data-a="play"]').disabled = st.done;
      $('[data-a="replay"]').classList.toggle('main', st.done);
    }
    const wait = step => Math.min(6000, 2200 + 30 * step.cap.length);
    function tick() {
      clearTimeout(st.timer);
      if (st.paused || st.done) return;
      st.timer = setTimeout(() => {
        if (st.paused) return;
        if (st.i < d.steps.length - 1) { st.i++; if (st.i === d.steps.length - 1) st.done = true; paint(); tick(); }
        else { st.done = true; paint(); }
      }, wait(d.steps[st.i]));
    }
    function go(i, keepPaused) {
      st.i = Math.max(0, Math.min(d.steps.length - 1, i));
      st.done = st.i === d.steps.length - 1;
      if (!keepPaused) st.paused = false;
      paint(); tick();
    }
    function start() {
      st.paused = reduce(); st.done = d.steps.length === 1;
      go(0, true);
      try { if (window.gtag) window.gtag('event', 'guide_watch', { step_id: block.dataset.guideSteps || '' }); } catch (e) {}
    }

    $('.gs-open').addEventListener('click', () => {
      const card = $('.gs-card'), open = card.hidden;
      card.hidden = !open;
      $('.gs-open').setAttribute('aria-expanded', String(open));
      $('.gs-open span').textContent = open ? 'Hide the animation' : 'Watch it work';
      if (open) start(); else { clearTimeout(st.timer); st.paused = true; }
    });
    $('.gs-ctl').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const a = b.dataset.a;
      if (a === 'back') { st.paused = true; go(st.i - 1, true); }
      else if (a === 'next') { st.paused = true; go(st.i + 1, true); }
      else if (a === 'replay') { st.paused = reduce(); go(0, true); }
      else if (a === 'play') { st.paused = !st.paused; paint(); tick(); }
    });
    $('.gs-grids').addEventListener('click', () => { if (st.done) return; st.paused = !st.paused; paint(); tick(); });
    return wrap;
  }

  function init() {
    const blocks = document.querySelectorAll('script[type="application/json"][data-guide-steps]');
    if (!blocks.length) return;
    if (!document.getElementById('gs-css')) {
      const s = document.createElement('style'); s.id = 'gs-css'; s.textContent = STYLE; document.head.appendChild(s);
    }
    blocks.forEach(mount);
  }
  window.__guideSteps = { VERSION, mount, cellsOf, fxHTML, valid };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
