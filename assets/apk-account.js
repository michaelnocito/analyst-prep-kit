/* Adds "Sign in to save progress" to pages that have no sign-in button of their own. */
(function () {
  if (window.top !== window.self) return;
  const dir = new URL('.', document.currentScript.src).href;
  const load = (file) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = dir + file; s.onload = ok; s.onerror = no; document.body.appendChild(s);
  });

  async function start() {
    await load('supabase_auth_sync.js?v=5');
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
    style.textContent = '#apkAccount{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;justify-content:center;margin:6px 16px;font-size:13px;font-weight:700;color:var(--muted,#566)}'
      + '#apkAccount[hidden]{display:none}#apkAccount button{min-height:36px;padding:0 14px;border:0;border-radius:999px;background:var(--card,#fff);color:var(--ink,#203040);font:inherit;font-weight:800;cursor:pointer;box-shadow:0 1px 3px rgba(20,50,80,.12)}'
      + '#authModal .auth-modal{color-scheme:light;color:#203040;border-radius:18px;text-align:left}#authModal input{font-size:16px;color:#203040;background:#fff}#authModal h2{color:#1a1a1a}';
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.id = 'apkAccount';
    const spot = document.querySelector('[data-apk-account], main');
    if (spot) spot.parentNode.insertBefore(bar, spot); else document.body.prepend(bar);

    // Home screen only: hide once the page header changes (a lesson or sub-screen).
    const top = document.querySelector('header.top');
    const atHome = !location.hash || /^#\/?(home)?$/.test(location.hash);
    const homeHeader = atHome && top ? top.textContent : null;
    const place = () => { bar.hidden = homeHeader !== null ? top.textContent !== homeHeader : !!top; };
    if (top) new MutationObserver(place).observe(top, { subtree: true, childList: true, characterData: true });
    place();

    let user = null;
    try { user = await getCurrentUser(); } catch (e) { /* offline: offer sign in */ }
    const button = (label, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.addEventListener('click', fn); return b;
    };
    if (!user) return bar.append(button('Sign in to save progress', () => openAuthModal()));
    const note = document.createElement('span');
    note.setAttribute('role', 'status');
    note.textContent = 'Signed in';
    document.addEventListener('apk-sync-status', (e) => {
      note.textContent = e.detail === 'saved' ? 'Progress saved to your account' : 'Couldn’t save to your account. Still saved on this device.';
    });
    bar.append(note, button('Change password', openChangePassword),
      button('Log out', async () => { await signOut(); location.reload(); }));
    if (window.apkCloud) window.apkCloud.sync(false);
  }
  const go = () => start().catch((e) => console.error('Sign-in unavailable:', e));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
