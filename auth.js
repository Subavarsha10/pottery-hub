// ============================================================
// AUTH — auth.js
// ============================================================

let currentUser = null;

// Check session on load
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Wipe any stale/expired Supabase auth tokens to prevent 400 on session refresh
    Object.keys(localStorage)
      .filter(k => k.startsWith('sb-') && k.includes('-auth-token'))
      .forEach(k => {
        try {
          const parsed = JSON.parse(localStorage.getItem(k));
          const expiresAt = parsed?.expires_at;
          if (!expiresAt || Date.now() / 1000 > expiresAt) localStorage.removeItem(k);
        } catch { localStorage.removeItem(k); }
      });

    const { data: { session }, error } = await supabaseClient.auth.getSession();

    // If session exists but is invalid, force a full sign-out to prevent refresh loop 400s
    if (error || (session && !session.user)) {
      await supabaseClient.auth.signOut();
      return;
    }

    if (session?.user) setUser(session.user);
    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (session?.user) setUser(session.user);
      else clearUser();
    });
  } catch (e) {
    // Supabase not configured — demo mode
    try { await supabaseClient.auth.signOut(); } catch {}
  }
});

function setUser(user) {
  currentUser = user;
  const btn = document.getElementById('authBtn');
  if (btn) {
    const name = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Account';
    btn.textContent = `👤 ${name}`;
    btn.onclick = handleLogout;
  }
}

function clearUser() {
  currentUser = null;
  const btn = document.getElementById('authBtn');
  if (btn) { btn.textContent = 'Login'; btn.onclick = openAuth; }
}

// Open/close modal
function openAuth() {
  document.getElementById('authModal')?.classList.add('open');
  clearAuthMsg();
}

function closeAuth() {
  document.getElementById('authModal')?.classList.remove('open');
}

function switchToSignup() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('signupForm').style.display = 'block';
  document.getElementById('authTitle').textContent = 'Create Account';
  clearAuthMsg();
}

function switchToLogin() {
  document.getElementById('signupForm').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('authTitle').textContent = 'Login';
  clearAuthMsg();
}

function showAuthMsg(msg, type = 'error') {
  const el = document.getElementById('authMsg');
  if (!el) return;
  el.textContent = msg;
  el.className = `auth-msg ${type}`;
}

function clearAuthMsg() {
  const el = document.getElementById('authMsg');
  if (el) { el.textContent = ''; el.className = 'auth-msg'; }
}

async function handleLogin() {
  const email = document.getElementById('loginEmail')?.value?.trim();
  const password = document.getElementById('loginPass')?.value;

  if (!email || !password) { showAuthMsg('Please fill in all fields.'); return; }

  try {
    const { data, error } = await  supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    showAuthMsg('Login successful! ✓', 'success');
    setTimeout(closeAuth, 1000);
    showToast('Welcome back! 🏺');
  } catch (e) {
    if (e.message?.includes('fetch') || e.message?.includes('network')) {
      showAuthMsg('⚠️ Demo mode: Supabase not configured. Configure supabase-config.js to enable auth.', 'error');
    } else if (e.message?.includes('Invalid login credentials') || e.status === 400) {
      showAuthMsg('❌ Incorrect email or password. Please try again.');
    } else if (e.message?.includes('Email not confirmed')) {
      showAuthMsg('📧 Please confirm your email address before logging in. Check your inbox.');
    } else {
      showAuthMsg(e.message || 'Login failed. Check your credentials.');
    }
  }
}

async function handleSignup() {
  const name = document.getElementById('signupName')?.value?.trim();
  const email = document.getElementById('signupEmail')?.value?.trim();
  const password = document.getElementById('signupPass')?.value;

  if (!name || !email || !password) { showAuthMsg('Please fill in all fields.'); return; }
  if (password.length < 6) { showAuthMsg('Password must be at least 6 characters.'); return; }

  try {
    const { data, error } = await  supabaseClient.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } }
    });
    if (error) throw error;
    showAuthMsg('Account created! Check your email to confirm. ✓', 'success');
    showToast('Welcome to Potty Hub! 🏺');
  } catch (e) {
    if (e.message?.includes('fetch') || e.message?.includes('network')) {
      showAuthMsg('⚠️ Demo mode:  supabaseClient not configured. Configure supabase-config.js to enable auth.', 'error');
    } else {
      showAuthMsg(e.message || 'Signup failed. Please try again.');
    }
  }
}

async function handleLogout() {
  try {
    await supabaseClient.auth.signOut();
  } catch (e) {}
  clearUser();
  showToast('Logged out successfully');
}

// Close modal on overlay click
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('authModal');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAuth();
    });
  }
});