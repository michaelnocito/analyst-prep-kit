/* Progress sync: one row per saved-progress key in user_progress.
   Rules: never upload unless the account was read first; merge, never blind overwrite;
   API keys and display settings are never synced. */
(function () {
  const KEYS = ['sqlkit.progress.v1', 'xlkit.progress.v1', 'tabkit.progress.v1', 'epk', 'ppk', 'tpk', 'spk', 'pbikt-v1', 'ipk', 'sim2', 'apk-final',
    'sqlSprint.v1', 'excelSprint.v1', 'tableauSprint.v1',
    'apk-projects-v1', 'apk-sql-drill-ladder', 'sqlDrill.v1', 'ss.progress',
    ...['epk', 'ppk', 'tpk', 'spk', 'pbikt'].flatMap((p) => ['-streak', '-recalls', '-recall-wins', '-last-visit'].map((s) => p + s))];
  // The drill saves one position per track, so its keys are matched by prefix.
  const RUNG = 'apk-sql-drill-rung-';
  const synced = (k) => KEYS.includes(k) || k.startsWith(RUNG);
  const SECRET = /api.?key|token|secret|password/i;
  const BASE = 'apk-cloud-base', OWNER = 'apk-cloud-owner', RELOADED = 'apk-cloud-reloaded';

  // Objects and lists are stored as JSON. Anything else stays the exact text the page saved.
  const read = (k) => {
    const text = localStorage.getItem(k);
    if (text === null) return null;
    try { const v = JSON.parse(text); if (v !== null && typeof v === 'object') return v; } catch (e) { /* plain text */ }
    return text;
  };
  const write = (k, v) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
  const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
    : isObj(v) ? '{' + Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
    : JSON.stringify(v === undefined ? null : v);
  const same = (a, b) => (a === undefined) === (b === undefined) && canon(a) === canon(b);
  const strip = (v) => Array.isArray(v) ? v.map(strip)
    : isObj(v) ? Object.fromEntries(Object.entries(v).filter(([k]) => !SECRET.test(k)).map(([k, x]) => [k, strip(x)])) : v;

  // Three-way merge: base = last synced copy, a = this device, b = account.
  function merge(base, a, b) {
    if (same(a, b)) return a;
    if (base !== undefined) {
      if (same(a, base)) return b;
      if (same(b, base)) return a;
    }
    if (a === undefined || a === null) return b;
    if (b === undefined || b === null) return a;
    if (isObj(a) && isObj(b)) {
      const o = {};
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => {
        const v = merge(isObj(base) ? base[k] : undefined, a[k], b[k]);
        if (v !== undefined) o[k] = v;
      });
      return o;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      // Records with an id (saved projects) merge record by record, so edits and deletes hold.
      const byId = (l) => l.every((x) => isObj(x) && x.id !== undefined);
      if (byId(a) && byId(b)) {
        const map = (l) => Object.fromEntries((Array.isArray(l) && byId(l) ? l : []).map((x) => [x.id, x]));
        const m = merge(base === undefined ? undefined : map(base), map(a), map(b));
        return Object.values(m);
      }
      const seen = new Set(), out = [];
      [...b, ...a].forEach((x) => { const c = canon(x); if (!seen.has(c)) { seen.add(c); out.push(x); } });
      return out;
    }
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    // Counters saved as text ("12"): keep the higher one.
    if (/^\d+$/.test(a) && /^\d+$/.test(b)) return Number(a) > Number(b) ? a : b;
    if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
    return b;
  }

  // SQL kit logs: two devices can reuse an id, so renumber repeats.
  function tidy(key, v) {
    if (key !== 'sqlkit.progress.v1' || !v) return v;
    [['att', 'attempt_id', 'na', 'attempted_at'], ['res', 'result_id', 'nr', 'finished_at']].forEach(([list, id, next, at]) => {
      if (!Array.isArray(v[list])) return;
      const ids = v[list].map((r) => r[id]);
      if (new Set(ids).size !== ids.length) {
        v[list] = v[list].slice().sort((x, y) => String(x[at]).localeCompare(String(y[at]))).map((r, i) => ({ ...r, [id]: i + 1 }));
        v[next] = v[list].length;
      }
    });
    return v;
  }

  let running = null, frozen = false;

  async function run(atLoad) {
    if (frozen) return true;
    const sb = await initSupabase();
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return false;
    const uid = session.user.id;

    const res = await sb.from('user_progress').select('kit_id,state')
      .eq('user_id', uid).like('kit_id', 'sync:%');
    if (res.error) throw res.error;
    const remote = {};
    res.data.forEach((r) => { remote[r.kit_id.slice(5)] = r.state.v; });

    // A different account on this device starts from its own saved copy.
    const owner = localStorage.getItem(OWNER);
    const switched = !!owner && owner !== uid;
    if (switched && !atLoad) return false;
    const stored = read(BASE);
    const base = stored && stored.uid === uid ? stored.keys : {};

    const rows = [], writes = [], nextBase = { ...base };
    const keys = new Set([...KEYS, ...Object.keys(localStorage), ...Object.keys(remote), ...Object.keys(base)].filter(synced));
    for (const k of keys) {
      const raw = read(k);
      const local = switched || raw === null ? undefined : strip(raw);
      const prior = raw === null || switched ? undefined : base[k];
      const theirs = remote[k];
      // Mid-session, leave keys another device changed until the next page load.
      if (!atLoad && theirs !== undefined && !same(theirs, base[k])) continue;
      // Saved before, gone now, account unchanged: the learner reset it. null records that.
      const reset = !switched && raw === null && k in base && theirs !== null && same(theirs, base[k]);
      const out = reset ? null : tidy(k, merge(prior, local, theirs));
      if (out === undefined) { if (switched) writes.push([k, null]); continue; }
      if (!same(out, theirs)) {
        rows.push({ user_id: uid, kit_id: 'sync:' + k, lesson_id: 0, drill_id: 'state', state: { v: out }, last_updated: new Date().toISOString() });
      }
      if (out === null) { if (raw !== null) writes.push([k, null]); }
      else if (!same(out, local)) writes.push([k, isObj(out) && isObj(raw) && !switched ? { ...secretsOf(raw), ...out } : out]);
      if (out === null) delete nextBase[k]; else nextBase[k] = out;
    }

    if (rows.length) {
      const up = await sb.from('user_progress').upsert(rows, { onConflict: 'user_id,kit_id,lesson_id,drill_id' });
      if (up.error) throw up.error;
    }
    // Just reloaded: apply later rather than loop, and keep the old base for those keys.
    const wait = writes.length && Date.now() - Number(sessionStorage.getItem(RELOADED + uid + location.pathname) || 0) < 15000;
    if (wait) {
      if (switched) return true;
      writes.forEach(([k]) => { if (k in base) nextBase[k] = base[k]; else delete nextBase[k]; });
      writes.length = 0;
    }
    writes.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : write(k, v));
    localStorage.setItem(BASE, JSON.stringify({ uid, keys: nextBase }));
    localStorage.setItem(OWNER, uid);

    // The page already holds old progress in memory: block its saves and reload.
    if (writes.length) {
      frozen = true;
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (!(this === localStorage && synced(k))) set.call(this, k, v); };
      sessionStorage.setItem(RELOADED + uid + location.pathname, String(Date.now()));
      location.reload();
    }
    return true;
  }

  function secretsOf(o) { return Object.fromEntries(Object.entries(o).filter(([k]) => SECRET.test(k))); }

  // One sync at a time. Reports status to any listener on the page.
  function sync(atLoad) {
    if (running) return running;
    const tell = (status) => document.dispatchEvent(new CustomEvent('apk-sync-status', { detail: status }));
    running = run(atLoad)
      .then((ok) => { if (ok) tell('saved'); return ok; })
      .catch((e) => { console.error('Progress sync failed:', e.message || e); tell('error'); return false; })
      .finally(() => { running = null; });
    return running;
  }

  window.apkCloud = { sync, merge };

  sync(true);
  setInterval(() => { if (!document.hidden) sync(false); }, 20000);
  document.addEventListener('visibilitychange', () => sync(false));
})();
