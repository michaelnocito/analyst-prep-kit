// ============================================================================
// SUPABASE AUTH & PROGRESS SYNC LAYER
// Analyst Prep Kit - Cross-Device Progress Sync
// ============================================================================

// Configuration - REPLACE WITH YOUR PROJECT URL AND ANON KEY
const SUPABASE_CONFIG = {
  url: 'https://liiivtbyyawueboeavmw.supabase.co',
  anonKey: 'sb_publishable_O-6hDpC3l1KdDtHpcv6JVw_O5dSJQor', // Supabase publishable key — safe in the browser with RLS enabled
};

// Initialize Supabase client (requires supabase-js library loaded first)
const APK_ASSETS = document.currentScript.src;
let supabaseClient = null;
let supabaseLoading = null;

// Read the email-link result now: the Supabase client clears the URL hash when it starts.
const APK_AUTH_LINK = (() => {
  const h = new URLSearchParams(location.hash.slice(1));
  return { recovery: h.get('type') === 'recovery', error: h.get('error_description') };
})();

// One shared load, so simultaneous callers get the same client.
function initSupabase() {
  if (supabaseClient) return Promise.resolve(supabaseClient);
  if (supabaseLoading) return supabaseLoading;

  supabaseLoading = new Promise((resolve, reject) => {
    const create = () => {
      supabaseClient = window.supabase.createClient(
        SUPABASE_CONFIG.url,
        SUPABASE_CONFIG.anonKey
      );
      resolve(supabaseClient);
    };
    if (window.supabase) return create();
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = create;
    script.onerror = () => {
      supabaseLoading = null;
      script.remove();
      reject(new Error('Could not reach the sign-in service. Check your connection and try again.'));
    };
    document.head.appendChild(script);
  });

  return supabaseLoading;
}

// ============================================================================
// AUTHENTICATION FUNCTIONS
// ============================================================================

async function signUpWithEmail(email, password) {
  const sb = await initSupabase();
  const { data, error } = await sb.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error('Sign up error:', error.message);
    return { success: false, error: error.message };
  }

  // Supabase hides "already registered" behind a user with no identities.
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    return { success: false, error: 'That email already has an account. Sign in or reset your password.' };
  }

  return { success: true, user: data.user, signedIn: !!data.session };
}

async function sendPasswordReset(email) {
  const sb = await initSupabase();
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: location.origin + location.pathname,
  });
  return error ? { success: false, error: error.message } : { success: true };
}

// currentPassword is omitted for reset links and for accounts that have no password yet.
async function updatePassword(newPassword, currentPassword) {
  const sb = await initSupabase();
  if (currentPassword) {
    const user = await getCurrentUser();
    const check = await sb.auth.signInWithPassword({ email: user.email, password: currentPassword });
    if (check.error) return { success: false, error: 'Current password is incorrect' };
  }
  const { error } = await sb.auth.updateUser({ password: newPassword });
  return error ? { success: false, error: error.message } : { success: true };
}

async function signInWithEmail(email, password) {
  const sb = await initSupabase();
  const { data, error } = await sb.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error.message);
    return { success: false, error: error.message };
  }

  // Store session in localStorage
  localStorage['apk-session'] = JSON.stringify({
    user: data.user,
    session: data.session,
  });

  return { success: true, user: data.user };
}

async function signInWithGoogle() {
  const sb = await initSupabase();
  const { data, error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.href,
    },
  });

  if (error) {
    console.error('Google sign in error:', error.message);
    return { success: false, error: error.message };
  }

  return { success: true };
}

async function signOut() {
  const sb = await initSupabase();
  if (window.apkCloud) await window.apkCloud.sync(false);
  await sb.auth.signOut();
  localStorage.removeItem('apk-session');
  return true;
}

async function getCurrentUser() {
  const sb = await initSupabase();
  const { data: { user } } = await sb.auth.getUser();
  return user;
}

async function isAuthenticated() {
  const user = await getCurrentUser();
  return !!user;
}

// ============================================================================
// PROGRESS SYNC FUNCTIONS
// ============================================================================

// Sync progress when lesson/drill is completed
async function syncProgress(kitId, lessonId, drillId, state) {
  const sb = await initSupabase();
  const user = await getCurrentUser();

  if (!user) {
    console.log('Not authenticated, saving locally only');
    return false;
  }

  try {
    const { error } = await sb
      .from('user_progress')
      .upsert({
        user_id: user.id,
        kit_id: kitId,
        lesson_id: lessonId,
        drill_id: drillId || null,
        state: state,
        last_updated: new Date().toISOString(),
      }, {
        onConflict: 'user_id,kit_id,lesson_id,drill_id',
      });

    if (error) {
      console.error('Sync error:', error);
      return false;
    }

    console.log(`✓ Synced ${kitId} lesson ${lessonId}`);
    return true;
  } catch (err) {
    console.error('Sync exception:', err);
    return false;
  }
}

// Fetch user's progress for a kit on load
async function fetchKitProgress(kitId) {
  const sb = await initSupabase();
  const user = await getCurrentUser();

  if (!user) return {};

  try {
    const { data, error } = await sb
      .from('user_progress')
      .select('lesson_id,drill_id,state')
      .eq('user_id', user.id)
      .eq('kit_id', kitId);

    if (error) throw error;

    // Convert array to object: {lessonId: {drillId: state}}
    const progress = {};
    data.forEach(row => {
      if (!progress[row.lesson_id]) progress[row.lesson_id] = {};
      progress[row.lesson_id][row.drill_id || 'lesson'] = row.state;
    });

    console.log(`✓ Loaded ${kitId} progress for ${Object.keys(data).length} items`);
    return progress;
  } catch (err) {
    console.error('Fetch progress error:', err);
    return {};
  }
}

// ============================================================================
// PAID FEATURE GATE
// ============================================================================

async function hasInterviewPass() {
  const sb = await initSupabase();
  const user = await getCurrentUser();

  if (!user) return false;

  try {
    const { data, error } = await sb
      .from('user_entitlements')
      .select('has_interview_pass')
      .eq('user_id', user.id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return false; // No row found
      throw error;
    }

    return data?.has_interview_pass || false;
  } catch (err) {
    console.error('Entitlements check error:', err);
    return false;
  }
}

async function unlockInterviewPass(userId) {
  const sb = await initSupabase();

  // This should only be called from your backend after payment
  try {
    const { error } = await sb
      .from('user_entitlements')
      .update({
        has_interview_pass: true,
        unlocked_at: new Date().toISOString(),
      })
      .eq('user_id', userId);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Unlock error:', err);
    return false;
  }
}

// ============================================================================
// AUTH STATE LISTENER
// ============================================================================

async function onAuthStateChange(callback) {
  const sb = await initSupabase();

  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN') {
      callback('SIGNED_IN', session?.user);
    } else if (event === 'SIGNED_OUT') {
      callback('SIGNED_OUT', null);
    }
  });
}

// ============================================================================
// OFFLINE QUEUE (for when sync fails)
// ============================================================================

class SyncQueue {
  constructor() {
    this.queue = JSON.parse(localStorage['apk-sync-queue'] || '[]');
  }

  add(item) {
    this.queue.push(item);
    this.save();
  }

  save() {
    localStorage['apk-sync-queue'] = JSON.stringify(this.queue);
  }

  async flush() {
    const sb = await initSupabase();
    const user = await getCurrentUser();

    if (!user || this.queue.length === 0) return;

    for (const item of this.queue) {
      const { error } = await sb
        .from('user_progress')
        .upsert(item, { onConflict: 'user_id,kit_id,lesson_id,drill_id' });

      if (!error) {
        this.queue = this.queue.filter(q => q !== item);
      }
    }

    this.save();
  }
}

const syncQueue = new SyncQueue();

// ============================================================================
// FRAMED SHELL (SHELL-1)
// When a kit runs inside a parent page's iframe, the parent owns the auth surface:
// hide the kit's sign-in/log-out/email controls and the "All Kits" back button.
// Progress still writes to the same localStorage keys either way, so
// the parent's auto-complete and miss list keep working. Keep those keys identical.
// ============================================================================
(function () {
  let framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  if (!framed) return;
  document.documentElement.classList.add('apk-framed');
  const st = document.createElement('style');
  st.textContent = '.apk-framed #loginBtn,.apk-framed #logoutBtn,.apk-framed #changePwBtn,.apk-framed #userEmail,.apk-framed [title="Back to all kits"]{display:none !important}';
  document.head.appendChild(st);
})();

// Try to flush queued syncs on auth
onAuthStateChange(async (event) => {
  if (event === 'SIGNED_IN') {
    await syncQueue.flush();
  }
});

// Progress sync loads wherever sign-in loads.
(() => {
  const s = document.createElement('script');
  s.src = new URL('apk-cloud.js?v=3', APK_ASSETS).href;
  document.head.appendChild(s);
})();
