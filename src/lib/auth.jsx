import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase, supabaseConfigured, NOT_CONNECTED_MESSAGE } from './supabase.js';

/*
  Who is logged in, shared with every page.

  auth = {
    configured  – false when .env.local is missing (nothing account-related works)
    ready       – false until we know whether someone is logged in
    session     – Supabase session (null when logged out)
    user        – Supabase user (id, email)
    profile     – their row in public.profiles, or null if they verified an
                  email but haven't finished registering
    isAdmin     – true only if public.user_roles says so (enforced again by the database)
    refresh()   – reload profile/role after a change
    signOut()
  }

  Logging in uses Supabase Auth's email one-time codes. The session is kept
  in the browser's storage by Supabase, so students stay logged in between visits.
*/

const AuthContext = createContext(null);
const DRAFT_KEY = 'iu-apply';

const EMPTY = { ready: true, session: null, user: null, profile: null, isAdmin: false };

export function AuthProvider({ children }) {
  const [state, setState] = useState(supabaseConfigured ? { ...EMPTY, ready: false } : EMPTY);

  const load = useCallback(async (session) => {
    if (!session) { setState(EMPTY); return; }
    const uid = session.user.id;
    const [p, r] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', uid).maybeSingle(),
      supabase.from('user_roles').select('role').eq('user_id', uid),
    ]);
    setState({
      ready: true,
      session,
      user: session.user,
      profile: p.data || null,
      isAdmin: (r.data || []).some((x) => x.role === 'admin'),
    });
  }, []);

  useEffect(() => {
    if (!supabase) return undefined;
    let alive = true;
    // Fires once straight away with the saved session (if any), then on every login/logout.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // Supabase advises not to await other Supabase calls inside this callback.
      setTimeout(() => { if (alive) load(session); }, 0);
    });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, [load]);

  const refresh = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.auth.getSession();
    await load(data.session);
  }, [load]);

  const signOut = useCallback(async () => {
    // A half-finished application holds personal details; don't leave it on a shared computer.
    try { window.localStorage.removeItem(DRAFT_KEY); } catch (e) { /* storage blocked */ }
    if (supabase) await supabase.auth.signOut({ scope: 'local' });
    setState(EMPTY);
  }, []);

  const value = useMemo(() => ({ ...state, configured: supabaseConfigured, refresh, signOut }), [state, refresh, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

/** For class components (most pages): `auth` as a render prop. */
export const AuthConsumer = AuthContext.Consumer;

/** For class-component pages: adds `auth`, `navigate` and `location` props. */
export function withAuth(Component) {
  function WithAuth(props) {
    const auth = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    return <Component {...props} auth={auth} navigate={navigate} location={location} />;
  }
  WithAuth.displayName = 'withAuth(' + (Component.displayName || Component.name) + ')';
  return WithAuth;
}

/* ---------------- Account actions (all real Supabase calls) ---------------- */

function requireClient() {
  if (!supabase) throw new Error(NOT_CONNECTED_MESSAGE);
}

/** Before sending a sign-up code: is this email or WhatsApp number already registered? */
export async function checkRegistration(email, whatsapp) {
  requireClient();
  const { data, error } = await supabase.rpc('check_registration', { p_email: email || '', p_whatsapp: whatsapp || '' });
  if (error) throw new Error(friendlyError(error));
  return { emailTaken: !!data?.email_taken, whatsappTaken: !!data?.whatsapp_taken };
}

/** Email a 6-digit code. `createAccount` is true when registering, false when logging in. */
export async function sendEmailCode(email, { createAccount }) {
  requireClient();
  const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: createAccount } });
  if (error) throw new Error(friendlyError(error));
}

/** Check the code. On success Supabase stores the session (the student is now logged in). */
export async function verifyEmailCode(email, code) {
  requireClient();
  const { data, error } = await supabase.auth.verifyOtp({ email, token: code, type: 'email' });
  if (error) throw new Error(friendlyError(error));
  return data.session;
}

/**
 * Create (first time) or update the logged-in student's profile.
 * `fields` = { name, phone (10 digits), college, city, role }.
 * The email is filled in by the database from the verified login.
 */
export async function saveProfile(userId, fields) {
  requireClient();
  const found = await supabase.from('profiles').select('id').eq('id', userId).maybeSingle();
  if (found.error) throw new Error(friendlyError(found.error));
  const exists = !!found.data;
  const row = {
    full_name: fields.name,
    whatsapp: fields.phone,
    college: fields.college,
    city: fields.city,
    persona: fields.role || null,
  };
  const q = exists
    ? supabase.from('profiles').update(row).eq('id', userId)
    : supabase.from('profiles').insert({ id: userId, ...row });
  const { error } = await q;
  if (error) {
    if (error.code === '23505' && /whatsapp/i.test(error.message)) {
      const e = new Error('This WhatsApp number is already registered with another account.');
      e.field = 'phone';
      throw e;
    }
    throw new Error(friendlyError(error));
  }
}

/** Turn Supabase errors into short sentences a student can act on. */
export function friendlyError(error) {
  const msg = (error && (error.message || String(error))) || '';
  const code = (error && error.code) || '';
  if (/expired|invalid.*(otp|token)|token.*(invalid|expired)|otp_expired/i.test(msg + ' ' + code)) {
    return 'That code is wrong or has expired. Check it, or go back and send a new one.';
  }
  const wait = msg.match(/after (\d+) seconds?/i);
  if (wait) return 'Please wait ' + wait[1] + ' seconds before asking for another code.';
  if (/rate limit|too many/i.test(msg) || code === 'over_email_send_rate_limit' || error?.status === 429) {
    return 'Too many codes were requested. Please wait a few minutes and try again.';
  }
  if (/signups not allowed|otp_disabled|user not found/i.test(msg + ' ' + code)) {
    return "We couldn't find an account with this email.";
  }
  if (/failed to fetch|network|load failed/i.test(msg)) {
    return "We couldn't reach the server. Check your internet connection and try again.";
  }
  if (/error sending|smtp|email.*(send|deliver)/i.test(msg)) {
    return "We couldn't send the email just now. Please try again in a minute.";
  }
  return msg || 'Something went wrong. Please try again.';
}
