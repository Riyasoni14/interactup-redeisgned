/*
  Remembers which page sent the visitor to Log in or Join, so the
  "← Back to …" link can take them there again.

  How it works:
  - SmartLink adds `state: { from: "/about?x=1#y" }` (React Router navigation
    state) to every link that goes to /join or /login, and saves the same path
    plus the scroll position in sessionStorage.
  - Join and Login read it with resolveReturn(). The sessionStorage copy is only
    used after a page reload, or for the Join → pick programs → Join round trip.
  - Only internal paths ("/…") are ever accepted, never other websites.
*/

const KEY = 'iu-return';

const LABELS = {
  '/': 'Home',
  '/programs': 'Programs',
  '/find-your-circle': 'Find your circle',
  '/events': 'Events',
  '/speaker-booth': 'Speaker Booth',
  '/colleges': 'For Colleges',
  '/about': 'About',
  '/impact': 'Impact',
  '/streak-ladder': 'Streak ladder',
  '/partners': 'Partners',
  '/verify': 'Verify',
  '/faq': 'FAQ',
  '/contact': 'Contact',
  '/privacy': 'Privacy policy',
  '/terms': 'Terms of use',
};

const AUTH_PAGES = ['/join', '/login'];

function pathOnly(path) {
  const p = String(path).split(/[?#]/)[0].replace(/\/+$/, '');
  return p || '/';
}

/** Internal path on this site only: "/about" yes; "//evil.com", "https://…", "/\\evil" no. */
export function isSafePath(path) {
  return (
    typeof path === 'string' &&
    path.startsWith('/') &&
    !path.startsWith('//') &&
    !path.startsWith('/\\') &&
    !/[\u0000-\u001f\s]/.test(path) &&
    path.length < 500
  );
}

export function isAuthPath(path) {
  return AUTH_PAGES.includes(pathOnly(path));
}

/** A page we know the name of, and that is not Join/Login itself. */
function isReturnable(path) {
  return isSafePath(path) && !isAuthPath(path) && Object.prototype.hasOwnProperty.call(LABELS, pathOnly(path));
}

/** Called by SmartLink when a link to /join or /login is clicked. */
export function rememberReturn(path, scrollY = 0) {
  if (!isReturnable(path)) return;
  try {
    const prev = JSON.parse(window.sessionStorage.getItem(KEY) || 'null') || {};
    // Scroll positions are kept per page, so the Join → programs → Join round trip
    // does not lose the position on the page the visitor started from.
    const scroll = { ...(prev.scroll || {}), [path]: Math.max(0, Math.round(scrollY)) };
    window.sessionStorage.setItem(KEY, JSON.stringify({ path, scroll }));
  } catch (e) {}
}

function stored() {
  try {
    const v = JSON.parse(window.sessionStorage.getItem(KEY) || 'null');
    return v && isReturnable(v.path) ? v : null;
  } catch (e) {
    return null;
  }
}

function wasReload() {
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    return !!nav && nav.type === 'reload';
  } catch (e) {
    return false;
  }
}

/**
 * Where "Back" should go.
 * @param routeState  location.state of the Join/Login page
 * @param savedFrom   origin saved with an application in progress (Join only)
 * @returns {{ path: string, scrollY: number, label: string }}
 */
export function resolveReturn(routeState, savedFrom) {
  const keep = stored();
  const fromRoute = routeState && isReturnable(routeState.from) ? routeState.from : null;
  // Coming back to Join from the "pick programs" step: keep the page the application started from.
  const roundTrip = isReturnable(savedFrom) && (!fromRoute || pathOnly(fromRoute) === '/programs');
  let path = null;
  if (roundTrip) path = savedFrom;
  else if (fromRoute) path = fromRoute;
  else if (keep && wasReload()) path = keep.path;

  if (!path) return { path: '/', scrollY: 0, label: '← Return to website' };
  const scrollY = (keep && keep.scroll && keep.scroll[path]) || 0;
  return { path, scrollY, label: '← Back to ' + LABELS[pathOnly(path)] };
}
