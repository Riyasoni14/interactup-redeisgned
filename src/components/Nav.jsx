import React from 'react';
import PageStyle from './PageStyle.jsx';
import SmartLink from './SmartLink.jsx';
import MobileMenu, { DARK_MENU, LIGHT_MENU } from './MobileMenu.jsx';
import { AuthConsumer } from '../lib/auth.jsx';
import css from '../styles/Nav.css?inline';

export default class Nav extends React.Component {
  state = {};

  renderVals() {
    const active = this.props.active ?? 'home';
    const light = this.props.tone === 'light';
    const items = [
      ['programs', 'Programs', '/programs'],
      ['events', 'Events', '/events'],
      ['booth', 'Speaker Booth', '/speaker-booth'],
      ['colleges', 'For Colleges', '/colleges'],
      ['partners', 'Partners', '/partners'],
      ['about', 'About', '/about']
    ];
    return {
      ...(light ? { bg: '#F1E6DF', line: '#DACBC1', ink: '#11120D', mark: '#3550D9', btnLine: '#11120D', joinBg: '#11120D', joinFg: '#F1E6DF' } : { bg: '#11120D', line: '#1F201A', ink: '#FAF4F0', mark: '#5B7CFF', btnLine: '#565449', joinBg: '#5B7CFF', joinFg: '#11120D' }),
      menuLinks: items.map(([key, label, href]) => ({ label, href, active: key === active })),
      menuTheme: light ? LIGHT_MENU : DARK_MENU,
      links: items.map(([key, label, href]) => ({ label, href, color: key === active ? (light ? '#11120D' : '#FAF4F0') : (light ? '#5A574C' : '#D8CFBC'), weight: key === active ? '700' : '500', under: key === active ? (light ? '#11120D' : '#5B7CFF') : 'transparent' }))
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Nav" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <header className="nvd [font-family:Inter,_system-ui,_sans-serif] max-nav:relative max-nav:z-[30]" style={{ background: vals.bg, borderBottom: `1px solid ${vals.line ?? ''}` }}>
          <div className="max-w-[1240px] m-[0_auto] p-[20px_48px] max-md:p-[14px_20px] flex flex-wrap items-center justify-between gap-[16px]">
            <SmartLink className="flex items-center no-underline" href="/" aria-label="InteractUp home">
              <svg className="block h-[36px] w-auto overflow-visible" viewBox="10 -82 600 116" role="img" aria-label="InteractUp">
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="446" y="0" textAnchor="end" fontSize="100" fill={vals.ink}>
                  Interact
                </text>
                <g transform="translate(458 0)">
                  <clipPath id="nav-mic">
                    <ellipse cx="33" cy="-42" rx="13" ry="20" />
                  </clipPath>
                  <path d="M6.5 -63 V-29 a26.5 26.5 0 0 0 53 0 V-63" fill="none" stroke={vals.mark} strokeWidth="13" strokeLinecap="round" />
                  <line x1="33" y1="4" x2="33" y2="24" stroke={vals.mark} strokeWidth="10" strokeLinecap="round" />
                  <line x1="19" y1="28" x2="47" y2="28" stroke={vals.mark} strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="33" cy="-42" rx="17" ry="24" fill={vals.ink} />
                  <g clipPath="url(#nav-mic)" stroke={vals.bg} strokeWidth="2.6">
                    <line x1="12" y1="-58" x2="54" y2="-58" />
                    <line x1="12" y1="-50" x2="54" y2="-50" />
                    <line x1="12" y1="-42" x2="54" y2="-42" />
                    <line x1="12" y1="-34" x2="54" y2="-34" />
                    <line x1="12" y1="-26" x2="54" y2="-26" />
                    <line x1="21" y1="-66" x2="21" y2="-16" />
                    <line x1="29" y1="-66" x2="29" y2="-16" />
                    <line x1="37" y1="-66" x2="37" y2="-16" />
                    <line x1="45" y1="-66" x2="45" y2="-16" />
                  </g>
                </g>
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="530" y="0" fontSize="100" fill={vals.ink}>
                  p
                </text>
              </svg>
            </SmartLink>
            <nav className="nv flex flex-wrap gap-[26px] text-[15px] font-medium max-nav:hidden" aria-label="Main">
              {(vals.links || []).map((l, $index) => (
                <React.Fragment key={$index}>
                  <SmartLink className="no-underline pb-[4px]" href={l.href} style={{ color: l.color, fontWeight: l.weight, borderBottom: `2px solid ${l.under ?? ''}` }}>
                    {l.label}
                  </SmartLink>
                </React.Fragment>
              ))}
            </nav>
            <AuthConsumer>
              {(auth) => (auth && auth.session ? (
                <div className="flex gap-[10px] max-nav:hidden">
                  <button className="p-[12px_18px] rounded-[999px] no-underline font-semibold text-[14px] [background:transparent] [font-family:inherit] leading-[inherit] cursor-pointer" type="button" onClick={auth.signOut} style={{ color: vals.ink, border: `1px solid ${vals.btnLine ?? ''}` }}>
                    Log out
                  </button>
                  <SmartLink className="nvj p-[12px_20px] rounded-[999px] no-underline font-bold text-[14px]" href="/login" style={{ background: vals.joinBg, color: vals.joinFg }}>
                    My applications
                  </SmartLink>
                </div>
              ) : (
                <div className="flex gap-[10px] max-nav:hidden">
                  <SmartLink className="p-[12px_18px] rounded-[999px] no-underline font-semibold text-[14px]" href="/login" style={{ color: vals.ink, border: `1px solid ${vals.btnLine ?? ''}` }}>
                    Log in
                  </SmartLink>
                  <SmartLink className="nvj p-[12px_20px] rounded-[999px] no-underline font-bold text-[14px]" href="/join" style={{ background: vals.joinBg, color: vals.joinFg }}>
                    Join free
                  </SmartLink>
                </div>
              ))}
            </AuthConsumer>
            <MobileMenu links={vals.menuLinks} theme={vals.menuTheme} />
          </div>
        </header>
      </>
    );
  }
}
