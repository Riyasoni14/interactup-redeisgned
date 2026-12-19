import { Link, useLocation } from 'react-router-dom';
import { isAuthPath, rememberReturn } from '../lib/returnPath.js';

/**
 * Internal paths ("/programs") use React Router; everything else stays a normal <a>.
 * Links to /join or /login also carry the current page as `state.from`,
 * so those pages can offer "← Back to <page>".
 */
export default function SmartLink({ href, children, onClick, state, ...rest }) {
  const location = useLocation();
  if (typeof href === 'string' && href.startsWith('/')) {
    const here = location.pathname + location.search + location.hash;
    const toAuth = isAuthPath(href) && !isAuthPath(location.pathname);
    // Login → Join (or back): keep the page the visitor originally came from.
    const passOn = isAuthPath(href) && isAuthPath(location.pathname) && location.state && location.state.from;
    const linkState = toAuth ? { ...(state || {}), from: here } : passOn ? { ...(state || {}), from: location.state.from } : state;
    const handleClick = (e) => {
      if (onClick) onClick(e);
      if (toAuth && !e.defaultPrevented) rememberReturn(here, window.scrollY);
    };
    return (
      <Link to={href} state={linkState} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
