import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import css from '../styles/FindYourCircle.css?inline';

export const title = "InteractUp – Find your circle";

export default class FindYourCircle extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { step: 0, answers: [], typing: false };
    this.qs = [
      { q: 'Who are you right now?', opts: [['ug', 'Undergraduate student (any stream)'], ['pg', 'Postgraduate or specialised degree'], ['founder', 'Early-stage founder or entrepreneur'], ['pro', 'Working professional'], ['creative', 'Creative writer, actor or artist']] },
      { q: 'What do you most want to get better at?', opts: [['speak', 'Speaking without fear'], ['career', 'Growing my career & network'], ['startup', 'Building something of my own'], ['wellness', 'Making real friends, feeling calmer']] },
      { q: 'How much time can you give each week?', opts: [['low', 'Under 1 hour'], ['mid', '1–3 hours'], ['high', '3+ hours']] }
    ];
    this.cat = {
      fluency: ['SPEAKING', 'Fluency & Weekend Sessions', 'Small batches of 4 with Mrs. Shweta Shukla. The gentlest way to beat stage fear.'],
      booth: ['SPEAKING', '30-Second Speaker Booth', 'Practise alone, any time, in 30-second rounds. No audience.'],
      theatre: ['SPEAKING', 'Theatre Group', 'Storytelling and acting meetups that build natural stage presence.'],
      core: ['CAREER', 'Core Student Community', 'Mock interviews and national competitions with peers from every stream.'],
      projects: ['CAREER', 'Live Projects', 'Real multi-city industry assignments for your CV.'],
      pro: ['CAREER', 'InteractUp Professionals', 'City meetups, referrals and domain circles.'],
      nutrients: ['CAREER', 'Mind Nutrients', 'Invite-only peer sessions where you learn by teaching in 10 minutes.'],
      startup: ['STARTUP', 'Start-Up Group', 'Weekly founder check-ins, co-founder matching and pitch showcases.'],
      blueprint: ['STARTUP', 'Blueprint Syndicate', 'Co-create and test business ideas with other builders.'],
      connect: ['WELLNESS', 'Connect Circle', 'Warm circles of 10–12 peers where strangers become friends.'],
      inspire: ['CAREER', 'InspireTalk', 'Hear leaders and founders share what actually worked.']
    };
  }
  componentWillUnmount() { clearTimeout(this.t); }
  pick(val) {
    const answers = this.state.answers.slice(0, this.state.step).concat(val);
    this.setState({ answers, step: this.state.step + 1, typing: true });
    clearTimeout(this.t);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.t = setTimeout(() => this.setState({ typing: false }), reduce ? 0 : 750);
  }
  recommend() {
    const [who, goal, time] = this.state.answers;
    let ids;
    if (goal === 'speak') ids = time === 'low' ? ['booth', 'fluency'] : ['fluency', 'booth', who === 'creative' ? 'theatre' : 'core'];
    else if (goal === 'career') ids = who === 'pro' ? ['pro', 'inspire', 'nutrients'] : ['core', time === 'high' ? 'projects' : 'inspire', 'nutrients'];
    else if (goal === 'startup') ids = ['startup', 'blueprint', time === 'low' ? 'inspire' : 'booth'];
    else ids = ['connect', time === 'low' ? 'booth' : 'fluency'];
    return ids.slice(0, time === 'low' ? 2 : 3);
  }
  renderVals() {
    const { step, answers, typing } = this.state;
    const asking = step < 3;
    const bot = (text) => ({ text, side: 'flex-start', radius: '18px 18px 18px 4px', bg: '#FAF4F0', fg: '#11120D', line: '#DACBC1' });
    const me = (text) => ({ text, side: 'flex-end', radius: '18px 18px 4px 18px', bg: '#11120D', fg: '#FAF4F0', line: '#11120D' });
    const labelOf = (i) => { const o = this.qs[i].opts.find(([v]) => v === answers[i]); return o ? o[1] : ''; };
    const log = [];
    for (let i = 0; i < Math.min(step + 1, 3); i++) {
      if (i === step && typing) break;
      log.push(bot(this.qs[i].q));
      if (i < step) log.push(me(labelOf(i)));
    }
    if (!asking && !typing) log.push(bot('Nice. Here\'s where I\'d start:'));
    const q = this.qs[Math.min(step, 2)];
    const ids = asking ? [] : this.recommend();
    const card = (id) => { const c = this.cat[id]; return { tag: c[0], name: c[1], why: c[2] }; };
    const shades = [['#FAF4F0', '#11120D', '#DACBC1'], ['linear-gradient(140deg, #6A685C 0%, #565449 50%, #3C3B32 100%)', '#FAF4F0', '#6E6C5F']];
    const done = Math.min(step, 3);
    return {
      log, typing,
      showOpts: asking && !typing, showResults: !asking && !typing,
      progressLabel: asking ? 'Question ' + (step + 1) + ' of 3' : 'Your matches are ready',
      bars: [0, 1, 2].map((i) => i < done ? '#5B7CFF' : (i === done ? '#565449' : '#2E2F27')),
      hasRecap: step > 0,
      recap: answers.slice(0, step).map((a, i) => ({ label: labelOf(i), edit: () => { clearTimeout(this.t); this.setState({ step: i, typing: false }); } })),
      options: q.opts.map(([v, label], i) => ({ label, n: i + 1, pick: () => this.pick(v) })),
      restart: () => { clearTimeout(this.t); this.setState({ step: 0, answers: [], typing: false }); },
      best: ids.length ? card(ids[0]) : { tag: '', name: '', why: '' },
      runners: ids.slice(1).map((id, i) => ({ ...card(id), rank: i === 0 ? 'ALSO GREAT' : 'WORTH A TRY', bg: shades[i][0], fg: shades[i][1], line: shades[i][2], delay: (0.12 + i * 0.12) + 's' }))
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="FindYourCircle" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="relative min-h-[100vh] [background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] overflow-hidden">
          <header className="relative z-[2] max-w-[1240px] m-[0_auto] p-[22px_48px] flex items-center justify-between max-md:px-[20px]">
            <SmartLink className="flex items-center no-underline" href="/" aria-label="InteractUp home">
              <svg className="block h-[32px] w-auto overflow-visible" viewBox="10 -82 600 116" role="img" aria-label="InteractUp">
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="446" y="0" textAnchor="end" fontSize="100" fill="#FAF4F0">
                  Interact
                </text>
                <g transform="translate(458 0)">
                  <clipPath id="hd-mic">
                    <ellipse cx="33" cy="-42" rx="13" ry="20" />
                  </clipPath>
                  <path d="M6.5 -63 V-29 a26.5 26.5 0 0 0 53 0 V-63" fill="none" stroke="#5B7CFF" strokeWidth="13" strokeLinecap="round" />
                  <line x1="33" y1="4" x2="33" y2="24" stroke="#5B7CFF" strokeWidth="10" strokeLinecap="round" />
                  <line x1="19" y1="28" x2="47" y2="28" stroke="#5B7CFF" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="33" cy="-42" rx="17" ry="24" fill="#FAF4F0" />
                  <g clipPath="url(#hd-mic)" stroke="#11120D" strokeWidth="2.6">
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
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="530" y="0" fontSize="100" fill="#FAF4F0">
                  p
                </text>
              </svg>
            </SmartLink>
            <SmartLink className="text-[14px] font-semibold text-[#D8CFBC] no-underline max-md:py-[12px]" href="/programs">
              Browse all programs
            </SmartLink>
          </header>
          <div className="gl absolute left-[50%] top-[140px] w-[1100px] h-[900px] ml-[-550px] pointer-events-none [background:radial-gradient(closest-side,_rgba(91,124,255,0.16),_rgba(91,124,255,0)_70%),_radial-gradient(500px_circle_at_30%_30%,_rgba(250,244,240,0.06),_rgba(250,244,240,0)_70%)]" aria-hidden="true" />
          <div className="absolute right-[max(24px,_calc(50%_-_600px))] top-[300px] w-[230px]" aria-hidden="true">
            <div className="fl [animation-delay:-1.5s]">
              <div className="h-[170px] rounded-[20px] [rotate:4deg] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                <img className="block w-full h-full object-cover [object-position:50%_62%]" src="/img/fluency-batch.jpg" alt="A Fluency Batch group at their certificate ceremony" />
              </div>
            </div>
            <div className="fl [animation-delay:-4s] mt-[30px] mr-[40px]">
              <div className="h-[140px] rounded-[20px] [rotate:-3deg] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                <img className="block w-full h-full object-cover [object-position:50%_45%]" src="/img/city-mixer.jpg" alt="Members chatting at an InteractUp City Mixer on a rooftop" />
              </div>
            </div>
          </div>
          <main className="relative z-[1] max-w-[640px] m-[0_auto] p-[24px_24px_80px]">
            <div className="in text-center mb-[26px]">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                FIND YOUR CIRCLE · 1 MINUTE
              </p>
              <h1 className="m-[12px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] leading-[1] tracking-[-1.6px] text-[#FAF4F0] max-md:text-[32px]">
                Not sure where to start?{" "}
                <span className="text-[rgb(91,_124,_255)]">
                  We'll
                </span>
                {" "}
                <span className="text-[rgb(91,_124,_255)]">
                  help
                </span>
                <span className="text-[rgb(91,_124,_255)]">
                  .
                </span>
              </h1>
            </div>
            <div className="in d1 rounded-[28px] [background:#F1E6DF] text-[#11120D] overflow-hidden [box-shadow:0_0_110px_18px_rgba(241,230,223,0.14),_0_0_40px_2px_rgba(241,230,223,0.10),_0_40px_100px_rgba(0,0,0,.5),_0_0_0_1px_rgba(250,244,240,.06)]">
              <div className="p-[16px_20px] [background:#11120D] text-[#FAF4F0]">
                <div className="flex items-center gap-[12px]">
                  <span className="relative w-[42px] h-[42px] rounded-[50%] [background:#FAF4F0] text-[#11120D] flex items-center justify-center font-extrabold">
                    iU
                    <span className="absolute right-[0] bottom-[0] w-[11px] h-[11px] rounded-[50%] [background:#5B7CFF] [border:2px_solid_#11120D]" />
                  </span>
                  <div>
                    <p className="m-0 font-extrabold text-[15px]">
                      InteractUp guide
                    </p>
                    <p className="m-[2px_0_0] text-[12px] text-[#8F8B7C]">
                      {vals.progressLabel}
                    </p>
                  </div>
                  <button className="ml-[auto] min-h-[34px] p-[0_14px] rounded-[999px] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:600_12px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.restart}>
                    Start over
                  </button>
                </div>
                <div className="flex gap-[6px] mt-[14px]">
                  {(vals.bars || []).map((b, $index) => (
                    <React.Fragment key={$index}>
                      <span className="[flex:1] h-[4px] rounded-[99px] [transition:background_.4s]" style={{ background: b }} />
                    </React.Fragment>
                  ))}
                </div>
                {vals.hasRecap ? (
                  <>
                    <div className="flex flex-wrap items-center gap-[6px] mt-[12px]">
                      <span className="text-[11px] font-bold tracking-[1.2px] text-[#8F8B7C] mr-[2px]">
                        YOUR ANSWERS
                      </span>
                      {(vals.recap || []).map((r, $index) => (
                        <React.Fragment key={$index}>
                          <button className="rc min-h-[30px] p-[0_10px_0_12px] rounded-[999px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [font:600_12px_Inter,_sans-serif] cursor-pointer" type="button" onClick={r.edit} aria-label={`Change answer: ${r.label ?? ''}`}>
                            {r.label}{" "}
                            <span className="text-[#8F8B7C]" aria-hidden="true">
                              ✎
                            </span>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
              <div className="min-h-[460px] p-[22px_20px_24px] flex flex-col gap-[10px]" aria-live="polite">
                <div className="bub [align-self:flex-start] max-w-[80%] p-[12px_16px] rounded-[18px_18px_18px_4px] [background:#FAF4F0] [border:1px_solid_#DACBC1] text-[15px]">
                  Hi! I'll help you pick where to start. 👋
                </div>
                {(vals.log || []).map((m, $index) => (
                  <React.Fragment key={$index}>
                    <div className="bub max-w-[80%] p-[12px_16px] text-[15px] leading-[1.45]" style={{ alignSelf: m.side, borderRadius: m.radius, background: m.bg, color: m.fg, border: `1px solid ${m.line ?? ''}` }}>
                      {m.text}
                    </div>
                  </React.Fragment>
                ))}
                {vals.typing ? (
                  <>
                    <div className="td [align-self:flex-start] p-[14px_16px] rounded-[18px_18px_18px_4px] [background:#FAF4F0] [border:1px_solid_#DACBC1] flex gap-[5px]" aria-label="Typing">
                      <span className="w-[7px] h-[7px] rounded-[50%] [background:#5A574C]" />
                      <span className="w-[7px] h-[7px] rounded-[50%] [background:#5A574C]" />
                      <span className="w-[7px] h-[7px] rounded-[50%] [background:#5A574C]" />
                    </div>
                  </>
                ) : null}
                {vals.showOpts ? (
                  <>
                    <div className="bub grid grid-cols-[1fr_1fr] gap-[8px] mt-[8px] max-md:grid-cols-1">
                      {(vals.options || []).map((o, $index) => (
                        <React.Fragment key={$index}>
                          <button className="qr flex items-center gap-[10px] min-h-[50px] p-[0_14px] rounded-[14px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] text-left [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={o.pick}>
                            <span className="k [flex:none] w-[24px] h-[24px] rounded-[7px] [background:#F1E6DF] [border:1px_solid_#DACBC1] flex items-center justify-center text-[12px] font-extrabold">
                              {o.n}
                            </span>
                            {o.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {vals.showResults ? (
                  <>
                    <div className="flex flex-col gap-[10px] mt-[6px]">
                      <div className="bub p-[24px] rounded-[22px] [background:linear-gradient(140deg,_#2A2B23_0%,_#1A1B15_55%,_#0B0C08_100%)] text-[#FAF4F0]">
                        <div className="flex justify-between items-center gap-[10px]">
                          <span className="p-[5px_11px] rounded-[999px] [background:#5B7CFF] text-[#11120D] text-[11px] font-extrabold tracking-[1px]">
                            ★ BEST MATCH
                          </span>
                          <span className="text-[11px] font-bold tracking-[1.2px] text-[#8F8B7C]">
                            {vals.best?.tag}
                          </span>
                        </div>
                        <p className="m-[14px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px] leading-[1.05] tracking-[-.6px]">
                          {vals.best?.name}
                        </p>
                        <p className="m-[0_0_16px] text-[15px] leading-[1.5] text-[#D8CFBC]">
                          {vals.best?.why}
                        </p>
                        <SmartLink className="tint inline-flex items-center gap-[6px] min-h-[44px] p-[0_20px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[14px]" href="/join">
                          Join this
                        </SmartLink>
                      </div>
                      <div className="grid grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))] gap-[10px]">
                        {(vals.runners || []).map((r, $index) => (
                          <React.Fragment key={$index}>
                            <div className="bub p-[18px] rounded-[18px]" style={{ animationDelay: r.delay, background: r.bg, color: r.fg, border: `1px solid ${r.line ?? ''}` }}>
                              <p className="m-0 text-[11px] font-bold tracking-[1.2px] opacity-[.7]">
                                {r.rank}{" "}·{" "}{r.tag}
                              </p>
                              <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.1]">
                                {r.name}
                              </p>
                              <p className="m-[0_0_12px] text-[13px] leading-[1.45] opacity-[.85]">
                                {r.why}
                              </p>
                              <SmartLink className="text-[13px] font-extrabold" href="/join" style={{ color: r.fg }}>
                                Join
                              </SmartLink>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <SmartLink className="[align-self:center] mt-[6px] text-[14px] font-bold text-[#11120D]" href="/programs">
                        Or browse all 13 programs
                      </SmartLink>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }
}
