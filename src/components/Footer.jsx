import React from 'react';
import PageStyle from './PageStyle.jsx';
import SmartLink from './SmartLink.jsx';
import css from '../styles/Footer.css?inline';

export default class Footer extends React.Component {
  state = {};

  renderVals() {
    const light = this.props.tone === 'light';
    return light ? { bg: '#E8D9CF', fg: '#11120D', muted: '#5A574C', line: '#DACBC1', mic: '#3550D9' } : { bg: '#0B0C08', fg: '#FFFBF4', muted: '#8F8B7C', line: '#2E2F27', mic: '#5B7CFF' };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Footer" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <footer className="sf [font-family:Inter,_system-ui,_sans-serif]" style={{ background: vals.bg, color: vals.fg, borderTop: `1px solid ${vals.line ?? ''}` }}>
          <div className="max-w-[1240px] m-[0_auto] p-[22px_48px] flex flex-wrap items-center justify-between gap-[14px_28px] text-[13px]">
            <SmartLink className="flex items-center no-underline" href="/" aria-label="InteractUp home">
              <svg className="block h-[28px] w-auto overflow-visible" viewBox="10 -82 600 116" role="img" aria-label="InteractUp">
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="446" y="0" textAnchor="end" fontSize="100" fill={vals.fg}>
                  Interact
                </text>
                <g transform="translate(458 0)">
                  <clipPath id="ft-mic">
                    <ellipse cx="33" cy="-42" rx="13" ry="20" />
                  </clipPath>
                  <path d="M6.5 -63 V-29 a26.5 26.5 0 0 0 53 0 V-63" fill="none" stroke={vals.mic} strokeWidth="13" strokeLinecap="round" />
                  <line x1="33" y1="4" x2="33" y2="24" stroke={vals.mic} strokeWidth="10" strokeLinecap="round" />
                  <line x1="19" y1="28" x2="47" y2="28" stroke={vals.mic} strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="33" cy="-42" rx="17" ry="24" fill={vals.fg} />
                  <g clipPath="url(#ft-mic)" stroke={vals.bg} strokeWidth="2.6">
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
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="530" y="0" fontSize="100" fill={vals.fg}>
                  p
                </text>
              </svg>
            </SmartLink>
            <nav className="flex flex-wrap gap-[8px_22px] font-semibold" aria-label="Footer">
              <SmartLink className="no-underline" href="/programs" style={{ color: vals.fg }} />
              <SmartLink className="no-underline inline!" href="/streak-ladder" style={{ color: vals.fg }}>
                Streak ladder
              </SmartLink>
              <SmartLink className="no-underline" href="/faq" style={{ color: vals.fg }}>
                FAQ
              </SmartLink>
              <SmartLink className="no-underline" href="/contact" style={{ color: vals.fg }}>
                Contact
              </SmartLink>
              <SmartLink className="no-underline" href="/verify" style={{ color: vals.fg }}>
                Verify a certificate
              </SmartLink>
              <SmartLink className="no-underline" href="/privacy" style={{ color: vals.fg }}>
                Privacy
              </SmartLink>
              <SmartLink className="no-underline" href="/terms" style={{ color: vals.fg }}>
                Terms
              </SmartLink>
            </nav>
            <span style={{ color: vals.muted }}>
              © 2026 InteractUp · Student-led · Free to join
            </span>
          </div>
        </footer>
      </>
    );
  }
}
