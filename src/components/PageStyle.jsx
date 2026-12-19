import { useLayoutEffect } from 'react';

/**
 * Adds a page's stylesheet (animations, hover effects, media queries) and its
 * Google Fonts to <head> while that page is on screen, and removes them when you
 * navigate away. Each page in the design had its own global CSS (body background,
 * link colours) and font set, so loading them all at once would make pages clash.
 */
export default function PageStyle({ id, css, fonts = [] }) {
  const fontKey = fonts.join('|');
  useLayoutEffect(() => {
    const added = fonts.map((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.pageStyle = id;
      document.head.appendChild(link);
      return link;
    });
    const el = document.createElement('style');
    el.dataset.pageStyle = id;
    el.textContent = '@layer pages {\n' + css + '\n}';
    document.head.appendChild(el);
    added.push(el);
    return () => added.forEach((node) => node.remove());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, css, fontKey]);
  return null;
}
