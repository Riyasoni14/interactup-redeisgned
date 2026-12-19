import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Events.css?inline';

export const title = "InteractUp – Events";

export default class Events extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { tab: 'open', reminders: [], sel: 0 };
    this.data = {
      open: [
        ['VENTURE', 'Be a Co-Founder: social experiences brand', 'Market research, business model, operations and customer acquisition.', 'Up to ₹1,00,000 investment', 'Till 30 Jan'],
        ['HACKATHON', 'InteractUp NEXUS National Hackathon', 'Multi-round, project-based. Redesign and deploy InteractUp\'s website. Teams of 1–3.', '₹50,000 pool + ₹50,000 bonus + internships', 'Till 30 Dec'],
        ['DEBATE', 'The Great Debate: delimitation & representation', 'National-level, individual. Assigned sides, crossfire and surprise motions.', 'National recognition', 'Till 23 Dec'],
        ['FINANCE', 'Valuation Vanguard 2026', 'Free live mentorship in modelling and valuation, then a company research report.', 'Mentorship + recognition', 'Till 9 Mar'],
        ['SPEAKING', 'Impromptu Debates & Stage Presence', 'A surprise topic, 2 minutes to share your ideas. Friendly and supportive.', 'Certified winner badge', 'Rolling'],
        ['WORKSHOP', 'Connect Circle Wellness Mixer', 'Share stories, play bonding games, meet supportive people.', 'Free', 'Rolling'],
        ['CHALLENGE', 'Collaborative Soft Skills Casing Challenge', 'Solve business and social problems in friendly groups of 3.', 'Team leadership practice', 'Ongoing']
      ],
      upcoming: [
        ['COACHING', 'Mrs. Shukla\'s Fluency Chapters', 'Small batches capped at 4 people. Mon/Wed slots.', 'Free · 4 seats', 'Mon / Wed'],
        ['MEETUP', 'Connect Circle city chapter mixer', 'Offline mixer for students and professionals across streams.', 'Free', 'On WhatsApp'],
        ['GLOBAL', 'InteractUp International monthly meet', 'International youth delegates, global dialogue and exchanges.', 'Free', 'Monthly'],
        ['SUMMIT', 'International Youth Summit (December edition)', 'Global themes and cross-university collaboration. Subject to eligibility.', 'By selection', 'December']
      ],
      past: [
        ['MOCK PRESS', 'Mock press simulations', 'Student builders roleplay press conferences under cross-examination.', 'Watch the reels', 'Past'],
        ['SPEAKING', 'JAM 2.0 Speaking Clash', 'High-energy Just A Minute rounds that crushed stage anxiety.', 'Watch the reels', 'Past'],
        ['LEADER TALK', 'InspireTalk with Agam Agarwal', 'Tech lead on scaling operations and problem-solving frameworks.', 'Talk archive', 'Past'],
        ['LEADER TALK', 'InspireTalk with Rajeev Tiwari', 'VP-level insights on leading teams and driving execution.', 'Talk archive', 'Past'],
        ['MASTERCLASS', 'Leader Talk: CA & CFA Elite', 'Operational rigour and structured corporate problem-solving.', 'Talk archive', 'Past']
      ]
    };
  }
  renderVals() {
    const { tab, reminders } = this.state;
    const ctas = { open: 'Apply', upcoming: 'Remind me', past: 'See gallery' };
    const tabs = [['open', 'Open now'], ['upcoming', 'Upcoming'], ['past', 'Past']].map(([k, label]) => ({
      label, n: this.data[k].length, on: String(k === tab), pick: () => this.setState({ tab: k }),
      bg: k === tab ? '#FAF4F0' : 'transparent', fg: k === tab ? '#11120D' : '#FAF4F0'
    }));
    const items = this.data[tab].map(([kind, title, format, prize, when]) => {
      const on = reminders.includes(title);
      return {
        kind, title, format, prize, when, cta: ctas[tab],
        isApply: tab === 'open', isGallery: tab === 'past', isBell: tab === 'upcoming',
        href: tab === 'past' ? '/impact' : '/join',
        btnBg: tab === 'open' ? '#5B7CFF' : 'transparent', btnFg: tab === 'open' ? '#11120D' : '#FAF4F0', btnLine: tab === 'open' ? '#5B7CFF' : '#565449',
        on: String(on), ring: on ? 'rung' : '', bBg: on ? '#FAF4F0' : 'transparent', bFg: on ? '#11120D' : '#FAF4F0', bLabel: on ? 'Reminder set' : 'Remind me',
        toggle: () => this.setState({ reminders: on ? reminders.filter((r) => r !== title) : reminders.concat(title) })
      };
    });
    const sel = this.state.sel;
    const o = (i) => { const on = i === sel; return { on: String(on), z: on ? '2' : '1', s: on ? '1' : '0.88', f: on ? 'none' : 'blur(4px)', op: on ? '1' : '0.6', cur: on ? 'default' : 'pointer', sh: on ? '0 40px 90px rgba(0,0,0,0.55), 0 0 80px rgba(241,230,223,0.08)' : 'none', pick: () => { if (!on) this.setState({ sel: i }); } }; };
    return { tabs, items, listClass: tab === 'upcoming' ? 't-b' : 't-a', o0: o(0), o1: o(1) };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Events" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="events" />
          <section className="max-w-[1240px] m-[0_auto] p-[44px_48px_0] max-md:px-[20px]">
            <div className="in flex flex-wrap items-baseline justify-between gap-[10px_24px] mb-[26px]">
              <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[54px] leading-[.98] tracking-[-1.8px] text-[#FAF4F0] max-md:text-[38px]">
                Competitions open now.
              </h1>
              <p className="m-0 text-[15px] text-[#D8CFBC]">
                Every event is free to enter.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-[-80px_-120px] max-[1400px]:inset-[-80px_0] max-lg:inset-[-40px_0] pointer-events-none [background:radial-gradient(520px_circle_at_22%_55%,_rgba(255,251,244,0.06),_rgba(255,251,244,0)_70%),_radial-gradient(520px_circle_at_80%_40%,_rgba(91,124,255,0.12),_rgba(91,124,255,0)_70%)]" aria-hidden="true" />
              <div className="in d1 relative flex justify-center items-center h-[560px] max-lg:flex-col max-lg:h-auto max-lg:gap-[20px]">
                <div className="orb relative [flex:none] w-[520px] h-[520px] rounded-[50%] overflow-hidden max-lg:w-full max-lg:max-w-[560px] max-lg:h-auto max-lg:rounded-[32px] max-lg:[filter:none]! max-lg:opacity-100! max-lg:[scale:1]!" onClick={vals.o0?.pick} role="button" aria-pressed={vals.o0?.on} aria-label="Be a Co-Founder: build India's next social experiences brand" style={{ zIndex: vals.o0?.z, scale: vals.o0?.s, filter: vals.o0?.f, opacity: vals.o0?.op, boxShadow: vals.o0?.sh, cursor: vals.o0?.cur }}>
                  <div className="ph [background:#E9E2D2] text-[#5A574C] absolute inset-[-20px] [border:0] opacity-[.55]" data-picture-slot="">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <circle cx="9" cy="10" r="2" />
                      <path d="M21 16l-5-5-8 8" />
                    </svg>
                    <span>
                      Photo · founders pitching
                    </span>
                  </div>
                  <div className="absolute inset-0 [background:rgba(241,230,223,0.92)]" />
                  <div className="relative h-full p-[0_78px] max-lg:p-[48px_40px] max-md:p-[36px_22px] flex flex-col items-center justify-center gap-[12px] text-center text-[#11120D]">
                    <span className="text-[11px] font-bold tracking-[1.4px] text-[#5A574C]">
                      VENTURE COMPETITION
                    </span>
                    <h2 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px] leading-[1.1] tracking-[-.8px]">
                      <span className="ul">
                        Be a Co-Founder:{" "}
                        <span className="font-medium">
                          build India's next social experiences brand
                        </span>
                      </span>
                    </h2>
                    <p className="m-0 text-[14px] leading-[1.5] text-[#3A3830]">
                      Spot a market gap, design the business model and plan operations. The strongest performers may join the venture as co-founders.
                    </p>
                    <p className="m-[6px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px]">
                      Up to ₹1,00,000*
                    </p>
                    <SmartLink className="tint inline-flex items-center gap-[6px] p-[13px_24px] rounded-[999px] [background:rgba(91,124,255,0.16)] text-[#3550D9] no-underline font-extrabold text-[14px]" href="/join">
                      Apply now{" "}
                      <span className="ar" aria-hidden="true">
                        →
                      </span>
                    </SmartLink>
                    <span className="max-w-[300px] text-[11px] leading-[1.4] text-[#5A574C]">
                      *Investment subject to evaluation and mutually agreed terms.
                    </span>
                  </div>
                </div>
                <div className="orb relative [flex:none] w-[520px] h-[520px] rounded-[50%] overflow-hidden max-lg:w-full max-lg:max-w-[560px] max-lg:h-auto max-lg:rounded-[32px] max-lg:[filter:none]! max-lg:opacity-100! max-lg:[scale:1]!" onClick={vals.o1?.pick} role="button" aria-pressed={vals.o1?.on} aria-label="InteractUp NEXUS National Hackathon" style={{ zIndex: vals.o1?.z, scale: vals.o1?.s, filter: vals.o1?.f, opacity: vals.o1?.op, boxShadow: vals.o1?.sh, cursor: vals.o1?.cur }}>
                  <div className="ph [background:#24251E] text-[#8F8B7C] absolute inset-[-20px] [border:0] opacity-[.55]" data-picture-slot="">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <circle cx="9" cy="10" r="2" />
                      <path d="M21 16l-5-5-8 8" />
                    </svg>
                    <span>
                      Photo · hackathon teams
                    </span>
                  </div>
                  <div className="absolute inset-0 [background:rgba(28,29,23,0.92)]" />
                  <div className="relative h-full p-[0_78px] max-lg:p-[48px_40px] max-md:p-[36px_22px] flex flex-col items-center justify-center gap-[12px] text-center text-[#FAF4F0]">
                    <span className="text-[11px] font-bold tracking-[1.4px] text-[#8F8B7C]">
                      NATIONAL HACKATHON
                    </span>
                    <h2 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px] leading-[1.05] tracking-[-.8px]">
                      <span className="ul">
                        InteractUp NEXUS National Hackathon
                      </span>
                    </h2>
                    <p className="m-0 text-[14px] leading-[1.5] text-[#D8CFBC]">
                      Redesign, develop and deploy a working version of InteractUp's website, using any tools, including AI. Multi-round and project-based.
                    </p>
                    <p className="m-[6px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px]">
                      ₹50,000 pool + bonus
                    </p>
                    <SmartLink className="tint inline-flex items-center gap-[6px] p-[13px_24px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[14px]" href="/join">
                      Apply now{" "}
                      <span className="ar" aria-hidden="true">
                        →
                      </span>
                    </SmartLink>
                    <span className="max-w-[300px] text-[11px] leading-[1.4] text-[#8F8B7C]">
                      Plus a ₹50,000 exceptional-work bonus and internship opportunities.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px_80px] max-md:px-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-[16px] mb-[30px]">
              <h2 className="m-0 [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[38px] tracking-[-1px]">
                The calendar
              </h2>
              <div className="flex gap-[4px] p-[4px] rounded-[999px] [background:#1C1D17] [border:1px_solid_#2E2F27]" role="tablist" aria-label="Event status">
                {(vals.tabs || []).map((t, $index) => (
                  <React.Fragment key={$index}>
                    <button className="min-h-[40px] p-[0_18px] max-md:p-[0_12px] max-md:whitespace-nowrap [border:0] rounded-[999px] [font:700_14px_Inter,_sans-serif] max-md:[font-size:13px] cursor-pointer" type="button" role="tab" aria-selected={t.on} onClick={t.pick} style={{ background: t.bg, color: t.fg }}>
                      {t.label}{" "}·{" "}{t.n}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className={`${vals.listClass ?? ''} relative pl-[0]`}>
              <div className="tl absolute left-[170px] max-md:left-[10px] top-[8px] bottom-[8px] w-[2px] [background:#5B7CFF]" aria-hidden="true" />
              {(vals.items || []).map((e, $index) => (
                <React.Fragment key={$index}>
                  <div className="grid grid-cols-[140px_30px_1fr_auto] gap-[0_16px] max-md:grid-cols-[22px_1fr] max-md:gap-[6px_12px] [align-items:start] p-[18px_0]">
                    <div className="text-right max-md:text-left max-md:col-start-2">
                      <p className="m-0 [font-family:DM_Sans,_sans-serif] font-extrabold text-[22px] leading-[1.1]">
                        {e.when}
                      </p>
                      <p className="m-[4px_0_0] text-[11px] font-bold tracking-[1.3px] text-[#8F8B7C]">
                        {e.kind}
                      </p>
                    </div>
                    <span className="nd max-md:col-start-1 max-md:row-start-1 m-[6px_auto_0] w-[14px] h-[14px] rounded-[50%] [border:2px_solid_#FAF4F0] [background:#FAF4F0] relative left-[0] [box-shadow:0_0_0_3px_rgba(91,124,255,0.18),_0_0_12px_2px_rgba(91,124,255,0.45)]" aria-hidden="true" />
                    <div className="p-[0_0_18px] [border-bottom:1px_solid_#24251E] max-md:col-start-2">
                      <p className="m-0 [font-family:DM_Sans,_sans-serif] font-bold text-[22px]">
                        {e.title}
                      </p>
                      <p className="m-[6px_0_0] text-[14px] leading-[1.5] text-[#D8CFBC]">
                        {e.format}
                      </p>
                      <p className="m-[8px_0_0] text-[13px] font-bold text-[#FAF4F0]">
                        {e.prize}
                      </p>
                    </div>
                    <div className="pt-[2px] max-md:col-start-2">
                      {e.isApply ? (
                        <>
                          <SmartLink className="tint inline-flex items-center gap-[6px] p-[11px_20px] rounded-[999px] [background:rgba(91,124,255,0.16)] text-[#A3B4FF] no-underline font-extrabold text-[13px]" href={e.href}>
                            Apply{" "}
                            <span className="ar" aria-hidden="true">
                              →
                            </span>
                          </SmartLink>
                        </>
                      ) : null}
                      {e.isGallery ? (
                        <>
                          <SmartLink className="btn inline-block p-[11px_20px] rounded-[999px] no-underline font-extrabold text-[13px]" href={e.href} style={{ background: e.btnBg, color: e.btnFg, border: `1px solid ${e.btnLine ?? ''}` }}>
                            {e.cta}
                          </SmartLink>
                        </>
                      ) : null}
                      {e.isBell ? (
                        <>
                          <button className={`bell ${e.ring ?? ''} min-h-[42px] p-[0_18px] rounded-[999px] [border:1px_solid_#FAF4F0] [font:700_13px_Inter,_sans-serif] cursor-pointer`} type="button" aria-pressed={e.on} onClick={e.toggle} style={{ background: e.bBg, color: e.bFg }}>
                            <span>
                              🔔
                            </span>
                            {" "}{e.bLabel}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[0_48px_72px] max-md:px-[20px]">
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[12px] h-[220px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              <div className="rounded-[20px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                <img className="block w-full h-full object-cover [object-position:40%_45%]" src="/img/jam-speaking-clash.jpg" alt="A student speaking at JAM 2.0: The Speaking Clash" />
              </div>
              <div className="rounded-[20px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                <img className="block w-full h-full object-cover [object-position:50%_40%]" src="/img/inspiretalk-stage.jpg" alt="A speaker on stage at an InspireTalk with students taking notes" />
              </div>
              <SmartLink className="rounded-[20px] [background:#F1E6DF] text-[#11120D] p-[22px] no-underline flex flex-col justify-between" href="/impact">
                <span className="text-[12px] font-bold tracking-[1.4px] text-[#5A574C]">
                  PAST EVENTS
                </span>
                <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[26px] leading-[1.1]">
                  See the full gallery
                </span>
              </SmartLink>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
