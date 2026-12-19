import { useLocation } from 'react-router-dom';
import SmartLink from './SmartLink.jsx';
import { resolveReturn } from '../lib/returnPath.js';

/**
 * "← Back to About" link for the Join/Login headers.
 * Returns to the page (and scroll position) the visitor came from;
 * falls back to the homepage with "← Return to website".
 */
export default function BackLink({ savedFrom, className }) {
  const location = useLocation();
  const back = resolveReturn(location.state, savedFrom);
  return (
    <SmartLink className={className} href={back.path} state={{ restoreScroll: back.scrollY }}>
      {back.label}
    </SmartLink>
  );
}
