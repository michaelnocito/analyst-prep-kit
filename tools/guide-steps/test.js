#!/usr/bin/env node
/* test.js: checks the "Watch it work" player on a guide page, without a browser.
   Needs jsdom (not kept in the repo): npm i --no-save jsdom
   Usage: node tools/guide-steps/test.js guides/sql-joins/index.html
   It loads the page with its own scripts off, runs assets/guide-steps.js, then
   steps through every animation and checks what a reader would see. */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const root = path.join(__dirname, '..', '..');
const player = fs.readFileSync(path.join(root, 'assets', 'guide-steps.js'), 'utf8');
const pagePath = path.resolve(process.argv[2] || path.join(root, 'guides', 'sql-joins', 'index.html'));
const page = fs.readFileSync(pagePath, 'utf8');
let fails = 0, passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { fails++; console.log('FAIL:', msg); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function load(html, reduced) {
  const dom = new JSDOM(html, { runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.matchMedia = q => ({ matches: !!reduced && /reduce/.test(q), addListener() {}, removeListener() {} });
  w.eval(player);
  await new Promise(r => w.document.readyState === 'loading' ? w.document.addEventListener('DOMContentLoaded', () => r()) : r());
  return w;
}
const click = (w, el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));

(async () => {
  const blocks = [...page.matchAll(/data-guide-steps="([^"]+)">(.*?)<\/script>/gs)].map(m => ({ id: m[1], d: JSON.parse(m[2]) }));
  ok(blocks.length > 0, 'page has at least one animation block');
  ok(/<script src="\.\.\/\.\.\/assets\/guide-steps\.js\?v=[\d.]+" defer><\/script>/.test(page), 'page loads the shared player once, deferred');
  ok((page.match(/assets\/guide-steps\.js/g) || []).length === 1, 'player tag appears exactly once');

  const w = await load(page, false), doc = w.document;
  ok(!!doc.getElementById('gs-css'), 'player styles injected');
  const wraps = [...doc.querySelectorAll('.gs')];
  ok(wraps.length === blocks.length, `one player per block (${wraps.length}/${blocks.length})`);

  for (const [n, b] of blocks.entries()) {
    const wrap = wraps[n], d = b.d, q = s => wrap.querySelector(s);
    const btn = q('.gs-open'), card = q('.gs-card');
    ok(card.hidden && btn.getAttribute('aria-expanded') === 'false', `${b.id}: closed until pressed (no autoplay)`);
    ok(wrap.nextElementSibling && wrap.nextElementSibling.dataset.guideSteps === b.id, `${b.id}: player sits where its block is`);
    const after = wrap.nextElementSibling.nextElementSibling;
    ok(after && after.classList.contains('scroll'), `${b.id}: result table stays right below the player`);
    click(w, btn);
    ok(!card.hidden && btn.getAttribute('aria-expanded') === 'true', `${b.id}: opens on press`);
    ok(btn.getAttribute('aria-controls') === card.id, `${b.id}: button controls the card`);
    ok(q('.gs-cap').getAttribute('aria-live') === 'polite', `${b.id}: caption is announced`);
    ok(q('.gs-grids').getAttribute('aria-hidden') === 'true', `${b.id}: picture hidden from screen readers (captions and table carry it)`);
    ok(q('.gs-read ol').children.length === d.steps.length, `${b.id}: "Read the steps" lists every step`);
    ok(q('[data-a="back"]').disabled, `${b.id}: Back is off on step 1`);
    // Walk every frame with Next and check the picture matches the frame.
    for (let i = 0; i < d.steps.length; i++) {
      const s = d.steps[i];
      ok(q('.gs-n').textContent === `Step ${i + 1} of ${d.steps.length}`, `${b.id} step ${i + 1}: counter`);
      ok(q('.gs-cap').textContent.length > 10 && !/[{}]/.test(q('.gs-cap').textContent), `${b.id} step ${i + 1}: caption filled, no raw tokens`);
      ok(!/[{}]/.test(q('.gs-chip').textContent), `${b.id} step ${i + 1}: chip has no raw tokens`);
      const shown = s.show || Object.keys(d.grids);
      for (const name of Object.keys(d.grids)) {
        const fig = [...wrap.querySelectorAll('.gs-g')].find(f => f.dataset.g === name);
        ok(fig.hidden === !shown.includes(name), `${b.id} step ${i + 1}: grid ${name} ${shown.includes(name) ? 'shown' : 'hidden'}`);
        if (fig.hidden) continue;
        const want = s.upto && name in s.upto ? s.upto[name] : d.grids[name].grid.length - 1;
        const got = fig.querySelectorAll('tr:not(.gs-empty) td').length / d.grids[name].grid[0].length;
        ok(got === want, `${b.id} step ${i + 1}: grid ${name} shows ${want} rows (got ${got})`);
      }
      for (const h of s.hl || []) {
        const fig = [...wrap.querySelectorAll('.gs-g')].find(f => f.dataset.g === h.t);
        if (fig.hidden) continue;
        ok(fig.querySelectorAll('td.' + h.cls).length > 0, `${b.id} step ${i + 1}: ${h.t} has ${h.cls} cells`);
      }
      if (s.fx) ok(q('.gs-fx mark'), `${b.id} step ${i + 1}: code piece lit up`);
      if (i < d.steps.length - 1) click(w, q('[data-a="next"]'));
    }
    ok(q('[data-a="next"]').disabled && q('[data-a="replay"]').classList.contains('main'), `${b.id}: last step ends with Replay as the main button`);
    click(w, q('[data-a="back"]'));
    ok(q('.gs-n').textContent === `Step ${d.steps.length - 1} of ${d.steps.length}`, `${b.id}: Back goes one step back`);
    click(w, q('[data-a="replay"]'));
    ok(q('.gs-n').textContent === `Step 1 of ${d.steps.length}`, `${b.id}: Replay starts over`);
    click(w, btn);
    ok(card.hidden && btn.getAttribute('aria-expanded') === 'false', `${b.id}: closes again`);
  }

  // Autoplay after the press moves on by itself; a tap on the picture pauses it.
  {
    const wrap = wraps[0], q = s => wrap.querySelector(s);
    click(w, q('.gs-open'));
    await sleep(6200);
    ok(q('.gs-n').textContent.startsWith('Step 2'), 'autoplay moves to step 2 by itself');
    click(w, q('.gs-grids'));
    ok(q('[data-a="play"]').textContent === 'Play', 'tap on the picture pauses');
    await sleep(6200);
    ok(q('.gs-n').textContent.startsWith('Step 2'), 'paused stays paused');
    click(w, q('.gs-open'));
  }

  // Reduced motion: opens paused, waits for Next.
  {
    const w2 = await load(page, true), q = s => w2.document.querySelector(s);
    click(w2, q('.gs-open'));
    ok(q('[data-a="play"]').textContent === 'Play', 'reduced motion: opens paused');
    await sleep(6200);
    ok(q('.gs-n').textContent.startsWith('Step 1'), 'reduced motion: does not move on its own');
    w2.close();
  }

  // Styles: tap targets and reduced motion.
  ok(/\.gs \.gs-open\{[^}]*min-height:44px/.test(player) && /\.gs \.gs-b\{[^}]*min-height:44px/.test(player), 'buttons are at least 44px tall');
  ok(/prefers-reduced-motion:reduce/.test(player), 'styles honor reduced motion');

  // Planted bugs the player must survive: broken JSON, unknown grid, empty steps.
  for (const [label, bad] of [['broken JSON', '{"v":1,'], ['unknown grid', '{"v":1,"grids":{"a":{"grid":[["x"],["1"]]}},"steps":[{"cap":"c","hl":[{"t":"zz","rows":[2],"cls":"wh"}]}]}'], ['no steps', '{"v":1,"grids":{"a":{"grid":[["x"]]}},"steps":[]}']]) {
    const html = `<!doctype html><html><head></head><body><main><div class="codebox"></div><script type="application/json" data-guide-steps="x">${bad}</script></main></body></html>`;
    let threw = false, w3;
    try { w3 = await load(html, false); } catch (e) { threw = true; }
    ok(!threw && w3 && !w3.document.querySelector('.gs'), `planted bug skipped quietly: ${label}`);
  }

  w.close();
  console.log(`${passes} passed, ${fails} failed (${path.relative(root, pagePath)})`);
  process.exit(fails ? 1 : 0);
})();
