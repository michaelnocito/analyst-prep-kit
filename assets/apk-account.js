/* Optional sign-in for pages that have no sign-in button of their own.
   One copy, loaded by every kit and app (other repos load it by its full address).
   - Home card: "Save your progress" (signed out) or account details (signed in).
   - Header pill: "Sign in" / "Signed in" on every screen except focus screens (lessons, results).
   The session is shared by every page on this site, so signing in once covers them all. */
(function () {
  if (window.top !== window.self) return;
  const dir = new URL('.', document.currentScript.src).href;
  const load = (file) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = dir + file; s.onload = ok; s.onerror = no; document.body.appendChild(s);
  });

  async function start() {
    await load('supabase_auth_sync.js?v=6');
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
    style.textContent = '#apkAccount{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;margin:10px 16px;padding:12px 16px;border-radius:18px;background:var(--card,#fff);color:var(--ink,#203040);box-shadow:0 1px 3px rgba(20,50,80,.12);font-size:14px;line-height:1.35}'
      + '#apkAccount[hidden]{display:none}#apkAccount .apk-msg{flex:1 1 200px;min-width:0}#apkAccount .apk-msg b{display:block;font-size:15px}#apkAccount .apk-msg span{color:var(--muted,#566)}'
      + '#apkAccount .apk-msg a{color:inherit;font-weight:700}#apkAccount .apk-btns{display:flex;flex-wrap:wrap;gap:8px}'
      + '#apkAccount button,#apkPill{min-height:44px;padding:0 16px;border:0;border-radius:999px;background:var(--card,#fff);color:var(--ink,#203040);font:inherit;font-weight:800;cursor:pointer;box-shadow:0 1px 3px rgba(20,50,80,.18)}'
      + '#apkAccount button.apk-main{background:linear-gradient(160deg,var(--fa,#6fd3ee),var(--fb,#1aa3c7) 60%,var(--fc,#0f86a8));color:var(--fink,#fff)}'
      + '#apkPill{margin-left:auto;font-size:14px}#apkPill[hidden]{display:none}'
      + '#apkAccount button:focus-visible,#apkPill:focus-visible{outline:3px solid #2a5fc0;outline-offset:2px}'
      + '#authModal .auth-modal{color-scheme:light;color:#203040;border-radius:18px;text-align:left}#authModal input{font-size:16px;color:#203040;background:#fff}#authModal h2{color:#1a1a1a}';
    document.head.appendChild(style);

    // Where are we? Kits keep the screen in the hash: "", "#/" and "#/unit/..." are Home;
    // "session" and "done" are focus screens. The drill has no routes, so it keeps the older header check.
    const top = document.querySelector('header.top');
    const legacy = !!document.querySelector('[data-apk-account]');
    const head = () => (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
    const legacyHome = legacy && (!location.hash || /^#\/?(home)?$/.test(location.hash)) && top ? top.textContent : null;
    const isHome = () => legacy ? (legacyHome !== null ? top.textContent === legacyHome : !top) : ['', 'unit'].includes(head());
    const isFocus = () => !legacy && ['session', 'done'].includes(head());

    const bar = document.createElement('section');
    bar.id = 'apkAccount';
    bar.setAttribute('aria-label', 'Account');
    const spot = document.querySelector('[data-apk-account], main');
    if (spot) spot.parentNode.insertBefore(bar, spot); else document.body.prepend(bar);

    const pill = document.createElement('button');
    pill.type = 'button'; pill.id = 'apkPill'; pill.hidden = true;

    let user = null;
    const place = () => {
      bar.hidden = !isHome() || !bar.childNodes.length;
      pill.hidden = legacy || isFocus() || !top;
      if (top && !pill.hidden && !top.contains(pill)) top.appendChild(pill);
    };
    if (top) new MutationObserver(place).observe(top, { childList: true, subtree: legacy, characterData: legacy });
    window.addEventListener('hashchange', place);

    try { user = await getCurrentUser(); } catch (e) { /* offline: offer sign in */ }
    const button = (label, fn, main) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.addEventListener('click', fn);
      if (main) b.className = 'apk-main'; return b;
    };
    const msg = (title, text) => {
      const m = document.createElement('div'); m.className = 'apk-msg';
      const b = document.createElement('b'); b.textContent = title;
      const s = document.createElement('span'); s.setAttribute('role', 'status'); s.textContent = text;
      m.append(b, s); return { m, s };
    };
    const privacy = document.createElement('a');
    privacy.href = new URL('../privacy.html', dir).href; privacy.textContent = 'Privacy';
    const buttons = (...b) => { const d = document.createElement('div'); d.className = 'apk-btns'; d.append(...b); return d; };

    if (!user) {
      const { m, s } = msg('Save your progress on every device', 'Signing in is optional. Everything works without it. ');
      s.append(privacy);
      bar.append(m, buttons(button('Sign in', () => openAuthModal(), true)));
      pill.textContent = 'Sign in'; pill.addEventListener('click', () => openAuthModal());
      return place();
    }
    const { m, s } = msg('Signed in', 'Saving your progress to your account.');
    document.addEventListener('apk-sync-status', (e) => {
      s.textContent = e.detail === 'saved' ? 'Progress saved to your account.' : 'Couldn’t save to your account. Still saved on this device.';
    });
    bar.append(m, buttons(button('Change password', openChangePassword),
      button('Log out', async () => { await signOut(); location.reload(); })));
    pill.textContent = 'Signed in';
    pill.addEventListener('click', () => { location.hash = '#/'; setTimeout(() => bar.scrollIntoView({ block: 'center' }), 50); });
    place();
    if (window.apkCloud) window.apkCloud.sync(false);
  }
  const go = () => start().catch((e) => console.error('Sign-in unavailable:', e));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
