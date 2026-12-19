import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * New page starts at the top; links like /colleges#proposal scroll to that section.
 * "← Back to …" links from Join/Login pass `state.restoreScroll` to return the
 * visitor to where they were on that page.
 */
export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  const restore = state && typeof state.restoreScroll === 'number' ? state.restoreScroll : 0;
  useLayoutEffect(() => {
    if (restore > 0) {
      // The page may still be laying out (images, fonts): retry for a few frames.
      let tries = 0;
      let id = 0;
      const go = () => {
        window.scrollTo(0, restore);
        if (Math.abs(window.scrollY - restore) > 2 && tries++ < 30) id = requestAnimationFrame(go);
      };
      go();
      return () => cancelAnimationFrame(id);
    }
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return undefined;
      }
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash, restore]);
  return null;
}
