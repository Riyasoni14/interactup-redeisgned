import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/StreakLadder.css?inline';

export const title = "InteractUp – Streak ladder";

export default class StreakLadder extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.levels = ['Newcomer', 'Bronze 2', 'Bronze 1', 'Silver 2', 'Silver 1', 'Gold 2', 'Gold 1'];
    this.state = { lvl: 0, streak: 0, feed: 'You start as a Newcomer. Press Win to climb.', n: 0, lost: false };
  }
  renderVals() {
    const { lvl, streak, feed, n, lost } = this.state;
    const max = this.levels.length - 1;
    const subs = ['START', 'BRONZE', 'BRONZE', 'SILVER', 'SILVER', 'GOLD', 'GOLD · MAX'];
    const h = (i) => 90 + i * 68;
    return {
      feed, feedClass: n % 2 ? 'f-a' : 'f-b',
      streakLabel: lost ? 'PAUSED' : (streak ? streak + ' WIN' + (streak > 1 ? 'S' : '') : 'READY'),
      tokLeft: ((lvl + 0.5) / this.levels.length * 100) + '%', tokBottom: (h(lvl) + 10) + 'px',
      tokClass: lost ? (n % 2 ? 'shk' : 'shk ') : (n % 2 ? 'hop' : ''),
      steps: this.levels.map((name, i) => ({
        name, sub: subs[i], h: h(i) + 'px', delay: (0.1 + i * 0.08) + 's',
        state: i < lvl ? 'Certificate earned ✓' : (i === lvl ? 'You are here' : 'Locked'),
        bg: i < lvl ? '#565449' : (i === lvl ? '#F1E6DF' : '#16170F'), fg: i === lvl ? '#11120D' : '#FAF4F0', line: i <= lvl ? 'transparent' : '#2E2F27'
      })),
      win: () => { const next = Math.min(max, lvl + 1); this.setState({ lvl: next, streak: streak + 1, n: n + 1, lost: false, feed: next === lvl ? 'Already at Gold 1, the top. Certificate secured.' : 'Win! Up to ' + this.levels[next] + ', with a verified certificate.' }); },
      lose: () => this.setState({ streak: 0, n: n + 1, lost: true, feed: 'Loss recorded. You stay at ' + this.levels[lvl] + ': paused, never reset.' }),
      reset: () => this.setState({ lvl: 0, streak: 0, n: n + 1, lost: false, feed: 'Back to Newcomer.' })
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="StreakLadder" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          <section className="relative min-h-[800px] max-lg:min-h-0 max-w-[1340px] m-[0_auto] p-[0_24px] max-md:p-[0_16px] flex flex-col">
            <div className="in absolute left-[30px] top-[36px] max-w-[520px] z-[2] max-lg:static max-lg:p-[36px_8px_32px]">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                THE STREAK LADDER
              </p>
              <h1 className="m-[12px_0_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[64px] leading-[.96] tracking-[-2.2px] text-[#FAF4F0] max-md:text-[44px] max-lg:text-[56px]">
                Every win counts. Progress never resets.
              </h1>
              <p className="m-0 text-[16px] leading-[1.55] text-[#D8CFBC]">
                Win competitions, fluency debates and showcases to climb from Bronze to Gold. Every step earns a certificate with a verification ID. Try it:
              </p>
              <div className="flex flex-wrap gap-[10px] mt-[20px]">
                <button className="tint inline-flex items-center gap-[6px] min-h-[52px] p-[0_26px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.win}>
                  Win a match
                </button>
                <button className="tl [align-self:center] p-[4px_6px] [border:0] [background-color:transparent] text-[#FAF4F0] [font:700_15px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.lose}>
                  Lose one
                </button>
                <button className="min-h-[52px] p-[0_16px] [border:0] [background:transparent] text-[#8F8B7C] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.reset}>
                  Reset
                </button>
              </div>
              <p className={`${vals.feedClass ?? ''} m-[16px_0_0] text-[14px] text-[#FAF4F0]`} aria-live="polite">
                {vals.feed}
              </p>
            </div>
            <div className="relative mt-[auto] h-[640px] max-md:h-[600px]">
              <div className={`tok ${vals.tokClass ?? ''} absolute [translate:-50%_0] z-[3] flex flex-col items-center`} aria-hidden="true" style={{ left: vals.tokLeft, bottom: vals.tokBottom }}>
                <span className="p-[6px_12px] max-md:p-[4px_8px] rounded-[999px] [background:#FAF4F0] text-[#11120D] text-[12px] max-md:text-[10px] font-extrabold whitespace-nowrap">
                  YOU ·{" "}{vals.streakLabel}
                </span>
                <span className="w-[2px] h-[14px] [background:#FAF4F0]" />
                <span className="relative w-[34px] h-[34px]">
                  <span className="tr absolute left-[-23px] top-[-23px] w-[80px] h-[80px] rounded-[50%] [border:1px_solid_rgba(250,244,240,0.35)]" />
                  <span className="tr [animation-delay:.9s] absolute left-[-23px] top-[-23px] w-[80px] h-[80px] rounded-[50%] [border:1px_solid_rgba(91,124,255,0.55)]" />
                  <span className="absolute inset-0 rounded-[50%] [background:#FAF4F0] [border:4px_solid_#11120D] [box-shadow:0_0_0_2px_#FAF4F0]" />
                </span>
              </div>
              <div className="absolute inset-0 flex items-end gap-[8px] max-md:gap-[4px]">
                {(vals.steps || []).map((s, $index) => (
                  <React.Fragment key={$index}>
                    <div className="step rise [flex:1] min-w-0 rounded-[16px_16px_0_0] max-md:rounded-[10px_10px_0_0] p-[16px] max-lg:p-[12px] max-md:p-[10px_2px] max-md:items-center max-md:text-center flex flex-col justify-start gap-[4px]" style={{ animationDelay: s.delay, height: s.h, background: s.bg, color: s.fg, border: `1px solid ${s.line ?? ''}`, borderBottom: "0" }}>
                      <span className="text-[11px] font-bold tracking-[1.3px] opacity-[.7] max-md:hidden">
                        {s.sub}
                      </span>
                      <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px] max-lg:text-[18px] max-md:text-[12px] max-md:leading-[1.15]">
                        {s.name}
                      </span>
                      <span className="mt-[auto] text-[12px] opacity-[.7] max-md:hidden">
                        {s.state}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="[border-top:1px_solid_#2E2F27]">
            <div className="max-w-[1240px] m-[0_auto] p-[56px_48px] grid grid-cols-[repeat(3,_1fr)] gap-[0] max-md:px-[20px] max-lg:grid-cols-1 max-lg:gap-[28px]">
              <div className="rv pr-[28px] max-lg:p-0 max-lg:[border-left:0]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px]">
                  Pauses on loss
                </p>
                <p className="m-[8px_0_0] text-[15px] leading-[1.55] text-[#D8CFBC]">
                  Losing does not reset your rank. Your level is saved.
                </p>
              </div>
              <div className="rv p-[0_28px] [border-left:1px_solid_#2E2F27] w-[349px] max-lg:w-auto max-lg:p-0 max-lg:[border-left:0]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px] text-[#5b7cff]">
                  Resume your journey
                </p>
                <p className="m-[8px_0_0] text-[15px] leading-[1.55] text-[#D8CFBC]">
                  Your next win picks up exactly where your streak paused.
                </p>
              </div>
              <div className="rv pl-[28px] [border-left:1px_solid_#2E2F27] max-lg:p-0 max-lg:[border-left:0]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px]">
                  Verified on LinkedIn
                </p>
                <p className="m-[8px_0_0] text-[15px] leading-[1.55] text-[#D8CFBC]">
                  Every certificate has a secure verification ID for resumes and job applications.
                </p>
              </div>
            </div>
          </section>
          <section className="[background:#F1E6DF] text-[#11120D]">
            <div className="max-w-[1240px] m-[0_auto] p-[64px_48px] grid grid-cols-[1fr_1fr] gap-[24px] max-md:px-[20px] max-md:grid-cols-1">
              <div className="p-[32px] rounded-[24px] [background:#FAF4F0] [border:1px_solid_#DACBC1] max-md:p-[22px]">
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5A574C]">
                  VERIFY A CERTIFICATE
                </p>
                <p className="m-[10px_0_18px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                  Recruiter? Check any InteractUp{" "}
                  <span className="text-[rgb(91,_124,_255)]">
                    certificate.
                  </span>
                </p>
                <div className="flex gap-[8px]">
                  <input className="[flex:1] min-h-[52px] p-[0_16px] rounded-[12px] [border:1px_solid_#DACBC1] [background:#F1E6DF] text-[#11120D]" type="text" aria-label="Verification ID" placeholder="IU-2026-XXXX" />
                  <SmartLink className="tl [align-self:center] p-[4px_6px] text-[#11120d] no-underline font-bold text-[15px]" href="/verify">
                    Verify
                  </SmartLink>
                </div>
              </div>
              <div className="p-[32px] rounded-[24px] [background:#11120D] text-[#FAF4F0] max-md:p-[22px]">
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  HOW TO CLIMB
                </p>
                <ol className="m-[14px_0_20px] pl-[20px] flex flex-col gap-[10px] text-[15px] leading-[1.5] text-[#D8CFBC]">
                  <li>
                    <strong className="text-[#FAF4F0]">
                      Enter
                    </strong>
                    {" "}a soft-skill competition, fluency debate or showcase.
                  </li>
                  <li>
                    <strong className="text-[#FAF4F0]">
                      Win
                    </strong>
                    {" "}to move up one level and earn a certificate.
                  </li>
                  <li>
                    <strong className="text-[#FAF4F0]">
                      Lose?
                    </strong>
                    {" "}Your level is paused, not lost. Come back and keep climbing.
                  </li>
                </ol>
                <SmartLink className="tint inline-flex items-center gap-[6px] p-[14px_24px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[15px]" href="/events">
                  Find a competition
                </SmartLink>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
