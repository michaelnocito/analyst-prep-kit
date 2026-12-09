/* Optional sign-in for pages that have no sign-in button of their own.
   One copy, loaded by every kit and app (other repos load it by its full address).
   An account icon in the page header opens a small menu: Sign in (signed out), or email, Change password
   and Log out (signed in). Hidden on lesson and result screens. The session is shared by every page on this site. */
(function () {
  if (window.top !== window.self) return;
  const dir = new URL('.', document.currentScript.src).href;
  const load = (file) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = dir + file; s.onload = ok; s.onerror = no; document.body.appendChild(s);
  });

  async function start() {
    await load('supabase_auth_sync.js?v=7');
    const box = document.createElement('div');
    box.id = 'authModal';
    box.innerHTML = await (await fetch(dir + 'auth_modal.html?v=4')).text();
    document.body.appendChild(box);
    box.querySelectorAll('script').forEach((old) => {
      const s = document.createElement('script');
      s.textContent = old.textContent; document.body.appendChild(s); old.remove();
    });
    // Keep typing in the sign-in window away from lesson keyboard shortcuts.
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAuthModal(); e.stopPropagation(); });

    const style = document.createElement('style');
    style.textContent = '#apkAcct{position:relative;display:inline-flex;margin-left:auto}#apkAcct[hidden]{display:none}'
      + '#apkAcctBtn{position:relative;width:44px;height:44px;padding:0;border:0;border-radius:999px;background:var(--card,#fff);color:var(--ink,#203040);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 3px rgba(20,50,80,.18)}'
      + '#apkAcctBtn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
      + '#apkAcctBtn i{position:absolute;top:6px;right:6px;width:10px;height:10px;border-radius:50%;background:#1f9d55;border:2px solid var(--card,#fff)}'
      + '#apkAcctBtn:focus-visible,#apkAcctMenu button:focus-visible,#apkAcctMenu a:focus-visible{outline:3px solid #2a5fc0;outline-offset:2px}'
      + '#apkAcctMenu{position:absolute;top:calc(100% + 8px);right:0;z-index:60;width:min(280px,calc(100vw - 32px));padding:14px;border-radius:16px;background:var(--card,#fff);color:var(--ink,#203040);box-shadow:0 8px 28px rgba(20,50,80,.28);font-size:14px;line-height:1.4;text-align:left}'
      + '#apkAcctMenu[hidden]{display:none}#apkAcctMenu b{display:block;font-size:15px;overflow-wrap:anywhere}#apkAcctMenu p{margin:4px 0 12px;color:var(--muted,#566)}'
      + '#apkAcctMenu button{display:block;width:100%;min-height:44px;margin-top:6px;padding:0 14px;border:0;border-radius:12px;background:var(--tile,#eef3f8);color:inherit;font:inherit;font-weight:800;cursor:pointer;text-align:center}'
      + '#apkAcctMenu button.apk-main{background:linear-gradient(160deg,var(--fa,#6fd3ee),var(--fb,#1aa3c7) 60%,var(--fc,#0f86a8));color:var(--fink,#fff)}'
      + '#apkAcctMenu a{display:inline-block;min-height:44px;line-height:44px;color:inherit;font-weight:700}'
      + '#authModal .auth-modal{color-scheme:light;color:#203040;border-radius:18px;text-align:left}#authModal input{font-size:16px;color:#203040;background:#fff}#authModal h2{color:#1a1a1a}';
    document.head.appendChild(style);

    // Where are we? Kits keep the screen in the hash; the drill sets body[data-screen].
    // Focus screens (lessons, questions, results) show no account icon.
    const top = document.querySelector('header.top, header.topbar');
    const head = () => (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
    const showIcon = () => document.body.dataset.screen
      ? !['question', 'done', 'loading'].includes(document.body.dataset.screen)
      : !['session', 'done'].includes(head());

    let user = null;
    try { user = await getCurrentUser(); } catch (e) { /* offline: offer sign in */ }

    const wrap = document.createElement('span');
    wrap.id = 'apkAcct';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'apkAcctBtn';
    btn.setAttribute('aria-label', user ? 'Account, signed in' : 'Account, signed out');
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'apkAcctMenu');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>' + (user ? '<i aria-hidden="true"></i>' : '');
    const menu = document.createElement('div');
    menu.id = 'apkAcctMenu'; menu.hidden = true;
    menu.setAttribute('role', 'group'); menu.setAttribute('aria-label', 'Account');

    const text = (tag, t) => { const e = document.createElement(tag); e.textContent = t; return e; };
    const item = (label, fn, main) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; if (main) b.className = 'apk-main';
      b.addEventListener('click', () => { close(); fn(); }); return b;
    };
    const privacy = document.createElement('a');
    privacy.href = new URL('../privacy.html', dir).href; privacy.textContent = 'Privacy';
    if (!user) {
      menu.append(text('b', 'Save your progress'), text('p', 'Sign in to keep your progress on every device. Optional: everything works without it.'),
        item('Sign in', () => openAuthModal(), true), privacy);
    } else {
      const status = text('p', 'Progress saves to your account.');
      status.setAttribute('role', 'status');
      document.addEventListener('apk-sync-status', (e) => {
        status.textContent = e.detail === 'saved' ? 'Progress saved to your account.' : 'Couldn’t save to your account. Still saved on this device.';
      });
      menu.append(text('b', user.email || 'Signed in'), status, item('Change password', openChangePassword),
        item('Log out', async () => { await signOut(); location.reload(); }));
    }
    wrap.append(btn, menu);

    function close(back) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }
    btn.addEventListener('click', () => {
      const open = menu.hidden; menu.hidden = !open; btn.setAttribute('aria-expanded', String(open));
      if (open) { const f = menu.querySelector('button'); if (f) f.focus(); }
    });
    wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); close(true); } });
    wrap.addEventListener('focusout', (e) => { if (!menu.hidden && !wrap.contains(e.relatedTarget) && e.relatedTarget) close(); });
    document.addEventListener('click', (e) => { if (!menu.hidden && !wrap.contains(e.target)) close(); });

    const place = () => {
      wrap.hidden = !showIcon();
      if (!wrap.hidden) { if (top && !top.contains(wrap)) top.appendChild(wrap); } else close();
    };
    if (top) new MutationObserver(place).observe(top, { childList: true });
    window.addEventListener('hashchange', place);
    place();
    if (user && window.apkCloud) window.apkCloud.sync(false);
  }
  const go = () => start().catch((e) => console.error('Sign-in unavailable:', e));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
