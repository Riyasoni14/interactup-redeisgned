import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Partners.css?inline';

export const title = "InteractUp – For Partners";

export default class Partners extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { track: 0, picks: ['Live projects'], sent: false }; }
  renderVals() {
    const { track, picks, sent } = this.state;
    const tracks = [
      ['Mystery Audit', 'PAST PROJECT', 'On-ground customer-experience evaluations, branch service-quality checks and compliance reporting across multiple cities by trained student observers.', '/img/bank-mystery-audit.jpg', 'Student team checking service quality outside a bank branch'],
      ['Fixed Asset Audit', 'PAST PROJECT', 'Physical asset verification, tagging and location reconciliation.', '/img/store-asset-audit.jpg', 'Student team verifying assets inside an electronics store'],
      ['Stock Audit', 'PAST PROJECT', 'Warehouse and retail physical inventory verification.', '/img/stock-audit.jpg', 'Student team counting stock in a store room'],
      ['Pan-India Market & Youth Research', 'PAN-INDIA TRACK', 'Primary field surveys, retail checks and youth consumer insights.', '/img/metro-field-survey.jpg', 'Student team running a field survey at a metro station'],
      ['Campus Activation & Youth Awareness', 'PAN-INDIA TRACK', 'Outreach across 45+ campuses: product launches and brand awareness drives.', '/img/mall-activation.jpg', 'Student team planning an activation in a shopping street'],
      ['Corporate Collaborations & Competitions', 'PAN-INDIA TRACK', 'Custom corporate collaborations, case leagues and managed competitions.', '/img/street-retail-check.jpg', 'Student team reviewing a brief outside a shop']
    ];
    const s = tracks[track];
    const toggle = (label) => this.setState({ picks: picks.includes(label) ? picks.filter((p) => p !== label) : picks.concat(label) });
    return {
      ways: [
        ['01', 'Sponsorship', 'Back a national competition, a city mixer or the International Youth Summit.', 'M12 3a6 6 0 1 1 0 12a6 6 0 1 1 0-12z M8.6 13.8 7 21l5-2.8 5 2.8-1.6-7.2'],
        ['02', 'Mentoring', 'Coach a Speaker Booth cohort, judge a debate or advise a founder.', 'M4 5h16v11H10l-5 4v-4H4z M8 9.5h8 M8 12.5h5'],
        ['03', 'Live projects', 'Audits, field research and campus activations, run by trained student teams.', 'M9 3.5h6v3H9z M7 5H5v16h14V5h-2 M8.5 13l2.5 2.5 4.5-5'],
        ['04', 'Corporate competitions', 'Co-host case leagues and challenges built around your real briefs.', 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5.5a2.5 2.5 0 0 0 2.6 3.6 M16 6h2.5a2.5 2.5 0 0 1-2.6 3.6 M12 13v4 M8.5 21h7 M9.5 17h5v4h-5z']
      ].map(([n, t, d, icon]) => ({ n, t, d, icon, start: () => { if (!picks.includes(t)) this.setState({ picks: picks.concat(t) }); } })),
      tracks: tracks.map(([name], i) => ({ name, on: String(i === track), pick: () => this.setState({ track: i }), fg: i === track ? '#FAF4F0' : '#8F8B7C', dot: i === track ? '1' : '0', dotS: i === track ? '1' : '0.3' })),
      sel: { name: s[0], badge: s[1], d: s[2], o0: track === 0 ? '1' : '0', o1: track === 1 ? '1' : '0', o2: track === 2 ? '1' : '0', o3: track === 3 ? '1' : '0', o4: track === 4 ? '1' : '0', o5: track === 5 ? '1' : '0' },
      previewClass: track % 2 ? 'p-b' : 'p-a',
      cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 hubs'],
      interests: ['Sponsorship', 'Mentoring', 'Live projects', 'Corporate competitions'].map((label) => { const on = picks.includes(label); return { label, on: String(on), pick: () => toggle(label), bg: on ? '#FAF4F0' : 'transparent', fg: on ? '#11120D' : '#FAF4F0', glow: on ? '0 0 0 3px rgba(91,124,255,0.18), 0 6px 22px rgba(91,124,255,0.35)' : 'none' }; }),
      notSent: !sent, sent, send: () => this.setState({ sent: true })
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Partners" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="partners" />
          <section className="max-w-[1240px] m-[0_auto] p-[80px_48px_72px] text-center max-md:px-[20px]">
            <p className="in m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              {"FOR PARTNERS & BRANDS"}
            </p>
            <h1 className="in d1 m-[16px_auto_18px] max-w-[980px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[76px] leading-[.98] tracking-[-2.6px] text-[#faf4f0] [text-decoration-line:none] italic max-md:text-[52px] max-lg:text-[68px]">
              Reach{" "}
              <span className="text-[rgb(91,_124,_255)]">
                6,000+{" "}
              </span>
              young people across{" "}
              <span>
                <span className="text-[rgb(91,_124,_255)]">
                  45+
                </span>
                {" "}campuses.
              </span>
            </h1>
            <p className="in d2 m-[0_auto] max-w-[620px] text-[18px] leading-[1.55] text-[#D8CFBC]">
              Sponsor, mentor, run live projects or co-host competitions with motivated students and professionals across India.
            </p>
            <a className="in d3 tint inline-flex items-center gap-[6px] mt-[28px] p-[15px_26px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[16px]" href="#contact">
              Start a conversation
            </a>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[0_48px_88px] max-md:px-[20px]">
            <p className="m-[0_0_22px] text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C] text-center">
              FOUR WAYS TO WORK WITH US
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,_minmax(240px,_1fr))] gap-[16px]">
              {(vals.ways || []).map((w, $index) => (
                <React.Fragment key={$index}>
                  <div className="wcard p-[28px] min-h-[300px] box-border rounded-[20px] [background:#F1E6DF] text-[#11120D] flex flex-col gap-[14px]">
                    <span className="w-[52px] h-[52px] rounded-[14px] [background:#E5D8CD] inline-flex items-center justify-center" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3550D9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d={w.icon} />
                      </svg>
                    </span>
                    <p className="m-[8px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[26px] leading-[1.1] tracking-[-.6px]">
                      {w.t}
                    </p>
                    <p className="m-0 text-[15px] leading-[1.55] text-[#3A3830]">
                      {w.d}
                    </p>
                    <a className="tl mt-[auto] [align-self:flex-start] p-[6px_0] text-[#5b7cff] no-underline font-extrabold text-[15px]" href="#contact" onClick={w.start}>
                      Start with this
                    </a>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="[background:#16170F] [border-top:1px_solid_#24251E] [border-bottom:1px_solid_#24251E] text-[#FAF4F0]">
            <div className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                LIVE PROJECTS · PAN-INDIA REACH
              </p>
              <h2 className="m-[10px_0_30px] max-w-[760px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] leading-[1.02] tracking-[-1px] text-[#EBDCD2] max-md:text-[32px]">
                Hands-on projects, run by trained student cohorts.
              </h2>
              <div className="grid grid-cols-[1fr_1.2fr] gap-[24px] max-md:grid-cols-1">
                <div className="flex flex-col" role="tablist" aria-label="Project tracks">
                  {(vals.tracks || []).map((t, $index) => (
                    <React.Fragment key={$index}>
                      <button className="trk flex justify-between items-center gap-[12px] p-[18px_4px] [border:0] [background:transparent] text-left [font:700_18px_Inter,_sans-serif] cursor-pointer" type="button" role="tab" aria-selected={t.on} onClick={t.pick} style={{ borderBottom: "1px solid rgba(91,124,255,0.25)", color: t.fg }}>
                        <span>
                          {t.name}
                        </span>
                        <span className="tdot [flex:none] w-[11px] h-[11px] mr-[6px] rounded-[50%] [background:#5B7CFF] [box-shadow:0_0_0_3px_rgba(91,124,255,0.2),_0_0_12px_2px_rgba(91,124,255,0.55)]" aria-hidden="true" style={{ opacity: t.dot, scale: t.dotS }} />
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className={`${vals.previewClass ?? ''} rounded-[24px] overflow-hidden [background:#F1E6DF] text-[#11120D]`}>
                  <div className="relative h-[240px] overflow-hidden [background:#24251E]">
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/bank-mystery-audit.jpg" alt="Student team checking service quality outside a bank branch" style={{ opacity: vals.sel?.o0 }} />
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/store-asset-audit.jpg" alt="Student team verifying assets inside an electronics store" style={{ opacity: vals.sel?.o1 }} />
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/stock-audit.jpg" alt="Student team counting stock in a store room" style={{ opacity: vals.sel?.o2 }} />
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/metro-field-survey.jpg" alt="Student team running a field survey at a metro station" style={{ opacity: vals.sel?.o3 }} />
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/mall-activation.jpg" alt="Student team planning an activation in a shopping street" style={{ opacity: vals.sel?.o4 }} />
                    <img className="absolute inset-0 w-full h-full object-cover [object-position:50%_45%] [transition:opacity_.35s]" src="/img/street-retail-check.jpg" alt="Student team reviewing a brief outside a shop" style={{ opacity: vals.sel?.o5 }} />
                  </div>
                  <div className="p-[26px_28px_28px]">
                    <span className="text-[11px] font-bold tracking-[1.4px] text-[#5A574C]">
                      {vals.sel?.badge}
                    </span>
                    <p className="m-[8px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px] tracking-[-.6px] leading-[1.2]">
                      <span className="underline [text-underline-offset:6px]" style={{ textDecorationColor: "#5B7CFF", textDecorationThickness: "3px" }}>
                        {vals.sel?.name}
                      </span>
                    </p>
                    <p className="m-[0_0_18px] text-[15px] leading-[1.55] text-[#3A3830]">
                      {vals.sel?.d}
                    </p>
                    <div className="flex flex-wrap gap-[8px]">
                      {(vals.cities || []).map((c, $index) => (
                        <React.Fragment key={$index}>
                          <span className="p-[6px_12px] rounded-[999px] [border:1px_solid_#11120D] text-[13px] font-semibold">
                            {c}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px] grid grid-cols-[1fr_1.3fr] gap-[48px] max-md:px-[20px] max-md:grid-cols-1 max-md:gap-[32px]" id="contact">
            <div className="relative">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                START A CONVERSATION
              </p>
              <h2 className="m-[10px_0_14px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] leading-[1.02] tracking-[-1px] text-[#ebdcd2] max-md:text-[32px]">
                Tell us what you have in mind.
              </h2>
              <p className="m-0 text-[16px] leading-[1.55] text-[#D8CFBC]">
                Prefer to chat? WhatsApp us on +91 83838 48516.
              </p>
            </div>
            <div>
              {vals.notSent ? (
                <>
                  <div className="grid grid-cols-[1fr_1fr] gap-[14px] max-md:grid-cols-1">
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                      Your name
                      <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" />
                    </label>
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                      Organisation
                      <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" />
                    </label>
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                      Work email
                      <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="email" />
                    </label>
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                      Phone (optional)
                      <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="tel" />
                    </label>
                  </div>
                  <p className="m-[18px_0_8px] text-[13px] font-semibold text-[#8F8B7C]">
                    I'm interested in
                  </p>
                  <div className="flex flex-wrap gap-[8px]">
                    {(vals.interests || []).map((o, $index) => (
                      <React.Fragment key={$index}>
                        <button className="min-h-[40px] p-[0_16px] rounded-[999px] [border:1px_solid_#33342C] [transition:background_.25s,_color_.25s,_box-shadow_.35s] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={o.on} onClick={o.pick} style={{ background: o.bg, color: o.fg, boxShadow: o.glow }}>
                          {o.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <label className="flex mt-[16px] flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                    Message
                    <textarea className="p-[12px_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [resize:vertical]" rows="4" />
                  </label>
                  <button className="tint-c mt-[18px] inline-flex items-center gap-[6px] min-h-[50px] p-[0_24px] [border:0] rounded-[999px] [background:rgba(241,230,223,0.14)] text-[#F1E6DF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.send}>
                    Send
                  </button>
                </>
              ) : null}
              {vals.sent ? (
                <>
                  <div className="p-a p-[30px] rounded-[20px] [background:#1C1D17] text-[#FAF4F0]">
                    <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                      Thanks, we'll be in touch ✓
                    </p>
                    <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                      The partnerships team will reply by email or WhatsApp.
                    </p>
                  </div>
                </>
              ) : null}
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
