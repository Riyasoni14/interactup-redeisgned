import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Impact.css?inline';

export const title = "InteractUp – Impact";

export default class Impact extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { k: 0, cat: 'all' }; }
  componentDidMount() { this.run(500); }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  run(delay) {
    cancelAnimationFrame(this.raf);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.setState({ k: 1 }); return; }
    this.setState({ k: 0 });
    const t0 = performance.now() + delay;
    const tick = () => { const p = Math.min(1, Math.max(0, (performance.now() - t0) / 1800)); this.setState({ k: 1 - Math.pow(1 - p, 3) }); if (p < 1) this.raf = requestAnimationFrame(tick); };
    this.raf = requestAnimationFrame(tick);
  }
  renderVals() {
    const { k, cat } = this.state;
    const n = (v) => Math.round(v * k).toLocaleString('en-IN') + '+';
    const cats = ['reels', 'debates', 'talks', 'meetups'];
    const dim = {}, sc = {};
    cats.forEach((c) => { const on = cat === 'all' || cat === c; dim[c] = on ? '1' : '0.18'; sc[c] = on ? '1' : '0.96'; });
    return {
      s0: n(6000), s1: n(45), s2: n(120), s3: n(400), s4: n(300),
      replay: () => this.run(0),
      dim, sc,
      filters: [['all', 'All'], ['talks', 'Leader talks'], ['debates', 'Debates & battles'], ['reels', 'Reels & clips'], ['meetups', 'Workshops & meetups']].map(([key, label]) => { const on = key === cat; return { label, on: String(on), pick: () => this.setState({ cat: key }), bg: on ? '#FAF4F0' : 'transparent', fg: on ? '#11120D' : '#FAF4F0', line: on ? '#FAF4F0' : '#565449' }; }),
      journeys: [
        { tag: 'THE JOURNEY', quote: 'In my first semester at university, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in a top-bracket role.', who: 'Arjun S. · Postgraduate Fellow, Class of 2026', bg: '#11120D', fg: '#FAF4F0' },
        { tag: 'CONNECT CIRCLE', quote: 'The Connect Circles saved my mental health during placement season. Having a group of 6,000+ supportive peers behind you makes you unstoppable.', who: 'Tanvi M. · Core Committee Member', bg: '#FAF4F0', fg: '#11120D' },
        { tag: 'A SAFE SPACE', quote: 'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.', who: 'Rhea K. · Undergraduate Leader, Delhi Chapter', bg: '#11120D', fg: '#FAF4F0' }
      ],
      wins: [{ kind: 'COMPETITION', title: 'Winner certificate', who: 'Win a debate, hackathon or speaking challenge and get a certified winner badge.', id: 'Checked by its unique ID' }, { kind: 'STREAK LADDER', title: 'Level certificate', who: 'Every level you reach is recorded. Losses pause your streak, they never reset it.', id: 'Checked by its unique ID' }, { kind: 'CORE COMMITTEE', title: 'Tenure certificate', who: 'Awarded when you complete a full tenure on the National Core Committee.', id: 'Checked by its unique ID' }]
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Impact" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          <section className="relative max-w-[1300px] m-[0_auto] p-[30px_30px_60px] [overflow-x:clip] max-md:p-[20px_20px_48px]">
            <div className="absolute left-[50%] top-[50%] w-[1000px] h-[1000px] [translate:-50%_-50%] rounded-[50%] pointer-events-none [background:radial-gradient(closest-side,_rgba(91,124,255,0.32),_rgba(91,124,255,0.12)_50%,_rgba(91,124,255,0)_100%)] [filter:blur(30px)]" aria-hidden="true" />
            <div className="relative grid grid-cols-[1.4fr_1fr_1fr] max-[1340px]:grid-cols-[minmax(0,_1.4fr)_minmax(0,_1fr)_minmax(0,_1fr)] grid-rows-[auto_auto] gap-[14px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              <div className="in row-[span_2] p-[34px] rounded-[28px] [background:linear-gradient(160deg,_#FAF4F0_0%,_#F1E6DF_50%,_#E4CFC3_100%)] text-[#11120D] flex flex-col justify-between min-h-[400px] max-md:p-[22px]">
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5A574C]">
                  IMPACT · NOT TESTIMONIALS, RECEIPTS
                </p>
                <div>
                  <p className="num m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3px] leading-[.9] text-[160px] max-md:text-[72px] max-lg:text-[120px]">
                    {vals.s0}
                  </p>
                  <p className="m-[10px_0_0] text-[20px] font-bold">
                    members across India
                  </p>
                </div>
              </div>
              <div className="in d1 p-[28px] rounded-[28px] [background:#1C1D17] [border:1px_solid_#2E2F27] flex flex-col justify-end min-h-[190px]">
                <p className="num m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3px] leading-[.9] text-[96px] text-[#ebdcd2] max-md:text-[52px] max-lg:text-[68px] max-[1200px]:text-[76px]">
                  {vals.s1}
                </p>
                <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                  campus chapters
                </p>
              </div>
              <div className="in d1 p-[28px] rounded-[28px] [background:#1C1D17] [border:1px_solid_#2E2F27] flex flex-col justify-end">
                <p className="num m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3px] leading-[.9] text-[96px] text-[#ebdcd2] max-md:text-[52px] max-lg:text-[68px] max-[1200px]:text-[76px]">
                  {vals.s2}
                </p>
                <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                  {"speaking & debate showcases"}
                </p>
              </div>
              <div className="in d2 p-[28px] rounded-[28px] [background:#1C1D17] [border:1px_solid_#2E2F27] flex flex-col justify-end min-h-[190px]">
                <p className="num m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3px] leading-[.9] text-[96px] text-[#ebdcd2] max-md:text-[52px] max-lg:text-[68px] max-[1200px]:text-[76px]">
                  {vals.s3}
                </p>
                <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                  business casing outlines solved
                </p>
              </div>
              <div className="in d2 p-[28px] rounded-[28px] [background:#565449] flex flex-col justify-end">
                <p className="num m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3px] leading-[.9] text-[96px] text-[#ebdcd2] max-md:text-[52px] max-lg:text-[68px] max-[1200px]:text-[76px]">
                  {vals.s4}
                </p>
                <p className="m-[8px_0_0] text-[15px] text-[#FAF4F0]">
                  students helped through stage anxiety
                </p>
              </div>
            </div>
            <div className="in d3 relative flex flex-wrap justify-between items-center gap-[12px] mt-[18px] text-[15px] text-[#D8CFBC]">
              <span>
                And it still costs{" "}
                <strong className="text-[#FAF4F0]">
                  ₹0
                </strong>
                {" "}to join.
              </span>
              <button className="min-h-[40px] p-[0_16px] rounded-[999px] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:700_13px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.replay}>
                ↻ Count again
              </button>
            </div>
          </section>
          <section className="max-w-[1300px] m-[0_auto] p-[20px_30px_72px] max-md:p-[16px_20px_56px]">
            <div className="flex flex-wrap items-end justify-between gap-[16px] mb-[22px]">
              <div>
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  THE LIVE EXPERIENCE GALLERY
                </p>
                <h2 className="m-[10px_0_0] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[46px] tracking-[-1px] text-[#EBDCD2] max-md:text-[32px]">
                  Inside the{" "}
                  <span>
                    room.
                  </span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-[6px]" role="group" aria-label="Filter gallery">
                {(vals.filters || []).map((f, $index) => (
                  <React.Fragment key={$index}>
                    <button className="min-h-[38px] p-[0_14px] rounded-[999px] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={f.on} onClick={f.pick} style={{ border: `1px solid ${f.line ?? ''}`, background: f.bg, color: f.fg }}>
                      {f.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-[repeat(4,_1fr)] [grid-auto-rows:190px] max-md:[grid-auto-rows:150px] gap-[12px] max-md:gap-[8px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))]">
              <div className="tile relative col-[span_2] row-[span_2]" style={{ opacity: vals.dim?.reels, scale: vals.sc?.reels }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:50%_50%]" src="/img/mock-press.jpg" alt="Students on a mock press panel taking questions at a College Media Summit" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  Mock press simulation
                </div>
              </div>
              <div className="tile relative" style={{ opacity: vals.dim?.debates, scale: vals.sc?.debates }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:40%_45%]" src="/img/jam-speaking-clash.jpg" alt="A student speaking at JAM 2.0: The Speaking Clash with the timer on screen" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  JAM 2.0 speaking clash
                </div>
              </div>
              <div className="tile relative" style={{ opacity: vals.dim?.talks, scale: vals.sc?.talks }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:58%_45%]" src="/img/inspiretalk-agam.jpg" alt="Agam Agarwal speaking on stage at an InspireTalk" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  InspireTalk: Agam Agarwal
                </div>
              </div>
              <div className="tile relative row-[span_2]" style={{ opacity: vals.dim?.meetups, scale: vals.sc?.meetups }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:50%_50%]" src="/img/connect-circle-mixer.jpg" alt="Members chatting at a Connect Circle city mixer on a rooftop" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  Connect Circle city mixer
                </div>
              </div>
              <div className="tile relative" style={{ opacity: vals.dim?.debates, scale: vals.sc?.debates }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:60%_45%]" src="/img/jam-round-two.jpg" alt="Audience applauding a speaker during JAM 2.0 round two" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  JAM 2.0: round two
                </div>
              </div>
              <div className="tile relative col-[span_2]" style={{ opacity: vals.dim?.talks, scale: vals.sc?.talks }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:60%_45%]" src="/img/inspiretalk-rajeev.jpg" alt="Rajeev Tiwari speaking on stage at an InspireTalk" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  InspireTalk: Rajeev Tiwari
                </div>
              </div>
              <div className="tile relative" style={{ opacity: vals.dim?.reels, scale: vals.sc?.reels }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:55%_50%]" src="/img/mock-press-cross.jpg" alt="A student questioning the panel during a mock press cross-examination round" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  Mock press: cross-examination
                </div>
              </div>
              <div className="tile relative" style={{ opacity: vals.dim?.talks, scale: vals.sc?.talks }}>
                <div className="absolute inset-0 rounded-[16px] overflow-hidden [background:#24251E]">
                  <img className="block w-full h-full object-cover [object-position:55%_45%]" src="/img/leader-talk-ca.jpg" alt="A speaker addressing students at a Leader Talk on CA and CFE careers" />
                </div>
                <div className="cap absolute left-[10px] right-[10px] bottom-[10px] p-[10px_12px] rounded-[10px] [background:#11120D] text-[13px] font-bold">
                  {"Leader Talk: CA & CFA Elite"}
                </div>
              </div>
            </div>
          </section>
          <section className="[background:#F1E6DF] text-[#11120D]">
            <div className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5A574C]">
                MEMBER JOURNEYS
              </p>
              <h2 className="m-[10px_0_28px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] tracking-[-1px] max-md:text-[32px]">
                From first booth round to the big stage.
              </h2>
              <div className="grid grid-cols-[repeat(3,_1fr)] gap-[16px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
                {(vals.journeys || []).map((j, $index) => (
                  <React.Fragment key={$index}>
                    <figure className="rv m-0 p-[28px] rounded-[22px] [border:1px_solid_#DACBC1] flex flex-col gap-[16px] min-h-[240px]" style={{ background: j.bg, color: j.fg }}>
                      <p className="m-0 text-[11px] font-bold tracking-[1.4px] opacity-[.7]">
                        {j.tag}
                      </p>
                      <blockquote className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[22px] leading-[1.3]">
                        “{j.quote}”
                      </blockquote>
                      <figcaption className="mt-[auto] text-[14px] opacity-[.75]">
                        {j.who}
                      </figcaption>
                    </figure>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]">
            <div className="flex flex-wrap items-end justify-between gap-[16px] mb-[24px]">
              <div>
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  VERIFIED WINS
                </p>
                <h2 className="m-[10px_0_0] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] tracking-[-1px] text-[#EBDCD2] max-md:text-[32px]">
                  Every certificate can be checked.
                </h2>
              </div>
              <SmartLink className="font-bold text-[#FAF4F0]" href="/verify">
                Verify a certificate
              </SmartLink>
            </div>
            <div className="grid grid-cols-[repeat(3,_1fr)] gap-[16px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              {(vals.wins || []).map((w, $index) => (
                <React.Fragment key={$index}>
                  <div className="win p-[24px] rounded-[18px] [background:#1C1D17] [border:1px_solid_#2E2F27]">
                    <div className="flex justify-between items-center gap-[10px]">
                      <span className="text-[11px] font-bold tracking-[1.4px] text-[#8F8B7C]">
                        {w.kind}
                      </span>
                      <span className="inline-flex items-center gap-[6px] text-[12px] font-bold text-[#A3B4FF]">
                        <span className="w-[18px] h-[18px] rounded-[50%] [background:#5B7CFF] text-[#11120D] inline-flex items-center justify-center text-[11px] font-black" aria-hidden="true">
                          ✓
                        </span>
                        Verifiable
                      </span>
                    </div>
                    <p className="m-[22px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[21px] leading-[1.2]">
                      {w.title}
                    </p>
                    <p className="m-0 text-[14px] text-[#D8CFBC]">
                      {w.who}
                    </p>
                    <p className="m-[18px_0_0] [font:600_12px_ui-monospace,_Menlo,_monospace] text-[#8F8B7C]">
                      {w.id}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-[24px] mt-[28px]">
              <SmartLink className="tint inline-flex items-center gap-[6px] p-[14px_24px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[15px]" href="/join">
                Start your own story
              </SmartLink>
              <SmartLink className="tl p-[4px_0] text-[#FAF4F0] no-underline font-bold text-[15px]" href="/streak-ladder">
                How certificates work
              </SmartLink>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
