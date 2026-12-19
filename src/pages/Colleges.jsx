import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Colleges.css?inline';

export const title = "InteractUp – For Colleges";

export default class Colleges extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { students: 20, days: 2, sent: false, tick: 0, stage: 0, auto: true, ben: -1 }; }
  componentDidMount() {
    this.timer = setInterval(() => { if (this.state.auto) this.setState({ stage: (this.state.stage + 1) % 4 }); }, 3200);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  renderVals() {
    const { students, days, sent, tick, stage } = this.state;
    const inr = (n) => '₹' + n.toLocaleString('en-IN');
    const set = (patch) => this.setState({ ...patch, tick: tick + 1 });
    const modules = [
      ['FLAGSHIP', 'The Real Delhi Market Challenge', 'Teams grow a seed amount through real tasks in a live market: unit economics, customer discovery and live negotiation.'],
      ['WORKSHOPS', 'Personality & Leadership Workshops', 'Expert-led sessions on self-awareness and executive presence.'],
      ['ARENA', 'AdMack', 'Turn an unexpected product brief into a persuasive ad campaign.'],
      ['ARENA', 'Business Pitch', 'Shape a raw concept into a structured, defensible pitch under time limits.'],
      ['ARENA', 'Spotlight Arena & Creative Showdown', 'Spontaneous public speaking and unconventional team challenges.'],
      ['MIND GAMES', 'Curated Mind Games & Applied Arenas', '10 strategy, technical/market and leadership/ethics challenges.'],
      ['EXPOSURE', 'Delhi Sightseeing & Iconic Landmarks', 'Heritage, governance and commercial sites, tailored to the cohort.'],
      ['EVENINGS', 'Live Music, Jam & Grand Finale', 'Artist performance, sing-along, open stage and an awards finale.']
    ].map(([tag, t, d], i) => ({ tag, t, d, n: String(i + 1).padStart(2, '0') }));
    const cyc = [['01', 'Applied Simulation', 'Ambiguous briefs, live markets and constrained resources.'], ['02', 'Facilitated Debrief', 'Trainers unpack decisions, biases and team dynamics after each round.'], ['03', '360° Observation', 'Leadership, composure and analytical clarity tracked beyond grades.'], ['04', 'Faculty Insights', 'Your institution receives a qualitative cohort summary.']].map(([n, t, d]) => ({ n, t, d }));
    return {
      cycle: cyc.map((c, i) => ({ ...c, on: String(i === stage), bg: i === stage ? '#F1E6DF' : 'transparent', fg: i === stage ? '#11120D' : '#FAF4F0', pick: () => { clearInterval(this.timer); this.setState({ stage: i }); this.timer = setInterval(() => this.setState({ stage: (this.state.stage + 1) % 4 }), 3200); } })),
      cur: cyc[stage], dialRot: (stage * 90) + 'deg',
      modules,
      students, days, total: inr(students * days * 3000), perStudent: inr(days * 3000),
      bumpClass: tick % 2 ? 'bump' : '',
      setStudents: (e) => set({ students: Number(e.target.value) }),
      setDays: (e) => set({ days: Number(e.target.value) }),
      included: ['Student accommodation', 'Meals throughout the programme', 'Structured immersion and market challenges', 'Expert-led workshops and facilitators', 'Behavioural tracking and InteractUp Credits', 'Curated mind games and technical sprints', 'Guided Delhi sightseeing itinerary', 'On-ground coordination and all materials'],
      benefits: [['SKILL & LEADERSHIP', 'Campus competitions', 'Structured competitions that build soft skills and leadership readiness.'], ['CAMPUS R&D', 'R&D integration', 'Collaborate on new skill workflows and deploy proven student-support techniques.'], ['CAMPUS IMPACT', 'Campus live projects', 'Industry projects brought to campus, tailored to your requirements.'], ['CAREER PATHWAYS', 'Campus internships', 'Curated internships aligned to campus schedules and specialisations.'], ['GLOBAL DELEGATES', 'International delegation exposure', 'Selected students join monthly InteractUp International meets.'], ['FLAGSHIP', 'Campus immersion programmes', 'Structured immersions like the New Delhi Edition for partner campuses.'], ['MORE', 'Evolving benefits', 'New summits and opportunities disclosed directly to official chapters.']].map(([tag, t, d], i) => { const on = this.state.ben === i; return { tag, t, d, on: String(on), pick: () => this.setState({ ben: on ? -1 : i }), bg: on ? '#F1E6DF' : 'transparent', fg: on ? '#11120D' : '#FAF4F0', mu: on ? '#5A574C' : '#8F8B7C', bd: on ? '#3A3830' : '#D8CFBC' }; }),
      notSent: !sent, sent, send: () => this.setState({ sent: true })
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Colleges" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="colleges" />
          <section className="max-w-[1340px] m-[0_auto] p-[20px_24px_0] max-md:p-[12px_12px_0]">
            <div className="relative h-[520px] max-md:h-[600px]">
              <div className="ph [background:#24251E] text-[#8F8B7C] [border:0] absolute inset-0 rounded-[24px]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="9" cy="10" r="2" />
                  <path d="M21 16l-5-5-8 8" />
                </svg>
                <img className="max-w-[100%] h-[754px] block object-cover w-[1340px] aspect-[1600_/_900] [filter:brightness(0.62)_saturate(0.9)_contrast(1.05)]" src="/img/delhi-market-challenge.jpg" width="864" height="486" />
                <div className="absolute inset-0 pointer-events-none [background:linear-gradient(90deg,_rgba(17,18,13,0.9)_0%,_rgba(17,18,13,0.72)_32%,_rgba(17,18,13,0.25)_62%,_rgba(17,18,13,0)_85%),_linear-gradient(0deg,_rgba(17,18,13,0.75)_0%,_rgba(17,18,13,0)_55%)]" aria-hidden="true" />
                <span className="max-lg:hidden">
                  Photo · a cohort in the Delhi market challenge (wide)
                </span>
                <div className="in absolute z-[1] left-[53px] max-w-[640px] max-md:left-[22px] max-md:right-[22px] max-md:top-auto max-md:bottom-[28px] p-0 text-[#FAF4F0] top-[244px] text-[16px] [text-align:start] [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
                  <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#D8CFBC]">
                    UNIVERSITY IMMERSION · NEW DELHI EDITION
                  </p>
                  <h1 className="m-[10px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[54px] leading-[.98] tracking-[-1.8px] text-[#FAF4F0] max-md:text-[38px]">
                    Real-world learning for your students.
                  </h1>
                  <p className="m-[0_0_18px] text-[15px] leading-[1.5] text-[#EDE6DA]">
                    A multi-day programme for deans, IQAC and placement cells. Calibrated for Management, Engineering, Law and Liberal Arts cohorts.
                  </p>
                  <div className="flex flex-wrap items-center gap-[22px]">
                    <a className="tint-c inline-flex items-center gap-[6px] p-[12px_22px] rounded-[999px] [background:rgba(241,230,223,0.16)] text-[#F1E6DF] no-underline font-extrabold text-[15px]" href="#proposal">
                      Request a proposal
                    </a>
                    <a className="tl p-[4px_0] text-[#FAF4F0] no-underline font-bold text-[15px]" href="#estimator">
                      Estimate cost
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[36px_48px] w-[1240px] h-[106px] max-[1340px]:w-auto max-lg:h-auto relative max-md:px-[20px]">
            <div className="grid grid-cols-[repeat(4,_1fr)] [border-top:2px_solid_rgba(91,124,255,0.45)] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))]">
              <div className="p-[20px_20px_0_0]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] max-md:text-[32px]">
                  2–7
                </p>
                <p className="m-[4px_0_0] text-[14px] text-[#8F8B7C]">
                  {"days, flexible & extendable"}
                </p>
              </div>
              <div className="p-[20px] [border-left:1px_solid_#2E2F27]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] max-md:text-[32px]">
                  20+
                </p>
                <p className="m-[4px_0_0] text-[14px] text-[#8F8B7C]">
                  students per cohort
                </p>
              </div>
              <div className="p-[20px] [border-left:1px_solid_#2E2F27] max-lg:[border-left:0] max-lg:pl-0">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] max-md:text-[32px]">
                  12
                </p>
                <p className="m-[4px_0_0] text-[14px] text-[#8F8B7C]">
                  core competencies tracked
                </p>
              </div>
              <div className="p-[20px] [border-left:1px_solid_#2E2F27]">
                <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] max-md:text-[32px]">
                  ₹3,000
                </p>
                <p className="m-[4px_0_0] text-[14px] text-[#8F8B7C]">
                  from, per student per day, all-inclusive
                </p>
              </div>
            </div>
          </section>
          <section className="p-[24px_0_48px]">
            <div className="max-w-[1240px] m-[0_auto] p-[56px_48px_64px] text-[#FAF4F0] opacity-[1] max-md:px-[20px]">
              <div className="grid grid-cols-[420px_1fr] max-lg:grid-cols-1 max-lg:justify-items-center gap-[60px] items-center max-md:gap-[32px]">
                <div className="relative w-[420px] h-[420px] max-md:w-[320px] max-md:h-[320px]">
                  <div className="dial absolute inset-0 rounded-[50%] [border:1.5px_solid_rgba(241,230,223,0.35)]" style={{ rotate: vals.dialRot }}>
                    <span className="absolute left-[50%] top-[-11px] w-[22px] h-[22px] ml-[-11px] rounded-[50%] [background:#5B7CFF]" />
                  </div>
                  <div className="absolute inset-[60px] max-md:inset-[30px] rounded-[50%] [background:#24251E] [border:1px_solid_#33342C] text-[#FAF4F0] flex flex-col items-center justify-center text-center p-[30px] max-md:p-[22px]">
                    <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[64px] leading-[1] text-[#5b7cff] max-md:text-[44px] max-lg:text-[56px]">
                      {vals.cur?.n}
                    </p>
                    <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[22px] text-[#ebdcd2]">
                      {vals.cur?.t}
                    </p>
                    <p className="m-0 text-[14px] leading-[1.5] text-[#D8CFBC]">
                      {vals.cur?.d}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                    THE LEARNING CYCLE
                  </p>
                  <h2 className="m-[10px_0_22px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[46px] leading-[1.02] tracking-[-1px] text-[#ebdcd2] max-md:text-[32px]">
                    Four stages,{" "}
                    <span className="mark">
                      every round.
                    </span>
                  </h2>
                  <div className="flex flex-col gap-[8px]">
                    {(vals.cycle || []).map((c, $index) => (
                      <React.Fragment key={$index}>
                        <button className="stg flex items-center gap-[16px] p-[16px_18px] rounded-[14px] [border:1px_solid_#33342C] text-left [font:700_17px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={c.on} onClick={c.pick} style={{ background: c.bg, color: c.fg }}>
                          <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold">
                            {c.n}
                          </span>
                          {c.t}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <p className="m-[14px_0_0] text-[13px] text-[#8F8B7C]">
                    Tap a stage, or let it cycle.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="[background:#16170F] [border-top:1px_solid_#24251E] [border-bottom:1px_solid_#24251E] text-[#FAF4F0] opacity-[1]">
            <div className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]">
              <div className="grid grid-cols-[1fr_1.6fr] gap-[48px] max-md:grid-cols-1 max-md:gap-[32px]">
                <div className="sticky top-[24px] [align-self:start] max-md:static">
                  <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                    PROGRAMME OUTLINE
                  </p>
                  <h2 className="m-[10px_0_20px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] leading-[1.02] tracking-[-1px] text-[#ebdcd2] max-md:text-[32px]">
                    What your students actually do.
                  </h2>
                  <div className="h-[260px] rounded-[20px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                    <img className="block w-full h-full object-cover [object-position:40%_50%]" src="/img/pitch-arena.jpg" alt="A student pitching on stage to a judges panel at the Startup Pitch Arena final round" />
                  </div>
                </div>
                <ol className="m-0 p-0 [list-style:none]">
                  {(vals.modules || []).map((m, $index) => (
                    <React.Fragment key={$index}>
                      <li className="rv grid grid-cols-[54px_1fr] gap-[16px] p-[22px_0] [border-bottom:1px_solid_rgba(91,124,255,0.25)]">
                        <span className="num [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px] text-[#565449]">
                          {m.n}
                        </span>
                        <div>
                          <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#8F8B7C]">
                            {m.tag}
                          </p>
                          <p className="m-[5px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[23px]">
                            {m.t}
                          </p>
                          <p className="m-0 text-[15px] leading-[1.5] text-[#D8CFBC]">
                            {m.d}
                          </p>
                        </div>
                      </li>
                    </React.Fragment>
                  ))}
                </ol>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]" id="estimator">
            <div className="grid grid-cols-[1.15fr_1fr] gap-[24px] max-md:grid-cols-1">
              <div className="p-[34px] rounded-[26px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] max-md:p-[22px]">
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5A574C]">
                  COHORT COST ESTIMATOR
                </p>
                <label className="block mt-[24px]">
                  <span className="flex justify-between font-bold text-[15px]">
                    <span>
                      Students
                    </span>
                    <span>
                      {vals.students}
                    </span>
                  </span>
                  <input className="mt-[12px] [accent-color:#11120D]" type="range" min="20" max="200" step="5" value={vals.students} onChange={vals.setStudents} />
                </label>
                <label className="block mt-[24px]">
                  <span className="flex justify-between font-bold text-[15px]">
                    <span>
                      Days
                    </span>
                    <span>
                      {vals.days}
                    </span>
                  </span>
                  <input className="mt-[12px] [accent-color:#11120D] text-[#5b7cff]" type="range" min="2" max="7" step="1" value={vals.days} onChange={vals.setDays} />
                </label>
                <div className="mt-[30px] pt-[24px] [border-top:1px_solid_#DACBC1]">
                  <p className="m-0 text-[14px] text-[#565449]">
                    Estimated starting total
                  </p>
                  <p className={`${vals.bumpClass ?? ''} m-[4px_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[64px] tracking-[-2px] text-[#11120d] max-md:text-[44px] max-lg:text-[56px]`}>
                    {vals.total}
                  </p>
                  <p className="m-0 text-[14px] text-[#3A3830]">
                    {vals.perStudent}{" "}per student · from ₹3,000 per student per day
                  </p>
                  <p className="m-[12px_0_0] text-[12px] leading-[1.5] text-[#5A574C]">
                    Final quotes vary with accommodation tier, custom technical workshops and extended Delhi/NCR industry visits.
                  </p>
                </div>
              </div>
              <div className="p-[34px] rounded-[26px] [border:1px_solid_#2E2F27] text-[#FAF4F0] [background:#11120D] max-md:p-[22px]">
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  ALL-INCLUSIVE
                </p>
                <ul className="m-[16px_0_0] p-0 [list-style:none] flex flex-col gap-[11px]">
                  {(vals.included || []).map((i, $index) => (
                    <React.Fragment key={$index}>
                      <li className="flex gap-[10px] text-[15px] text-[#FAF4F0]">
                        <span className="text-[#D8CFBC]" aria-hidden="true">
                          ✓
                        </span>
                        {i}
                      </li>
                    </React.Fragment>
                  ))}
                </ul>
                <p className="m-[20px_0_0] text-[13px] leading-[1.55] text-[#8F8B7C]">
                  Top performers can qualify for the International Youth Summit (December edition) and the Special Winners' Arena, subject to eligibility.
                </p>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[0_48px_72px] max-md:px-[20px]">
            <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              CAMPUS CHAPTERS
            </p>
            <h2 className="m-[10px_0_26px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] tracking-[-1px] text-[#ebdcd2] max-md:text-[32px]">
              Launch an official chapter on your campus.
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,_minmax(270px,_1fr))] [border-top:1px_solid_rgba(91,124,255,0.25)] [border-left:1px_solid_rgba(91,124,255,0.25)]">
              {(vals.benefits || []).map((b, $index) => (
                <React.Fragment key={$index}>
                  <div className="mod p-[24px] cursor-pointer [border-right:1px_solid_rgba(91,124,255,0.25)] [border-bottom:1px_solid_rgba(91,124,255,0.25)]" role="button" tabIndex="0" aria-pressed={b.on} onClick={b.pick} style={{ background: b.bg, color: b.fg }}>
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px]" style={{ color: b.mu }}>
                      {b.tag}
                    </p>
                    <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[21px]">
                      {b.t}
                    </p>
                    <p className="m-0 text-[14px] leading-[1.5]" style={{ color: b.bd }}>
                      {b.d}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="[background:#16170F] [border-top:1px_solid_#24251E]" id="proposal">
            <div className="max-w-[1240px] m-[0_auto] p-[72px_48px] grid grid-cols-[1fr_1.3fr] gap-[48px] max-md:px-[20px] max-md:grid-cols-1 max-md:gap-[32px]">
              <div>
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  REQUEST A PROPOSAL
                </p>
                <h2 className="m-[10px_0_14px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] leading-[1.02] tracking-[-1px] max-md:text-[32px]">
                  Tell us about your cohort.
                </h2>
                <p className="m-0 text-[16px] leading-[1.55] text-[#D8CFBC]">
                  We'll reply with a tailored plan and quote. See the{" "}
                  <a className="text-[#FAF4F0] font-bold" href="https://www.interactup.in/immersion.html" target="_blank" rel="noopener">
                    full Immersion page
                  </a>
                  .
                </p>
              </div>
              <div>
                {vals.notSent ? (
                  <>
                    <div className="grid grid-cols-[1fr_1fr] gap-[14px] max-md:grid-cols-1">
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        University / college
                        <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" placeholder="College name and city" />
                      </label>
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        Faculty / coordinator
                        <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" placeholder="Full name" />
                      </label>
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        Official email
                        <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="email" placeholder="name@college.edu.in" />
                      </label>
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        Phone / WhatsApp
                        <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="tel" placeholder="+91" />
                      </label>
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        Cohort size
                        <input className="min-h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="number" min="20" placeholder="Minimum 20 students" />
                      </label>
                      <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#8F8B7C]">
                        Preferred month
                        <span className="relative block">
                          <select className="pm w-full min-h-[48px] p-[0_40px_0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [appearance:none] [-webkit-appearance:none] cursor-pointer max-md:px-[20px]" required defaultValue="">
                            <option value="" disabled>
                              Select a month
                            </option>
                            <option>
                              January
                            </option>
                            <option>
                              February
                            </option>
                            <option>
                              March
                            </option>
                            <option>
                              April
                            </option>
                            <option>
                              May
                            </option>
                            <option>
                              June
                            </option>
                            <option>
                              July
                            </option>
                            <option>
                              August
                            </option>
                            <option>
                              September
                            </option>
                            <option>
                              October
                            </option>
                            <option>
                              November
                            </option>
                            <option>
                              December
                            </option>
                          </select>
                          <svg className="absolute right-[16px] top-[50%] [transform:translateY(-50%)] pointer-events-none" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8F8B7C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </span>
                      </label>
                    </div>
                    <button className="tint mt-[20px] inline-flex items-center gap-[6px] min-h-[50px] p-[0_24px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.send}>
                      Send request
                    </button>
                  </>
                ) : null}
                {vals.sent ? (
                  <>
                    <div className="in p-[30px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27] text-[#FAF4F0]">
                      <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                        Request received ✓
                      </p>
                      <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                        Our team will reach out on WhatsApp and email with a tailored proposal.
                      </p>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
