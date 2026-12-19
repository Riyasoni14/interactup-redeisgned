import { useEffect, useId, useState } from 'react';
import SmartLink from './SmartLink.jsx';
import { useAuth } from '../lib/auth.jsx';

/**
 * Hamburger menu for phones and tablets (below the `nav` breakpoint, 1100px).
 * On wider screens it renders nothing visible, so the desktop header is untouched.
 *
 * The parent header must be `max-nav:relative` so the panel drops down beneath it.
 *
 * Props:
 *   links  – [{ label, href, active }]
 *   theme  – colours, so the menu matches the header it sits in
 */
export const DARK_MENU = {
  panelBg: '#11120D',
  ink: '#FAF4F0',
  muted: '#D8CFBC',
  line: '#26271F',
  accent: '#5B7CFF',
  btnLine: '#565449',
  joinBg: '#5B7CFF',
  joinFg: '#11120D',
};

export const LIGHT_MENU = {
  panelBg: '#F1E6DF',
  ink: '#11120D',
  muted: '#5A574C',
  line: '#DACBC1',
  accent: '#3550D9',
  btnLine: '#11120D',
  joinBg: '#11120D',
  joinFg: '#F1E6DF',
};

export default function MobileMenu({ links, theme = DARK_MENU, joinBackground }) {
  const [open, setOpen] = useState(false);
  const auth = useAuth();
  const signedIn = !!(auth && auth.session);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 68.75rem)').matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="nav:hidden inline-flex items-center justify-center w-[44px] h-[44px] p-0 rounded-[999px] bg-transparent cursor-pointer"
        style={{ border: `1px solid ${theme.btnLine}`, color: theme.ink }}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {open ? (
        <div
          id={panelId}
          className="nav:hidden absolute left-0 right-0 top-full z-[40] p-[8px_20px_24px] md:px-[48px] [box-shadow:0_24px_48px_rgba(0,0,0,0.35)] [font-family:Inter,_system-ui,_sans-serif]"
          style={{ background: theme.panelBg, borderBottom: `1px solid ${theme.line}` }}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((l) => (
              <SmartLink
                key={l.href}
                href={l.href}
                onClick={close}
                aria-current={l.active ? 'page' : undefined}
                className="flex items-center justify-between min-h-[52px] no-underline text-[18px]"
                style={{
                  color: l.active ? theme.ink : theme.muted,
                  fontWeight: l.active ? 700 : 500,
                  borderBottom: `1px solid ${theme.line}`,
                }}
              >
                {l.label}
                {l.active ? <span className="w-[8px] h-[8px] rounded-[999px]" style={{ background: theme.accent }} aria-hidden="true" /> : null}
              </SmartLink>
            ))}
          </nav>
          <div className="flex gap-[10px] mt-[20px]">
            {signedIn ? (
              <button
                type="button"
                onClick={() => { close(); auth.signOut(); }}
                className="flex-1 flex items-center justify-center min-h-[48px] rounded-[999px] no-underline font-semibold text-[15px] bg-transparent cursor-pointer [font-family:inherit]"
                style={{ color: theme.ink, border: `1px solid ${theme.btnLine}` }}
              >
                Log out
              </button>
            ) : (
              <SmartLink
                href="/login"
                onClick={close}
                className="flex-1 flex items-center justify-center min-h-[48px] rounded-[999px] no-underline font-semibold text-[15px]"
                style={{ color: theme.ink, border: `1px solid ${theme.btnLine}` }}
              >
                Log in
              </SmartLink>
            )}
            <SmartLink
              href={signedIn ? '/login' : '/join'}
              onClick={close}
              className="flex-1 flex items-center justify-center min-h-[48px] rounded-[999px] no-underline font-bold text-[15px]"
              style={{ background: joinBackground || theme.joinBg, color: theme.joinFg }}
            >
              {signedIn ? 'My applications' : 'Join free'}
            </SmartLink>
          </div>
        </div>
      ) : null}
    </>
  );
}
