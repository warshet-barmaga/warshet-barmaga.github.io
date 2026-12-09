// Student sign-in and progress, client-side only. Nothing here runs for a visitor
// who does not click, and a failure (offline, blocked CDN) leaves the page as it is.

const SUPABASE_URL = 'https://cocqmkcnvzcgobakwuvg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_5OQzlYkGSH168sNlRg7KZQ_zPZqj8Xt';
const COURSE_ID = 'linux-devops';
const STORAGE_PREFIX = 'sb-cocqmkcnvzcgobakwuvg-';

let clientPromise = null;

function client() {
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
        },
      })
    );
  }
  return clientPromise;
}

/** the page URL without the OAuth code/state, so the redirect comes back clean */
const returnUrl = () => window.location.origin + window.location.pathname;

const displayName = (user) => {
  const m = user?.user_metadata ?? {};
  return m.full_name || m.name || m.user_name || m.preferred_username || (user?.email || '').split('@')[0] || '';
};
const avatarUrl = (user) => {
  const m = user?.user_metadata ?? {};
  return m.avatar_url || m.picture || '';
};

function paintAuth(root, user) {
  const out = root.querySelector('[data-signin]');
  const signed = root.querySelector('[data-signed-in]');
  if (!out || !signed) return;
  const on = Boolean(user);
  out.hidden = on;
  signed.hidden = !on;
  if (!on) return;
  const name = root.querySelector('[data-name]');
  const img = root.querySelector('[data-avatar]');
  if (name) name.textContent = displayName(user);
  if (img) {
    const src = avatarUrl(user);
    if (src) {
      img.src = src;
      img.hidden = false;
    } else {
      img.hidden = true;
    }
  }
}

async function initAuth(roots) {
  const sb = await client();
  const apply = (session) => roots.forEach((root) => paintAuth(root, session?.user ?? null));

  const { data } = await sb.auth.getSession();
  apply(data.session);
  sb.auth.onAuthStateChange((_event, session) => apply(session));

  roots.forEach((root) => {
    root.querySelector('[data-signin]')?.addEventListener('click', () => {
      sb.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: returnUrl() } });
    });
    root.querySelector('[data-signout]')?.addEventListener('click', async () => {
      await sb.auth.signOut();
      window.location.reload();
    });
  });
}

async function initLesson(root) {
  const slug = root.dataset.lesson;
  const total = Number(root.dataset.total || 0);
  const btn = root.querySelector('[data-complete]');
  const bar = root.querySelector('[data-bar]');
  const count = root.querySelector('[data-count]');
  const hint = root.querySelector('[data-hint]');
  const signedCopy = root.dataset.signedCopy || '';
  const signedOutCopy = root.dataset.signedOutCopy || '';
  if (!slug) return;

  const sb = await client();
  let user = null;

  const refresh = async () => {
    const { data } = await sb.auth.getSession();
    user = data.session?.user ?? null;
    root.dataset.state = user ? 'in' : 'out';
    if (hint) hint.textContent = user ? signedCopy : signedOutCopy;

    if (!user) {
      if (btn) {
        btn.textContent = btn.dataset.label || btn.textContent;
        btn.dataset.done = '0';
        btn.disabled = false;
      }
      if (bar) bar.style.width = '0%';
      if (count) count.textContent = `0 / ${total}`;
      return;
    }

    const { data: rows } = await sb
      .from('lesson_progress')
      .select('lesson_slug')
      .eq('course_id', COURSE_ID)
      .eq('user_id', user.id);

    const done = new Set((rows ?? []).map((r) => r.lesson_slug));
    const isDone = done.has(slug);

    if (btn) {
      btn.dataset.done = isDone ? '1' : '0';
      btn.textContent = isDone ? (btn.dataset.doneLabel || btn.textContent) : (btn.dataset.label || btn.textContent);
    }
    if (count) count.textContent = `${done.size} / ${total}`;
    if (bar) bar.style.width = total ? `${Math.min(100, Math.round((done.size / total) * 100))}%` : '0%';
  };

  const failText = root.dataset.failCopy || '';

  btn?.addEventListener('click', async () => {
    if (!user) {
      sb.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: returnUrl() } });
      return;
    }
    btn.disabled = true;
    let failed = false;
    const stamp = new Date().toISOString();
    // filters go after the verb: postgrest-js only exposes update/delete on the table builder
    const rows = () => sb.from('lesson_progress');
    const narrow = (q) => q.eq('user_id', user.id).eq('course_id', COURSE_ID).eq('lesson_slug', slug);

    try {
      if (btn.dataset.done === '1') {
        const { error } = await narrow(rows().delete());
        if (error) throw error;
      } else {
        const { data: updated, error } = await narrow(rows().update({ completed_at: stamp })).select('lesson_slug');
        if (error) throw error;
        if (!updated || updated.length === 0) {
          const { error: insertError } = await rows().insert({
            user_id: user.id,
            course_id: COURSE_ID,
            lesson_slug: slug,
            completed_at: stamp,
          });
          if (insertError) throw insertError;
        }
      }
    } catch (error) {
      failed = true;
      console.warn('progress write failed', error);
      if (hint && failText) hint.textContent = failText;
    } finally {
      btn.disabled = false;
    }
    if (!failed) await refresh();
  });

  await refresh();
  sb.auth.onAuthStateChange(() => refresh());
}

/**
 * Signed-out visitors should not pay for the SDK. If there is no stored session
 * and no OAuth callback in the URL, the markup is already correct: only wire the
 * sign-in click, which loads the SDK the moment someone actually asks for it.
 */
function looksSignedIn() {
  try {
    if (/(?:^|[?#&])(code|access_token)=/.test(window.location.search + window.location.hash)) return true;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      if ((window.localStorage.key(i) || '').startsWith(STORAGE_PREFIX)) return true;
    }
    return false;
  } catch {
    return true;
  }
}

function wireSignInOnly(roots) {
  roots.forEach((root) => {
    const go = async () => {
      try {
        const sb = await client();
        await sb.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: returnUrl() } });
      } catch (error) {
        console.warn('sign-in unavailable', error);
      }
    };
    root.querySelectorAll('[data-signin], [data-complete]').forEach((el) => el.addEventListener('click', go));
  });
}

async function boot() {
  const authRoots = Array.from(document.querySelectorAll('[data-auth]'));
  const lessonRoots = Array.from(document.querySelectorAll('[data-lesson-progress]'));
  if (!authRoots.length && !lessonRoots.length) return;
  if (!looksSignedIn()) {
    wireSignInOnly([...authRoots, ...lessonRoots]);
    return;
  }
  try {
    if (authRoots.length) await initAuth(authRoots);
    if (lessonRoots.length) await Promise.all(lessonRoots.map((root) => initLesson(root)));
  } catch (error) {
    // keep the page usable: leave the static markup alone
    console.warn('student progress unavailable', error);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
