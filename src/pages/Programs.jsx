import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Programs.css?inline';

export const title = "InteractUp – Programs";

export default class Programs extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { aud: 'all', goal: 'all', open: null, i: 0, dir: 1, n: 0, list: [], ap: 0, name: '', role: '', sent: 0, picking: false };
    const saved = this.load();
    if (saved && saved.stage === 'pick') { this.state.list = saved.picks || []; this.state.picking = true; }
    this.programs = [
      { id: 'core', name: 'Core Student Community', goal: 'speaking', aud: ['student'], cost: 'FREE', short: 'Mock interviews, national speaking competitions and peer learning across every academic stream.', forText: 'Students, every stream', freq: 'Ongoing', what: 'The home base for students: mock interviews, national speaking competitions and peer learning that build real-world confidence.', forLong: 'Students from Engineering, Medical, Law, Management, Commerce, Arts and Sciences.', schedule: 'Ongoing, with competitions announced throughout the year.', gets: ['Mock interview practice', 'Entry to national speaking competitions', 'A peer group across streams'] },
      { id: 'pro', name: 'InteractUp Professionals', goal: 'career', aud: ['professional'], cost: 'FREE', short: 'Cross-industry meetups where professionals share job openings, referrals, transitions and insights.', forText: 'Working professionals', freq: 'City meetups', what: 'A networking circle for working professionals, with city meetups and corporate chapters across every domain.', forLong: 'Working professionals in Engineering, Medical, Law, Management, Finance, Tech and more.', schedule: 'Online and offline city meetups.', gets: ['Referrals and job leads', 'Domain-specific circles', 'A saving & investment community'] },
      { id: 'fluency', name: 'Fluency & Weekend Sessions', goal: 'speaking', aud: ['student', 'professional', 'founder'], cost: 'FREE', short: 'Certified fluency batches, impromptu debates and interpersonal skill circles to beat stage fear.', forText: 'Anyone with stage fear', freq: 'Weekly · Mon/Wed slots', what: 'Small certified fluency batches led by Mrs. Shweta Shukla, plus weekend impromptu debates.', forLong: 'Anyone who wants to speak with more confidence, from total beginners up.', schedule: 'Weekly. Fluency batches run Mon/Wed and are capped at 4 people.', gets: ['Close coaching in a group of 4', 'A fluency certificate', 'Weekend debate practice'] },
      { id: 'nutrients', name: 'Mind Nutrients', goal: 'career', aud: ['student', 'professional'], cost: 'FREE · INVITE', short: 'Invite-only peer sessions on valuations, AI tools and business strategy, taught by members.', forText: 'Curious learners', freq: 'Weekly · invite-only', what: 'Groups of 6–7 members each study a modern topic (AI workflows, policy, valuation, strategy) and teach it back in 10 minutes.', forLong: 'Members across every discipline who enjoy learning deeply and explaining ideas.', schedule: 'Weekly batches. Invite-only: apply via the weekend showcase.', gets: ['Faster thinking under a timer', 'Hard skills taught by peers', 'A close professional network'] },
      { id: 'projects', name: 'Live Projects', goal: 'career', aud: ['student'], cost: 'FREE', short: 'Multi-city industry assignments: stock, mystery and fixed-asset audits, research and corporate work.', forText: 'Students across all branches', freq: 'Project-based', what: 'Structured on-ground assignments for brands and companies, run by vetted pan-India student cohorts.', forLong: 'Students from every branch who want real industry experience beyond textbooks.', schedule: 'Project-based, across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and Tier-2/3 hubs.', gets: ['Real industry work on your CV', 'Field audit and research experience', 'Pan-India team exposure'] },
      { id: 'inspire', name: 'InspireTalk (Leadership)', goal: 'career', aud: ['student', 'professional', 'founder'], cost: 'FREE', short: 'Speaker sessions where leaders, VPs and founders share candid playbooks and career lessons.', forText: 'Everyone', freq: 'Periodic sessions', what: 'Talks from industry leaders and founders sharing what actually worked in their careers.', forLong: 'Anyone who wants to learn directly from people who have done it.', schedule: 'Periodic speaker sessions, announced in the community.', gets: ['Real execution playbooks', 'Q&A with leaders', 'Career lessons you can use'] },
      { id: 'theatre', name: 'Theatre Group', goal: 'speaking', aud: ['student', 'professional'], cost: 'FREE', short: 'Stage acting, storytelling and scriptwriting collectives that build vocal projection and presence.', forText: 'Creative minds', freq: 'Live meetups', what: 'The Weirdo Theatre Collective: writing, script-reading and live acting meetups.', forLong: 'Writers, actors and anyone who wants natural stage presence.', schedule: 'Writing, script-reading and live acting meetups.', gets: ['Vocal projection', 'Storytelling skills', 'Stage presence'] },
      { id: 'linkedin', name: 'LinkedIn Personal Branding', goal: 'career', aud: ['student', 'professional', 'founder'], cost: 'FREE', short: 'Profile optimisation, organic LinkedIn growth, CV reviews and collaborative visibility.', forText: 'Anyone building a brand', freq: 'Lifetime access', what: 'Structured profile optimisation, organic reach growth and CV reviews.', forLong: 'Students and professionals building a personal brand.', schedule: 'Self-paced, with lifetime access.', gets: ['A stronger LinkedIn profile', 'CV review', 'Collaborative reach'] },
      { id: 'blueprint', name: 'Blueprint Syndicate', goal: 'startup', aud: ['founder', 'student'], cost: 'FREE', short: 'An innovation syndicate where builders design business models, prototype and test ideas live.', forText: 'Builders & idea-makers', freq: 'Ongoing', what: 'A collaborative syndicate to co-create business ideas and co-lead startup projects.', forLong: 'Anyone with an idea, or anyone who wants to build one with others.', schedule: 'Ongoing project groups.', gets: ['Co-builders for your idea', 'Live idea testing', 'Business-model practice'] },
      { id: 'startup', name: 'Start-Up Group', goal: 'startup', aud: ['founder'], cost: 'FREE', short: 'Connects early-stage startups with funding expos, VC pathways, pitch arenas and business exposure.', forText: 'Early-stage founders', freq: 'Weekly check-ins', what: 'Weekly peer check-ins for founders, plus MVP testing, co-founder matching and pitch showcases.', forLong: 'Early-stage founders and serious builders.', schedule: 'Weekly peer check-ins and weekend pitch showcases.', gets: ['Co-founder matching', 'Feedback on your MVP', 'Funding expo exposure'] },
      { id: 'connect', name: 'Connect Circle', goal: 'wellness', aud: ['student', 'professional', 'founder'], cost: 'FREE', short: 'Warm peer circles where strangers become real friends, helping beat stress and loneliness.', forText: 'Anyone wanting real friends', freq: 'Circles of 10–12', what: 'Curated emotional-wellness circles of 10–12 peers, with offline city mixers.', forLong: 'Anyone looking for support, friendship and a calmer mind.', schedule: 'Regular circles of 10–12, plus city mixers.', gets: ['A supportive peer circle', 'Bonding games and stories', 'Offline city meetups'] },
      { id: 'social', name: 'InteractUp Social', goal: 'wellness', aud: ['student', 'professional'], cost: 'FREE', short: 'Grassroots welfare drives across schools and local communities, delivering education support.', forText: 'Volunteers', freq: 'Drives', what: 'Social welfare drives in schools and communities focused on education support and civic impact.', forLong: 'Anyone who wants to give back.', schedule: 'Community drives, announced in the group.', gets: ['Real community impact', 'Volunteering experience', 'Leadership on the ground'] },
      { id: 'intl', name: 'InteractUp International', goal: 'career', aud: ['student', 'professional', 'founder'], cost: 'FREE', short: 'Monthly international youth conferences uniting delegates for global dialogue and exchanges.', forText: 'Globally curious minds', freq: 'Monthly', what: 'Monthly international meets with global delegates, summits and cross-border exchanges.', forLong: 'Members who want global exposure and international networks.', schedule: 'Monthly international meets.', gets: ['Global delegate network', 'Summit opportunities', 'Cross-border dialogue'] }
    ];
  }
  pill(key, label, current, setter) {
    const on = key === current;
    return { label, pick: setter, on: String(on), bg: on ? '#FAF4F0' : 'transparent', fg: on ? '#11120D' : '#FAF4F0', border: on ? '#FAF4F0' : '#565449' };
  }
  load() { try { return JSON.parse(window.localStorage.getItem('iu-apply') || 'null'); } catch (e) { return null; } }
  componentDidMount() {
    this.onStore = (e) => { if (e.key === 'iu-apply') { const v = this.load(); if (v && v.stage === 'pick') this.setState({ list: v.picks || [], picking: true }); } };
    window.addEventListener('storage', this.onStore);
  }
  componentWillUnmount() { window.removeEventListener('storage', this.onStore); }
  renderVals() {
    const { aud, goal, open, i, dir, n } = this.state;
    const goalNames = { speaking: 'SPEAKING', career: 'CAREER', startup: 'STARTUP', wellness: 'WELLNESS' };
    const tags = { speaking: ['#F1E6DF', '#11120D'], career: ['#24251E', '#FAF4F0'], startup: ['#565449', '#FAF4F0'], wellness: ['#D8CFBC', '#11120D'] };
    const no = (p) => String(this.programs.indexOf(p) + 1).padStart(2, '0');
    const { list, ap, name, role, sent } = this.state;
    const has = (id) => list.includes(id);
    const toggle = (id) => this.setState({ list: has(id) ? list.filter((x) => x !== id) : list.concat(id) });
    const addLook = (id, onDark) => has(id) ? { added: 'true', addLabel: '✓ Added', addBg: onDark ? '#FAF4F0' : '#11120D', addFg: onDark ? '#11120D' : '#FAF4F0' } : { added: 'false', addLabel: '+ Add', addBg: null, addFg: null };
    const picked = this.programs.filter((p) => has(p.id));
    const shown = this.programs.filter((p) => (aud === 'all' || p.aud.includes(aud)) && (goal === 'all' || p.goal === goal));
    const d = this.programs.find((p) => p.id === open);
    const shades = [
      { bg: '#565449', fg: '#FAF4F0', body: '#E4DCCC', muted: '#B8B19F', line: '#6E6C5F', tagBg: 'rgba(17,18,13,0.25)', tintBg: 'rgba(91,124,255,0.22)', tintFg: '#B9C7FF' },
      { bg: '#E9DDD0', fg: '#11120D', body: '#3A3830', muted: '#6E6A5E', line: '#D6C3B8', tagBg: 'rgba(17,18,13,0.08)', tintBg: 'rgba(91,124,255,0.16)', tintFg: '#3550D9' },
      { bg: '#1A1B15', fg: '#FAF4F0', body: '#D8CFBC', muted: '#8F8B7C', line: '#33342C', tagBg: '#2A2B24', tintBg: 'rgba(91,124,255,0.16)', tintFg: '#A3B4FF' }
    ];
    const go = (step) => { const len = shown.length || 1; this.setState({ i: (Math.min(i, len - 1) + step + len) % len, dir: step, n: n + 1 }); };
    return {
      audiences: [['all', 'Anyone'], ['student', 'Student'], ['professional', 'Professional'], ['founder', 'Founder']].map(([k, l]) => this.pill(k, l, aud, () => this.setState({ aud: k, i: 0, n: n + 1 }))),
      goals: [['all', 'Anything'], ['speaking', 'Speaking'], ['career', 'Career'], ['startup', 'Startup'], ['wellness', 'Wellness']].map(([k, l]) => this.pill(k, l, goal, () => this.setState({ goal: k, i: 0, n: n + 1 }))),
      rows: shown.map((p, i) => ({ ...p, no: no(p), goalLabel: goalNames[p.goal], tagBg: tags[p.goal][0], tagFg: tags[p.goal][1], costLabel: p.cost === 'PAID' ? 'Paid' : (p.cost.includes('INVITE') ? 'Free · invite' : 'Free'), delay: (i * 0.035) + 's', open: () => this.setState({ open: p.id }) })),
      count: shown.length, empty: shown.length === 0, hasCards: shown.length > 0,
      gridClass: n % 2 ? 'g-a' : 'g-b',
      cards: shown.map((p, k) => { const sh = shades[(k + Math.floor(k / 3)) % 3]; const lk = addLook(p.id, sh.fg === '#FAF4F0'); return { ...p, ...sh, ...lk, addBg: lk.addBg || sh.tintBg, addFg: lk.addFg || sh.tintFg, add: () => toggle(p.id), goalLabel: goalNames[p.goal], costTag: p.cost === 'PAID' ? 'PAID' : (p.cost.includes('INVITE') ? 'FREE · INVITE' : 'FREE'), delay: (k * 0.03) + 's', open: () => this.setState({ open: p.id }) }; }),
      cur: (() => { const rows = shown.map((p) => ({ ...p, no: no(p), goalLabel: goalNames[p.goal], tagBg: tags[p.goal][0], tagFg: tags[p.goal][1], costLabel: p.cost === 'PAID' ? 'Paid' : (p.cost.includes('INVITE') ? 'Free · invite' : 'Free'), open: () => this.setState({ open: p.id }) })); return rows[Math.min(i, rows.length - 1)] || {}; })(),
      cardClass: (dir > 0 ? 'cn' : 'cp') + (n % 2 ? '2' : ''),
      prev: () => go(-1), next: () => go(1),
      dots: shown.map((p, k) => { const on = k === Math.min(i, shown.length - 1); return { label: 'Show ' + p.name, on: String(on), w: on ? '32px' : '10px', bg: on ? '#FAF4F0' : '#33342C', pick: () => this.setState({ i: k, dir: k >= i ? 1 : -1, n: n + 1 }) }; }),
      touchStart: (e) => { const t = e.touches ? e.touches[0] : e; this.sx = t.clientX; },
      touchEnd: (e) => { const t = e.changedTouches ? e.changedTouches[0] : e; if (this.sx == null) return; const dx = t.clientX - this.sx; this.sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); },
      reset: () => this.setState({ aud: 'all', goal: 'all', i: 0, n: n + 1 }),
      surprise: () => { const pool = shown.length ? shown : this.programs; this.setState({ open: pool[Math.floor(Math.random() * pool.length)].id }); },
      hasDetail: !!d,
      d: d ? { ...d, no: no(d), goalLabel: goalNames[d.goal], costLong: d.cost === 'PAID' ? 'Paid (lifetime access)' : (d.cost.includes('INVITE') ? 'Free, invite-only' : 'Free'), add: () => toggle(d.id), addLabel: has(d.id) ? '✓ Added to my application' : '+ Add to my application', addBg: has(d.id) ? '#11120D' : 'rgba(91,124,255,0.16)', addFg: has(d.id) ? '#FAF4F0' : '#3550D9' } : { gets: [] },
      showBar: list.length > 0 && ap === 0 && !d, listCount: list.length + ' program' + (list.length > 1 ? 's' : ''), listNames: picked.map((p) => p.name).join(', '),
      clearList: () => this.setState({ list: [] }), startApply: () => this.setState({ ap: 1 }),
      toJoin: () => { const prev = this.load() || {}; try { window.localStorage.setItem('iu-apply', JSON.stringify({ ...prev, stage: 'review', picks: list, name: prev.name || '', college: prev.college || '', city: prev.city || '', role: prev.role || '', email: prev.email || '', phone: prev.phone || '', from: this.state.picking ? (prev.from || null) : '/programs' })); } catch (e) {} },
      picking: this.state.picking, closeApply: () => this.setState(ap === 3 ? { ap: 0, list: [] } : { ap: 0 }),
      applying: ap > 0, a1: ap === 1, a2: ap === 2, a3: ap === 3, applyLabel: ap === 3 ? 'DONE' : 'STEP ' + ap + ' OF 2 · ' + list.length + ' PICKED',
      name, setName: (e) => this.setState({ name: e.target.value }),
      roles: ['Student', 'Postgrad / MBA', 'Professional', 'Founder', 'Creative'].map((l) => ({ label: l, on: String(role === l), pick: () => this.setState({ role: l }), bg: role === l ? '#11120D' : 'transparent', fg: role === l ? '#FAF4F0' : '#11120D', line: role === l ? '#11120D' : '#CFC6B3' })),
      toReview: () => this.setState({ ap: 2 }), toDetails: () => this.setState({ ap: 1 }),
      listItems: picked.map((p) => ({ name: p.name, remove: () => toggle(p.id) })), listEmpty: list.length === 0,
      sendApply: () => { if (list.length) this.setState({ ap: 3, sent: list.length }); },
      sentCount: sent + ' program' + (sent > 1 ? 's' : ''), thanksName: name.trim() ? ', ' + name.trim().split(' ')[0] : '',
      close: () => this.setState({ open: null })
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Programs" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap","https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="programs" />
          {vals.picking ? (
            <>
              <div className="[background:#1C1D17] [border-bottom:1px_solid_#2E2F27]" role="status">
                <p className="max-w-[1240px] m-[0_auto] p-[14px_48px] text-[15px] text-[#D8CFBC] max-md:px-[20px]">
                  <strong className="text-[#FAF4F0]">
                    Finishing your application.
                  </strong>
                  {" "}Tap “+ Add” on the programs you want, then press Continue at the bottom.
                </p>
              </div>
            </>
          ) : null}
          <section className="max-w-[1240px] m-[0_auto] p-[56px_48px_28px] max-md:px-[20px]">
            <div className="grid grid-cols-[1.1fr_1fr] gap-[40px] [align-items:end] max-md:grid-cols-1">
              <div>
                <p className="in m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  THE DIRECTORY · 13 PROGRAMS
                </p>
                <h1 className="in d1 m-[14px_0_0] [font-family:'Bricolage_Grotesque'] font-extrabold text-[72px] leading-[.98] tracking-[-2.5px] text-[#faf4f0] max-md:text-[44px] max-lg:text-[56px]">
                  Find a program
                  <br />
                  that fits you.
                </h1>
              </div>
              <div className="in d2 grid grid-cols-[1.3fr_1fr] grid-rows-[120px_120px] gap-[10px]">
                <div className="row-[span_2] rounded-[18px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                  <img className="block w-full h-full object-cover [object-position:50%_55%]" src="/img/debate-night.jpg" alt="Students cheering a speaker at the JAM 2.0 Speaking Clash" />
                </div>
                <div className="row-[span_2] rounded-[18px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                  <img className="block w-full h-full object-cover [object-position:50%_62%]" src="/img/fluency-batch.jpg" alt="A Fluency Batch group holding certificates and banner at their certificate ceremony" />
                </div>
              </div>
            </div>
          </section>
          <div className="sticky top-[0] z-[4] [background:rgba(17,18,13,.94)] [backdrop-filter:blur(10px)] [border-top:1px_solid_#2E2F27] [border-bottom:1px_solid_#2E2F27]">
            <div className="max-w-[1240px] m-[0_auto] p-[14px_48px] flex flex-col gap-[10px] max-md:px-[20px]">
              <div className="flex flex-wrap items-center justify-between gap-[10px_20px]">
                <div className="flex items-center gap-[6px] flex-wrap" role="group" aria-label="I am a">
                  <span className="w-[52px] text-[12px] font-bold text-[#8F8B7C]">
                    I'M A
                  </span>
                  {(vals.audiences || []).map((a, $index) => (
                    <React.Fragment key={$index}>
                      <button className="chip min-h-[36px] p-[0_14px] rounded-[999px] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" onClick={a.pick} aria-pressed={a.on} style={{ border: `1px solid ${a.border ?? ''}`, background: a.bg, color: a.fg }}>
                        {a.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex items-center gap-[16px]">
                  <span className="text-[13px] text-[#8F8B7C]">
                    {vals.count}{" "}shown
                  </span>
                  <button className="dice min-h-[38px] p-[0_16px] rounded-[999px] [border:1px_solid_#FAF4F0] [background:transparent] text-[#FAF4F0] [font:700_13px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.surprise}>
                    Surprise me
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-[6px] flex-wrap" role="group" aria-label="I want">
                <span className="w-[52px] text-[12px] font-bold text-[#8F8B7C]">
                  FOR
                </span>
                {(vals.goals || []).map((g, $index) => (
                  <React.Fragment key={$index}>
                    <button className="chip min-h-[36px] p-[0_14px] rounded-[999px] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" onClick={g.pick} aria-pressed={g.on} style={{ border: `1px solid ${g.border ?? ''}`, background: g.bg, color: g.fg }}>
                      {g.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          <section className="max-w-[1240px] m-[0_auto] p-[36px_48px_72px] max-md:px-[20px]">
            {vals.hasCards ? (
              <>
                <div className={`${vals.gridClass ?? ''} grid grid-cols-[repeat(3,_1fr)] gap-[18px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1`}>
                  {(vals.cards || []).map((p, $index) => (
                    <React.Fragment key={$index}>
                      <article className="pc flex flex-col p-[24px] rounded-[20px]" style={{ animationDelay: p.delay, background: p.bg, color: p.fg, border: `1px solid ${p.line ?? ''}` }}>
                        <div className="flex justify-between items-center gap-[10px]">
                          <span className="p-[5px_10px] rounded-[999px] text-[11px] font-extrabold tracking-[1px]" style={{ background: p.tagBg, color: p.fg }}>
                            {p.goalLabel}
                          </span>
                          <span className="text-[11px] font-extrabold tracking-[1px]" style={{ color: p.fg }}>
                            {p.costTag}
                          </span>
                        </div>
                        <h2 className="m-[16px_0_10px] [font-family:DM_Sans,_sans-serif] font-extrabold text-[24px] leading-[1.1] tracking-[-.4px]">
                          {p.name}
                        </h2>
                        <p className="m-[0_0_16px] text-[14px] leading-[1.55]" style={{ color: p.body }}>
                          {p.short}
                        </p>
                        <dl className="m-[auto_0_20px] grid grid-cols-[42px_1fr] gap-[6px_10px] text-[13px]">
                          <dt style={{ color: p.muted }}>
                            For
                          </dt>
                          <dd className="m-0">
                            {p.forText}
                          </dd>
                          <dt style={{ color: p.muted }}>
                            Runs
                          </dt>
                          <dd className="m-0">
                            {p.freq}
                          </dd>
                        </dl>
                        <div className="flex items-center justify-between gap-[12px]">
                          <button className="tl p-[6px_0] [border:0] [background:transparent] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={p.open} style={{ color: p.fg }}>
                            Details
                          </button>
                          <button className="tint min-h-[44px] p-[0_22px] inline-flex items-center gap-[6px] [border:0] rounded-[999px] [font:800_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={p.add} aria-pressed={p.added} style={{ background: p.addBg, color: p.addFg }}>
                            {p.addLabel}
                          </button>
                        </div>
                      </article>
                    </React.Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {vals.empty ? (
              <>
                <div className="p-[48px_0] text-center">
                  <p className="m-0 text-[17px] text-[#D8CFBC]">
                    No program matches that mix yet.
                  </p>
                  <button className="mt-[14px] min-h-[44px] p-[0_20px] rounded-[999px] [border:1px_solid_#FAF4F0] [background:transparent] text-[#FAF4F0] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.reset}>
                    Clear filters
                  </button>
                </div>
              </>
            ) : null}
          </section>
          <section className="max-w-[1000px] m-[0_auto_64px] p-[0_48px] max-md:px-[20px]">
            <div className="p-[22px_30px] rounded-[22px] [background:#F1E6DF] text-[#11120D] flex flex-wrap items-center justify-between gap-[14px]">
              <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px] tracking-[-.5px]">
                Still can't choose? Three questions, one minute.
              </p>
              <SmartLink className="tint-d p-[13px_22px] inline-flex items-center gap-[6px] rounded-[999px] [background:rgba(43,44,37,0.26)] text-[#11120D] no-underline font-extrabold text-[15px]" href="/find-your-circle">
                Find my circle
              </SmartLink>
            </div>
          </section>
          {vals.hasDetail ? (
            <>
              <div className="sh fixed inset-0 z-[20] [background:rgba(7,8,6,.6)]" onClick={vals.close} />
              <aside className="dr fixed top-[0] right-[0] bottom-[0] z-[21] w-[min(480px,_100%)] overflow-y-auto [background:#F1E6DF] text-[#11120D] p-[32px] max-md:p-[22px]" role="dialog" aria-label={vals.d?.name}>
                <div className="flex justify-between items-center">
                  <span className="text-[12px] font-bold tracking-[1.4px] text-[#5A574C]">
                    {vals.d?.goalLabel}{" "}·{" "}{vals.d?.no}
                  </span>
                  <button className="w-[40px] h-[40px] rounded-[50%] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[18px] cursor-pointer" type="button" onClick={vals.close} aria-label="Close">
                    ×
                  </button>
                </div>
                <h2 className="m-[16px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[38px] leading-[1.02] tracking-[-1px]">
                  {vals.d?.name}
                </h2>
                <p className="m-0 text-[16px] leading-[1.6] text-[#3A3830]">
                  {vals.d?.what}
                </p>
                <dl className="m-[22px_0_0] grid grid-cols-[90px_1fr] gap-[12px_14px] text-[14px] leading-[1.5]">
                  <dt className="font-bold text-[#5A574C]">
                    Who
                  </dt>
                  <dd className="m-0">
                    {vals.d?.forLong}
                  </dd>
                  <dt className="font-bold text-[#5A574C]">
                    When
                  </dt>
                  <dd className="m-0">
                    {vals.d?.schedule}
                  </dd>
                  <dt className="font-bold text-[#5A574C]">
                    Cost
                  </dt>
                  <dd className="m-0">
                    {vals.d?.costLong}
                  </dd>
                </dl>
                <p className="m-[24px_0_10px] text-[12px] font-bold tracking-[1.4px] text-[#5A574C]">
                  YOU WALK AWAY WITH
                </p>
                <ul className="m-0 p-0 [list-style:none] flex flex-col gap-[8px]">
                  {(vals.d?.gets || []).map((g, $index) => (
                    <React.Fragment key={$index}>
                      <li className="flex gap-[10px] p-[12px_14px] rounded-[12px] [background:#FAF4F0] [border:1px_solid_#DACBC1] text-[15px]">
                        <span aria-hidden="true">
                          ✓
                        </span>
                        {g}
                      </li>
                    </React.Fragment>
                  ))}
                </ul>
                <button className="tint block w-full mt-[26px] p-[16px] [border:0] rounded-[999px] text-center [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.d?.add} style={{ background: vals.d?.addBg, color: vals.d?.addFg }}>
                  {vals.d?.addLabel}
                </button>
              </aside>
            </>
          ) : null}
          {vals.showBar ? (
            <>
              <div className="fixed left-[50%] bottom-[20px] [translate:-50%_0] z-[15] w-[min(760px,_calc(100%_-_32px))] flex items-center gap-[16px] p-[12px_12px_12px_22px] rounded-[999px] [background:#F1E6DF] text-[#11120D] [box-shadow:0_14px_36px_rgba(0,0,0,.35)]" role="region" aria-label="Your application">
                <p className="m-0 [flex:1] min-w-[0] text-[15px] whitespace-nowrap overflow-hidden [text-overflow:ellipsis]">
                  <strong>
                    Applying to{" "}{vals.listCount}
                  </strong>
                  {" "}
                  <span className="text-[#5A574C]">
                    ·{" "}{vals.listNames}
                  </span>
                </p>
                <button className="[border:0] [background:transparent] text-[#5A574C] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.clearList}>
                  Clear
                </button>
                <SmartLink className="tint inline-flex items-center min-h-[46px] p-[0_22px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#3550D9] no-underline [font:800_15px_Inter,_sans-serif]" href="/join" onClick={vals.toJoin}>
                  Continue
                </SmartLink>
              </div>
            </>
          ) : null}
          {vals.applying ? (
            <>
              <div className="fixed inset-0 z-[30] [background:rgba(7,8,6,.6)]" onClick={vals.closeApply} />
              <aside className="fixed top-[0] right-[0] bottom-[0] z-[31] w-[min(480px,_100%)] overflow-y-auto [background:#F1E6DF] text-[#11120D] p-[32px] max-md:p-[22px]" role="dialog" aria-label="Apply">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] font-bold tracking-[1.4px] text-[#5A574C]">
                    {vals.applyLabel}
                  </span>
                  <button className="w-[40px] h-[40px] rounded-[50%] [border:1px_solid_#CFC6B3] [background:transparent] text-[#11120D] text-[18px] cursor-pointer" type="button" onClick={vals.closeApply} aria-label="Close">
                    ×
                  </button>
                </div>
                {vals.a1 ? (
                  <>
                    <h2 className="m-[16px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[34px] leading-[1.05] tracking-[-.8px]">
                      A few details
                    </h2>
                    <p className="m-[0_0_20px] text-[15px] text-[#3A3830]">
                      One profile covers every program you picked.
                    </p>
                    <div className="flex flex-col gap-[12px]">
                      <label className="flex flex-col gap-[6px] text-[13px] font-semibold text-[#5A574C]">
                        Full name
                        <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] [font:500_15px_Inter,_sans-serif]" type="text" value={vals.name} onChange={vals.setName} />
                      </label>
                      <label className="flex flex-col gap-[6px] text-[13px] font-semibold text-[#5A574C]">
                        Email
                        <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] [font:500_15px_Inter,_sans-serif]" type="email" />
                      </label>
                      <label className="flex flex-col gap-[6px] text-[13px] font-semibold text-[#5A574C]">
                        WhatsApp number
                        <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] [font:500_15px_Inter,_sans-serif]" type="tel" />
                      </label>
                      <label className="flex flex-col gap-[6px] text-[13px] font-semibold text-[#5A574C]">
                        {"College / organisation & city"}
                        <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#DACBC1] [background:#FAF4F0] text-[#11120D] [font:500_15px_Inter,_sans-serif]" type="text" />
                      </label>
                    </div>
                    <p className="m-[18px_0_8px] text-[13px] font-semibold text-[#5A574C]">
                      I'm a…
                    </p>
                    <div className="flex flex-wrap gap-[8px]">
                      {(vals.roles || []).map((r, $index) => (
                        <React.Fragment key={$index}>
                          <button className="min-h-[40px] p-[0_14px] rounded-[999px] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={r.on} onClick={r.pick} style={{ border: `1px solid ${r.line ?? ''}`, background: r.bg, color: r.fg }}>
                            {r.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <button className="tint mt-[24px] w-full min-h-[54px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.16)] text-[#3550D9] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.toReview}>
                      Review my application
                    </button>
                  </>
                ) : null}
                {vals.a2 ? (
                  <>
                    <h2 className="m-[16px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[34px] leading-[1.05] tracking-[-.8px]">
                      All good?
                    </h2>
                    <p className="m-[0_0_18px] text-[15px] text-[#3A3830]">
                      You're applying to:
                    </p>
                    <div className="flex flex-col gap-[8px]">
                      {(vals.listItems || []).map((c, $index) => (
                        <React.Fragment key={$index}>
                          <div className="flex justify-between items-center gap-[12px] p-[14px_16px] rounded-[12px] [background:#FAF4F0] [border:1px_solid_#DACBC1] text-[15px] font-bold">
                            <span>
                              {c.name}
                            </span>
                            <button className="[border:0] [background:transparent] text-[#5A574C] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" onClick={c.remove} aria-label={`Remove ${c.name ?? ''}`}>
                              Remove
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    {vals.listEmpty ? (
                      <>
                        <p className="m-0 text-[15px] text-[#3A3830]">
                          Nothing picked. Close this and tap + Add on a program.
                        </p>
                      </>
                    ) : null}
                    <div className="flex gap-[12px] mt-[24px]">
                      <button className="[flex:1] min-h-[54px] [border:0] [background:transparent] text-[#11120D] [font:700_15px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.toDetails}>
                        <span className="tl p-[6px_0]">
                          Edit details
                        </span>
                      </button>
                      <button className="tint [flex:2] min-h-[54px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.16)] text-[#3550D9] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.sendApply}>
                        Send my application
                      </button>
                    </div>
                  </>
                ) : null}
                {vals.a3 ? (
                  <>
                    <div className="mt-[40px] w-[72px] h-[72px] rounded-[50%] [background:#11120D] text-[#F1E6DF] flex items-center justify-center text-[34px] font-black">
                      ✓
                    </div>
                    <h2 className="m-[20px_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[38px] tracking-[-1px]">
                      You're in{vals.thanksName}.
                    </h2>
                    <p className="m-0 text-[15px] leading-[1.55] text-[#3A3830]">
                      We've got your application for{" "}{vals.sentCount}. Next steps arrive on WhatsApp and email.
                    </p>
                    <a className="tint inline-flex mt-[24px] p-[14px_22px] rounded-[999px] [background:rgba(91,124,255,0.16)] text-[#3550D9] no-underline font-extrabold text-[15px]" href="#">
                      Join the WhatsApp
                    </a>
                    <button className="block mt-[14px] [border:0] [background:transparent] text-[#11120D] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.closeApply}>
                      <span className="tl p-[6px_0]">
                        Back to programs
                      </span>
                    </button>
                  </>
                ) : null}
              </aside>
            </>
          ) : null}
          <Footer />
        </div>
      </>
    );
  }
}
