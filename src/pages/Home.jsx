import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import { AuthConsumer } from '../lib/auth.jsx';
import SmartLink from '../components/SmartLink.jsx';
import MobileMenu from '../components/MobileMenu.jsx';
import Footer from '../components/Footer.jsx';
import css from '../styles/Home.css?inline';

export const title = "InteractUp – motion-ready homepage";

export default class Home extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { idx: 0, secs: 30, running: false, count: 0, wordTick: 0, micMode: '' };
    this.words = ['room.', 'stage.', 'future.'];
    this.topics = [
      'The best advice you ever ignored',
      'Should college attendance be optional?',
      'A small thing that makes your city great',
      'Pitch your favourite snack to an investor',
      'The skill every student should learn by 20'
    ];
  }
  componentDidMount() {
    const t0 = Date.now() + 700, dur = 1600;
    const tick = () => {
      const p = Math.min(1, Math.max(0, (Date.now() - t0) / dur));
      this.setState({ count: 1 - Math.pow(1 - p, 3) });
      if (p < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    this.wordStart = setTimeout(() => {
      this.wordTimer = setInterval(() => {
        if (this.props.motion === false || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
        this.setState({ wordTick: this.state.wordTick + 1 });
      }, 2600);
    }, 1800);
  }
  magMove(e) {
    if (this.props.motion === false || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.28, dy = (e.clientY - r.top - r.height / 2) * 0.35;
    el.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
  }
  magLeave(e) { e.currentTarget.style.transform = ''; }
  heroMove(e) {
    if (this.props.motion === false || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const spot = e.currentTarget.querySelector('.m-spot');
    if (!spot) return;
    const r = spot.getBoundingClientRect();
    spot.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    spot.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
  componentWillUnmount() { this.stopAudio(); clearInterval(this.timer); clearInterval(this.wordTimer); clearTimeout(this.wordStart); cancelAnimationFrame(this.raf); }
  start() {
    if (this.state.running) { clearInterval(this.timer); this.stopAudio(); this.setState({ running: false, secs: 30 }); return; }
    this.setState({ running: true, secs: 30 });
    this.startAudio();
    this.timer = setInterval(() => {
      const s = this.state.secs - 1;
      if (s <= 0) { clearInterval(this.timer); this.stopAudio(); this.setState({ secs: 0, running: false }); }
      else this.setState({ secs: s });
    }, 1000);
  }
  spin() {
    clearInterval(this.timer);
    this.stopAudio();
    this.setState({ idx: (this.state.idx + 1) % this.topics.length, secs: 30, running: false });
  }
  setLevel(v) {
    const el = document.querySelector('[data-motion=mic-stage]');
    if (el) el.style.setProperty('--lvl', v.toFixed(3));
  }
  async startAudio() {
    this.stopAudio();
    const token = (this.audioToken = (this.audioToken || 0) + 1);
    let analyser = null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (token !== this.audioToken) { stream.getTracks().forEach((t) => t.stop()); return; }
      this.stream = stream;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.actx = new Ctx();
      analyser = this.actx.createAnalyser();
      analyser.fftSize = 512;
      this.actx.createMediaStreamSource(stream).connect(analyser);
      this.setState({ micMode: 'live' });
    } catch (err) {
      this.setState({ micMode: 'demo' });
    }
    const buf = analyser ? new Uint8Array(analyser.fftSize) : null;
    let smooth = 0;
    const t0 = performance.now();
    const loop = () => {
      if (token !== this.audioToken) return;
      let v;
      if (analyser) {
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) { const d = (buf[i] - 128) / 128; sum += d * d; }
        v = Math.min(1, Math.sqrt(sum / buf.length) * 5);
      } else {
        const t = (performance.now() - t0) / 1000;
        v = 0.25 + 0.55 * Math.abs(Math.sin(t * 6.3) * Math.sin(t * 2.1 + 1)) + 0.15 * Math.random();
      }
      smooth = smooth * 0.6 + v * 0.4;
      this.setLevel(smooth);
      this.araf = requestAnimationFrame(loop);
    };
    this.araf = requestAnimationFrame(loop);
  }
  stopAudio() {
    this.audioToken = (this.audioToken || 0) + 1;
    cancelAnimationFrame(this.araf);
    if (this.stream) { this.stream.getTracks().forEach((t) => t.stop()); this.stream = null; }
    if (this.actx) { try { this.actx.close(); } catch (e) {} this.actx = null; }
    this.setLevel(0);
  }
  micMove(e) {
    if (this.props.motion === false || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    el.style.setProperty('--tilt', (-dx * 7).toFixed(2) + 'deg');
  }
  micLeave(e) { e.currentTarget.style.setProperty('--tilt', '0deg'); }
  renderVals() {
    const { idx, secs, running, count, wordTick } = this.state;
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = (this.props.motion ?? true) && !reduce;
    const k = motion ? count : 1;
    const fmt = (to, suffix, pre) => (pre || '') + Math.round(to * k).toLocaleString('en-IN') + suffix;
    const heights = [30,55,40,75,50,90,60,35,80,45,70,95,50,65,30,85];
    const lit = Math.round(((30 - secs) / 30) * heights.length);
    const foot = [];
    for (let i = 0; i < 60; i++) foot.push((20 + Math.round(Math.abs(Math.sin(i * 0.7) * 60 + Math.sin(i * 0.23) * 20))) + '%');
    return {
      motionClass: motion ? '' : 'm-still',
      reviews: [
        { n: 'AS', quote: 'In my first semester at university, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in a top-bracket role.', name: 'Arjun S.', role: 'Postgraduate Fellow, Class of 2026' },
        { n: 'RK', quote: 'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.', name: 'Rhea K.', role: 'Undergraduate Leader, Delhi Chapter' },
        { n: 'TM', quote: 'The Connect Circles saved my mental health during placement season. Having a group of 6,000+ supportive peers behind you makes you unstoppable.', name: 'Tanvi M.', role: 'Core Committee Member' }
      ].map((r, i) => ({ ...r, bg: i === 1 ? '#F1E6DF' : '#1C1D17', fg: i === 1 ? '#11120D' : '#FAF4F0', dot: i === 1 ? '#11120D' : '#33342C', dotFg: i === 1 ? '#F1E6DF' : '#FAF4F0' })),
      revPrev: () => { const el = document.querySelector('[data-motion=review-strip]'); if (el) el.scrollBy({ left: -336, behavior: 'smooth' }); },
      revNext: () => { const el = document.querySelector('[data-motion=review-strip]'); if (el) el.scrollBy({ left: 336, behavior: 'smooth' }); },
      word: this.words[wordTick % this.words.length],
      wordClass: wordTick === 0 ? 'wc-0' : (wordTick % 2 ? 'wc-a' : 'wc-b'),
      heroMove: (e) => this.heroMove(e),
      magMove: (e) => this.magMove(e),
      magLeave: (e) => this.magLeave(e),
      runClass: running ? 'is-running' : '',
      recColor: running ? '#D8CFBC' : '#D8CFBC',
      dash: (163.4 * (1 - secs / 30)).toFixed(1),
      micStatus: running ? (this.state.micMode === 'live' ? 'Listening — the waves follow your voice' : 'Demo waves — allow microphone access to see your own voice') : 'Press start, then speak for 30 seconds',
      micMove: (e) => this.micMove(e),
      micLeave: (e) => this.micLeave(e),
      swapClass: idx % 2 ? 'sw-b' : 'sw-a',
      topic: this.topics[idx],
      secs: secs,
      startLabel: running ? 'Stop' : (secs === 0 ? 'Again' : 'Start 30 seconds'),
      start: () => this.start(),
      spin: () => this.spin(),
      bars: heights.map((h, i) => ({ h: h + '%', color: i < lit ? '#D8CFBC' : '#33342C' })),
      footBars: foot,
      faq: [
        { q: 'What if I freeze?', a: 'Everyone does at first — that is why rounds are only 30 seconds. Take a new topic and try again whenever you like.' },
        { q: 'Do I need any experience?', a: 'No. Most members start as nervous beginners. The Speaker Booth or a small Fluency batch (capped at 4 people) is a gentle first step.' },
        { q: 'Is it really free?', a: 'Joining the community and its programs is free. The few paid offerings, like the college Immersion Programme, are always clearly marked.' }
      ],
      steps: [
        { n: '1', title: 'Pick a topic', body: 'Hit Start — a surprise topic appears.' },
        { n: '2', title: 'Speak for 30 seconds', body: 'No sign-up. Just you and the mic.' },
        { n: '3', title: 'Join your circle', body: 'Get matched to a free group that fits you.' }
      ],
      stats: [
        { n: fmt(6000, '+'), to: '6000', label: 'members across India' },
        { n: fmt(45, '+'), to: '45', label: 'campuses' },
        { n: '₹0', to: '0', label: 'to join' }
      ],
      paths: [
        { top: '96px', num: '01', tag: 'FOR STUDENTS', title: 'Find your voice', body: 'Fluency batches, impromptu debates, mock interviews and national competitions.', bg: 'linear-gradient(140deg, #6A685C 0%, #565449 50%, #3C3B32 100%)', fg: '#FAF4F0', line: '#FAF4F0', shape: '#5B7CFF', numLine: '#7A786B', r1: '50%', r2: '50%' },
        { top: '124px', num: '02', tag: 'FOR PROFESSIONALS', title: 'Grow your circle', body: 'City meetups, domain circles, referrals and a saving & investment community.', bg: 'linear-gradient(140deg, #EDDFD6 0%, #D8CFBC 100%)', fg: '#11120D', line: '#11120D', shape: '#11120D', numLine: '#B3A98F', r1: '50%', r2: '8px' },
        { top: '152px', num: '03', tag: 'FOR FOUNDERS', title: 'Build something real', body: 'Pitch arenas, idea testing, co-founder matching and funding expos.', bg: 'linear-gradient(140deg, #2A2B23 0%, #1A1B15 55%, #0B0C08 100%)', fg: '#FAF4F0', line: '#FAF4F0', shape: '#5B7CFF', numLine: '#3C3B32', r1: '8px', r2: '50% 50% 50% 4px' }
      ],
      levels: [
        { n: 'L1', name: 'First mic', desc: 'You start here — your first 30-second round', bg: '#5B7CFF', fg: '#11120D', ring: '#5B7CFF' },
        { n: 'L2', name: 'Regular', desc: 'Weekly debates & circles', bg: '#11120D', fg: '#FAF4F0', ring: '#3C3B32' },
        { n: 'L3', name: 'Contender', desc: 'Verified competition wins', bg: '#11120D', fg: '#FAF4F0', ring: '#565449' },
        { n: 'L4', name: 'Leader', desc: 'Host a chapter, mentor', bg: '#11120D', fg: '#FAF4F0', ring: '#D8CFBC' },
        { n: 'L5', name: 'National stage', desc: 'Core Committee & Youth Summit', bg: '#5B7CFF', fg: '#11120D', ring: '#5B7CFF' }
      ],
      live: [
        { kind: 'VENTURE', title: 'Be a Co-Founder: build India’s next social experiences brand', prize: 'Up to ₹1,00,000 investment' },
        { kind: 'HACKATHON', title: 'InteractUp NEXUS National Hackathon', prize: '₹50,000 prize pool' },
        { kind: 'DEBATE', title: 'The Great Debate: delimitation and political representation', prize: 'National level' }
      ]
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Home" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap"]} />
        <div className={`${vals.motionClass ?? ''} [background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] [overflow-x:clip]`}>
          <header className="relative z-[5] max-nav:z-[30] max-w-[1240px] m-[0_auto] p-[22px_48px] max-md:p-[14px_20px] flex flex-wrap items-center justify-between gap-[16px] max-md:px-[20px]" data-motion="nav-drop">
            <a className="flex items-center no-underline" href="#top" aria-label="InteractUp home">
              <svg className="block h-[36px] w-auto overflow-visible" viewBox="10 -82 600 116" role="img" aria-label="InteractUp">
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="446" y="0" textAnchor="end" fontSize="100" fill="#FAF4F0">
                  Interact
                </text>
                <g transform="translate(458 0)">
                  <clipPath id="home-mic">
                    <ellipse cx="33" cy="-42" rx="13" ry="20" />
                  </clipPath>
                  <path d="M6.5 -63 V-29 a26.5 26.5 0 0 0 53 0 V-63" fill="none" stroke="#5B7CFF" strokeWidth="13" strokeLinecap="round" />
                  <line x1="33" y1="4" x2="33" y2="24" stroke="#5B7CFF" strokeWidth="10" strokeLinecap="round" />
                  <line x1="19" y1="28" x2="47" y2="28" stroke="#5B7CFF" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="33" cy="-42" rx="17" ry="24" fill="#FAF4F0" />
                  <g clipPath="url(#home-mic)" stroke="#11120D" strokeWidth="2.6">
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
            </a>
            <nav className="flex flex-wrap gap-[28px] text-[15px] font-medium max-nav:hidden" aria-label="Main">
              <SmartLink className="text-[#D8CFBC]" href="/programs">
                Programs
              </SmartLink>
              <SmartLink className="text-[#D8CFBC]" href="/events">
                Events
              </SmartLink>
              <SmartLink className="text-[#D8CFBC]" href="/speaker-booth">
                Speaker Booth
              </SmartLink>
              <SmartLink className="text-[#D8CFBC]" href="/colleges">
                For Colleges
              </SmartLink>
              <SmartLink className="text-[#D8CFBC]" href="/partners">
                Partners
              </SmartLink>
              <SmartLink className="text-[#D8CFBC]" href="/about">
                About
              </SmartLink>
            </nav>
            <AuthConsumer>
              {(auth) => (
                <div className="flex gap-[10px] max-nav:hidden">
                  {auth && auth.session ? (
                    <button className="p-[12px_18px] rounded-[999px] text-[#FAF4F0] [border:1px_solid_#565449] font-semibold text-[14px] [background:transparent] [font-family:inherit] leading-[inherit] cursor-pointer" type="button" onClick={auth.signOut}>
                      Log out
                    </button>
                  ) : (
                    <SmartLink className="p-[12px_18px] rounded-[999px] text-[#FAF4F0] [border:1px_solid_#565449] font-semibold text-[14px]" href="/login">
                      Log in
                    </SmartLink>
                  )}
                  <SmartLink className="inline-block p-[12px_20px] rounded-[999px] [background:linear-gradient(135deg,_#8FA6FF_0%,_#5B7CFF_50%,_#3F5FE6_100%)] text-[#11120D] font-bold text-[14px]" href={auth && auth.session ? '/login' : '/join'}>
                    {auth && auth.session ? 'My applications' : 'Join free'}
                  </SmartLink>
                </div>
              )}
            </AuthConsumer>
            <MobileMenu
              links={[
                { label: 'Programs', href: '/programs' },
                { label: 'Events', href: '/events' },
                { label: 'Speaker Booth', href: '/speaker-booth' },
                { label: 'For Colleges', href: '/colleges' },
                { label: 'Partners', href: '/partners' },
                { label: 'About', href: '/about' },
              ]}
              joinBackground="linear-gradient(135deg, #8FA6FF 0%, #5B7CFF 50%, #3F5FE6 100%)"
            />
          </header>
          <section className="relative max-w-[1240px] m-[8px_auto_0] p-[0_48px] max-md:px-[20px]" id="top" onMouseMove={vals.heroMove}>
            <div className="relative p-[80px_0_48px] flex flex-wrap gap-[72px] items-center max-md:gap-[32px]" data-motion="hero-frame">
              <div className="relative [flex:11_1_520px] min-w-[0] [align-self:flex-start] pt-[0] mt-[-2px]">
                <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold [font-size:clamp(44px,_6vw,_86px)] leading-[1.04] tracking-[-2.5px]">
                  <span className="block whitespace-nowrap">
                    <span className="mw">
                      <span className="mw-i [animation-delay:0.15s]">
                        Find
                      </span>
                    </span>
                    {" "}
                    <span className="mw">
                      <span className="mw-i [animation-delay:0.24s]">
                        your
                      </span>
                    </span>
                    {" "}
                    <span className="mw">
                      <span className="mw-i [animation-delay:0.33s]">
                        voice.
                      </span>
                    </span>
                  </span>
                  <span className="gold-text block whitespace-nowrap text-[#D8CFBC]">
                    <span className="mw">
                      <span className="mw-i [animation-delay:0.46s]">
                        Own
                      </span>
                    </span>
                    {" "}
                    <span className="mw">
                      <span className="mw-i [animation-delay:0.55s]">
                        the
                      </span>
                    </span>
                    {" "}
                    <span className="mw">
                      <span className={`${vals.wordClass ?? ''}`} data-motion="word-cycle">
                        {vals.word}
                      </span>
                    </span>
                  </span>
                </h1>
                <p className="m-[28px_0_0] max-w-[520px] text-[19px] leading-[1.55] text-[#D8CFBC]" data-motion="fade-up">
                  India's student-led community for public speaking, leadership and real projects. You don't have to be great to start — you just have to start.
                </p>
                <div className="mt-[34px] flex flex-wrap items-center gap-[14px_20px]" data-motion="fade-up">
                  <SmartLink className="inline-block p-[16px_26px] rounded-[999px] [border:1.5px_solid_#565449] text-[#FAF4F0] font-bold text-[16px]" href="/find-your-circle">
                    Find my circle →
                  </SmartLink>
                  <SmartLink className="p-[16px_8px] text-[#FAF4F0] font-semibold text-[16px] underline [text-underline-offset:4px]" href="/events">
                    See what's live
                  </SmartLink>
                </div>
                <div className="mt-[40px] pt-[24px] [border-top:1px_solid_#2E2F27]" data-motion="how-it-works">
                  <p className="m-[0_0_16px] text-[12px] font-bold tracking-[1.6px] text-[#D8CFBC]">
                    HOW IT WORKS
                  </p>
                  <ol className="m-0 p-0 [list-style:none] flex flex-col gap-[14px]">
                    {(vals.steps || []).map((st, $index) => (
                      <React.Fragment key={$index}>
                        <li className="flex gap-[14px] items-center">
                          <span className="w-[34px] h-[34px] [flex:none] rounded-[50%] [background:#565449] text-[#FAF4F0] flex items-center justify-center [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[15px]">
                            {st.n}
                          </span>
                          <span className="text-[15px] leading-[1.4] text-[#D8CFBC] whitespace-nowrap max-md:whitespace-normal">
                            <strong className="text-[#FAF4F0]">
                              {st.title}
                            </strong>
                            {" "}—{" "}{st.body}
                          </span>
                        </li>
                      </React.Fragment>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="absolute left-[50%] w-[100vw] top-[-140px] bottom-[0] [transform:translateX(-50%)] pointer-events-none [background:radial-gradient(760px_circle_at_72%_46%,_rgba(250,244,240,0.07)_0%,_rgba(250,244,240,0)_70%),_radial-gradient(520px_circle_at_12%_10%,_rgba(86,84,73,0.35)_0%,_rgba(86,84,73,0)_70%)]" data-motion="hero-glow" aria-hidden="true" />
              <div className="m-spot" data-motion="cursor-spotlight" aria-hidden="true" />
              <div className={`${vals.runClass ?? ''} [flex:9_1_420px] min-w-[0] relative h-[640px] z-[1] max-lg:overflow-hidden`} data-motion="mic-stage" onMouseMove={vals.micMove} onMouseLeave={vals.micLeave}>
                <div className="absolute left-[50%] top-[359px] w-[0] h-[0]" data-motion="mic-waves" aria-hidden="true">
                  <div className="absolute left-[0] top-[0] w-[220px] h-[220px] rounded-[50%] [border:1.5px_solid_rgba(216,207,188,0.45)] [transform:translate(-50%,_-50%)_scale(calc(1_+_var(--lvl,_0)_*_0.35))]" data-motion="voice-ring" />
                  <div className="absolute left-[0] top-[0] w-[320px] h-[320px] rounded-[50%] [border:1.5px_solid_#D8CFBC] opacity-[calc(0.35_+_var(--lvl,_0)_*_0.65)] [transform:translate(-50%,_-50%)_scale(calc(1_+_var(--lvl,_0)_*_0.45))]" />
                  <div className="absolute left-[0] top-[0] w-[420px] h-[420px] rounded-[50%] [border:1px_solid_#565449] opacity-[calc(0.25_+_var(--lvl,_0)_*_0.75)] [transform:translate(-50%,_-50%)_scale(calc(1_+_var(--lvl,_0)_*_0.55))]" />
                  <div className="absolute right-[220px] top-[0] [transform:translateY(-50%)] flex items-center gap-[6px] h-[100px]" data-motion="voice-bars">
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.45_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.8_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_1_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.65_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.35_*_84px)] [transition:height_.08s]" />
                  </div>
                  <div className="absolute left-[220px] top-[0] [transform:translateY(-50%)] flex items-center gap-[6px] h-[100px]" data-motion="voice-bars">
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.35_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.7_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_1_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.85_*_84px)] [transition:height_.08s]" />
                    <span className="w-[5px] rounded-[3px] [background:#D8CFBC] h-[calc(8px_+_var(--lvl,_0)_*_0.5_*_84px)] [transition:height_.08s]" />
                  </div>
                </div>
                <div className="absolute left-[50%] top-[-200px] w-[240px] ml-[-120px] [transform-origin:50%_0] [scale:1.3] [transition:transform_.7s_cubic-bezier(.2,.7,.2,1)]" data-motion="mic-hang" style={{ transform: "rotate(var(--tilt, 0deg))" }}>
                  <svg width="240" height="480" viewBox="0 0 240 480" role="img" aria-label="A black vintage microphone hanging from its cable">
                    <defs>
                      <linearGradient id="micBody" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#5A584D" />
                        <stop offset="0.45" stopColor="#1E1F19" />
                        <stop offset="0.7" stopColor="#2C2D25" />
                        <stop offset="1" stopColor="#6A685C" />
                      </linearGradient>
                      <linearGradient id="micChrome" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#6E707C" />
                        <stop offset="0.5" stopColor="#C9CBD4" />
                        <stop offset="1" stopColor="#5A5C66" />
                      </linearGradient>
                      <pattern id="micMesh" width="6" height="6" patternUnits="userSpaceOnUse">
                        <circle cx="3" cy="3" r="1.3" fill="#7A786B" />
                      </pattern>
                      <clipPath id="micHead">
                        <circle cx="120" cy="430" r="46" />
                      </clipPath>
                    </defs>
                    <path d="M120 0 C 108 70, 134 140, 117 200 S 121 248, 120 262" stroke="#6A685C" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <rect x="112" y="256" width="16" height="16" rx="3" fill="#4A4940" />
                    <path d="M106 270 L134 270 L141 380 L99 380 Z" fill="url(#micBody)" />
                    <rect x="115" y="300" width="10" height="20" rx="3" fill="#7A786B" />
                    <rect x="95" y="376" width="50" height="12" rx="4" fill="url(#micChrome)" />
                    <circle cx="120" cy="430" r="46" fill="#24251E" />
                    <rect x="74" y="384" width="92" height="92" fill="url(#micMesh)" clipPath="url(#micHead)" />
                    <ellipse cx="120" cy="430" rx="46" ry="9" fill="none" stroke="#565449" strokeWidth="2" />
                    <ellipse cx="104" cy="412" rx="14" ry="9" fill="#FFFFFF" opacity="0.22" />
                  </svg>
                </div>
                <div className="absolute left-[0] right-[0] bottom-[0] flex flex-col items-center gap-[12px] text-center">
                  <p className={`${vals.swapClass ?? ''} m-0 max-w-[440px] min-h-[60px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[26px] leading-[1.15] text-[#FAF4F0]`} data-motion="topic-swap">
                    {vals.topic}
                  </p>
                  <div className="flex items-center gap-[12px]">
                    <div className="relative w-[60px] h-[60px] [flex:none]">
                      <svg className="absolute inset-0 [transform:rotate(-90deg)]" width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
                        <circle cx="30" cy="30" r="26" fill="none" stroke="#33342C" strokeWidth="4" />
                        <circle data-motion="ring-progress" cx="30" cy="30" r="26" fill="none" stroke="#D8CFBC" strokeWidth="4" strokeLinecap="round" strokeDasharray="163.4" strokeDashoffset={vals.dash} />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[20px] text-[#FAF4F0]" data-motion="countdown">
                        {vals.secs}
                      </span>
                    </div>
                    <SmartLink className="inline-flex items-center min-h-[60px] p-[0_34px] rounded-[999px] [background:#5B7CFF] text-[#11120D] no-underline [font:800_17px_Inter,_sans-serif] [box-shadow:0_12px_28px_rgba(91,124,255,0.25)]" href="/speaker-booth" data-motion="cta-glow">
                      Start 30 seconds
                    </SmartLink>
                    <button className="min-h-[52px] p-[0_20px] [border:1.5px_solid_#565449] rounded-[999px] [background:transparent] text-[#FAF4F0] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.spin}>
                      New topic ↻
                    </button>
                  </div>
                  <p className="m-0 text-[13px] text-[#D8CFBC]">
                    {vals.micStatus}
                  </p>
                </div>
                <div className="absolute left-[0] top-[36px] [transform:rotate(-5deg)] p-[10px_14px] rounded-[14px] [background:#1C1D17] [border:1px_solid_#33342C] text-[#FAF4F0] text-[14px] font-semibold" data-motion="topic-chip" aria-hidden="true">
                  “Pitch chai to an investor”
                </div>
                <div className="absolute right-[0] top-[104px] [transform:rotate(4deg)] p-[10px_14px] rounded-[14px] [background:#D8CFBC] text-[#11120D] text-[14px] font-bold" data-motion="topic-chip" aria-hidden="true">
                  30s on your hometown
                </div>
                <div className="absolute left-[6px] top-[176px] [transform:rotate(3deg)] p-[10px_14px] rounded-[14px] [background:#1C1D17] [border:1px_solid_#5B7CFF] text-[#FAF4F0] text-[14px] font-semibold" data-motion="topic-chip" aria-hidden="true">
                  Debate: drop exams?
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[48px_48px_0] max-md:px-[20px]">
            <div className="grid grid-cols-[repeat(auto-fit,_minmax(220px,_1fr))] gap-[24px]">
              {(vals.stats || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <div className="pl-[20px] [border-left:2px_solid_#33342C]">
                    <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[64px] leading-[1] tracking-[-2px] text-[#FAF4F0] max-md:text-[44px] max-lg:text-[56px]" data-motion="count-up" data-to={s.to}>
                      {s.n}
                    </p>
                    <p className="m-[8px_0_0] text-[15px] text-[#D8CFBC]">
                      {s.label}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[64px_48px_24px] max-md:px-[20px]" id="paths">
            <p className="m-v m-0 text-[13px] font-semibold tracking-[1.6px] text-[#D8CFBC]">
              THREE DOORS, NOT THIRTEEN
            </p>
            <h2 className="m-[12px_0_36px] [font-family:Arial,_sans-serif] font-bold [font-size:clamp(38px,_4.6vw,_60px)] leading-[1] tracking-[-1px] text-[#ebdcd2]" data-motion="line-rise">
              Who are you walking in as?
            </h2>
            <div className="flex flex-col gap-[28px] pb-[24px]" data-motion="stack">
              {(vals.paths || []).map((p, $index) => (
                <React.Fragment key={$index}>
                  <div className="sticky" style={{ top: p.top }}>
                    <SmartLink className="relative overflow-hidden flex flex-wrap items-end gap-[24px_48px] p-[40px] rounded-[28px] [border:1px_solid_#33342C] min-h-[300px] box-border [box-shadow:0_-24px_60px_rgba(0,0,0,0.45)] max-md:p-[24px]" data-motion="stack-card" href="/programs" style={{ background: p.bg, color: p.fg }}>
                      <span className="absolute right-[32px] top-[12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[180px] leading-[1] [color:transparent] max-md:text-[72px] max-lg:text-[120px]" data-motion="number-slide" aria-hidden="true" style={{ WebkitTextStroke: `1.5px ${p.numLine ?? ''}` }}>
                        {p.num}
                      </span>
                      <span className="relative [flex:1_1_420px] min-w-[0] flex flex-col gap-[16px]">
                        <span className="relative w-[64px] h-[64px]" data-motion="icon-pop" aria-hidden="true">
                          <span className="absolute left-[0] top-[0] w-[44px] h-[44px]" style={{ borderRadius: p.r1, background: p.shape }} />
                          <span className="absolute right-[0] bottom-[0] w-[34px] h-[34px]" style={{ borderRadius: p.r2, border: `2px solid ${p.fg ?? ''}` }} />
                        </span>
                        <span className="text-[13px] font-semibold tracking-[1.4px] opacity-[0.75]">
                          {p.tag}
                        </span>
                        <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] leading-[1] tracking-[-1.2px] max-md:text-[32px]">
                          {p.title}
                        </span>
                        <span className="max-w-[520px] text-[17px] leading-[1.55] opacity-[0.85]">
                          {p.body}
                        </span>
                      </span>
                      <span className="relative p-[14px_22px] rounded-[999px] font-bold text-[15px]" data-motion="arrow-slide" style={{ border: `1px solid ${p.line ?? ''}` }}>
                        Enter →
                      </span>
                    </SmartLink>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[56px_48px_8px] max-md:px-[20px]" id="faq">
            <p className="m-v m-[0_0_16px] text-[12px] font-bold tracking-[1.6px] text-[#5B7CFF]">
              FIRST TIME HERE?
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-[16px] [align-items:start]">
              {(vals.faq || []).map((q, $index) => (
                <React.Fragment key={$index}>
                  <details className="[border:1px_solid_#5B7CFF] rounded-[16px] [background:#1C1D17] p-[18px_20px]">
                    <summary className="cursor-pointer font-bold text-[16px] text-[#FAF4F0]">
                      {q.q}
                    </summary>
                    <p className="m-[10px_0_0] text-[15px] leading-[1.55] text-[#D8CFBC]">
                      {q.a}
                    </p>
                  </details>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[64px_48px_24px] max-md:px-[20px]" id="journey">
            <div className="flex flex-wrap items-end justify-between gap-[12px_32px] mb-[40px]">
              <h2 className="m-0 [font-family:'DM_Sans',_Inter,_sans-serif] font-bold [font-size:clamp(34px,_4vw,_52px)] leading-[1] tracking-[-1px] text-[#ebdcd2]" data-motion="line-rise">
                From first mic to national stage.
              </h2>
              <p className="m-0 max-w-[360px] text-[15px] leading-[1.5] text-[#D8CFBC]">
                Losses pause your streak — they never reset it. Every win is a certificate you can verify.
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-[10%] right-[10%] top-[27px] h-[2px] [background:#565449]" data-motion="draw-line" aria-hidden="true" />
              <div className="relative grid grid-cols-[repeat(5,_minmax(0,_1fr))] gap-[12px] text-center max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
                {(vals.levels || []).map((l, $index) => (
                  <React.Fragment key={$index}>
                    <div className="flex flex-col items-center gap-[12px]">
                      <span className="w-[56px] h-[56px] rounded-[50%] flex items-center justify-center [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[18px]" data-motion="node-pop" style={{ background: l.bg, color: l.fg, border: `2px solid ${l.ring ?? ''}` }}>
                        {l.n}
                      </span>
                      <span className="font-bold text-[16px]">
                        {l.name}
                      </span>
                      <span className="text-[13px] leading-[1.4] text-[#D8CFBC]">
                        {l.desc}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[64px_48px_24px] max-md:px-[20px]" id="live">
            <div className="flex flex-wrap justify-between items-end gap-[20px] mb-[28px]">
              <div>
                <p className="m-0 flex items-center gap-[8px] text-[13px] font-semibold tracking-[1.6px] text-[#FAF4F0]">
                  <span className="w-[8px] h-[8px] rounded-[50%] [background:#D8CFBC]" data-motion="pulse" />
                  LIVE NOW
                </p>
                <h2 className="m-[12px_0_0] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold [font-size:clamp(38px,_4.6vw,_60px)] leading-[1] tracking-[-1px] text-[#ebdcd2]" data-motion="line-rise">
                  Current openings
                </h2>
              </div>
              <SmartLink className="font-semibold text-[15px]" href="/events">
                See all opportunities →
              </SmartLink>
            </div>
            <div className="[border-top:1px_solid_#33342C]">
              {(vals.live || []).map((e, $index) => (
                <React.Fragment key={$index}>
                  <SmartLink className="flex flex-wrap items-center gap-[16px_32px] p-[22px_4px] [border-bottom:1px_solid_#33342C] text-[#FAF4F0]" data-motion="row-reveal" href="/events">
                    <span className="w-[120px] text-[13px] font-semibold tracking-[1.2px] text-[#D8CFBC]">
                      {e.kind}
                    </span>
                    <span className="[flex:1_1_360px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[26px] leading-[1.15] tracking-[-0.5px]">
                      {e.title}
                    </span>
                    <span className="p-[8px_14px] rounded-[999px] [background:#1C1D17] text-[#D8CFBC] text-[14px] font-semibold">
                      {e.prize}
                    </span>
                    <span className="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_#565449] flex items-center justify-center text-[#D8CFBC] font-bold" data-motion="arrow-circle" aria-hidden="true">
                      →
                    </span>
                  </SmartLink>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[64px_48px_24px] max-md:px-[20px]">
            <div className="flex flex-wrap items-end justify-between gap-[12px_24px] mb-[18px]">
              <div>
                <p className="m-v m-0 text-[12px] font-bold tracking-[1.6px] text-[#5B7CFF]">
                  WHAT MEMBERS SAY
                </p>
                <h2 className="m-[10px_0_0] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold [font-size:clamp(30px,_3.4vw,_44px)] leading-[1.05] tracking-[-1px] text-[#ebdcd2]" data-motion="line-rise">
                  Small reviews, big first steps.
                </h2>
              </div>
              <div className="flex gap-[10px]">
                <button className="w-[48px] h-[48px] rounded-[50%] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:700_18px_Inter,_sans-serif] cursor-pointer" type="button" aria-label="Previous reviews" onClick={vals.revPrev}>
                  ←
                </button>
                <button className="w-[48px] h-[48px] rounded-[50%] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:700_18px_Inter,_sans-serif] cursor-pointer" type="button" aria-label="Next reviews" onClick={vals.revNext}>
                  →
                </button>
              </div>
            </div>
            <div className="flex gap-[16px] overflow-x-auto [scroll-snap-type:x_mandatory] [scroll-behavior:smooth] pb-[10px]" data-motion="review-strip">
              {(vals.reviews || []).map((r, $index) => (
                <React.Fragment key={$index}>
                  <figure className="m-v [flex:0_0_320px] [scroll-snap-align:start] m-0 p-[24px] rounded-[22px] [border:1px_solid_#2E2F27] flex flex-col gap-[16px] min-h-[236px] box-border" style={{ background: r.bg, color: r.fg }}>
                    <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[44px] leading-[.6] opacity-[.5] max-md:text-[32px]" aria-hidden="true">
                      “
                    </span>
                    <blockquote className="m-0 text-[16px] leading-[1.5]">
                      {r.quote}
                    </blockquote>
                    <figcaption className="mt-[auto] flex items-center gap-[12px]">
                      <span className="w-[40px] h-[40px] [flex:none] rounded-[50%] flex items-center justify-center font-extrabold text-[14px]" aria-hidden="true" style={{ background: r.dot, color: r.dotFg }}>
                        {r.n}
                      </span>
                      <span className="flex flex-col text-[13px] leading-[1.35]">
                        <strong className="text-[14px]">
                          {r.name}
                        </strong>
                        <span className="opacity-[.75]">
                          {r.role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[56px_48px_56px] max-md:px-[20px]" id="campus">
            <div className="m-v flex flex-wrap items-center justify-between gap-[16px_32px] p-[26px_32px] rounded-[20px] [border:1px_solid_#33342C]" data-motion="fade-up">
              <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[22px]">
                {"For colleges & brands."}{" "}
                <span className="text-[#D8CFBC] font-medium">
                  Open a chapter or partner with us.
                </span>
              </p>
              <div className="flex flex-wrap gap-[20px] font-bold text-[15px]">
                <SmartLink href="/colleges">
                  For colleges →
                </SmartLink>
                <SmartLink href="/partners">
                  For partners →
                </SmartLink>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[8px_48px_80px] max-md:px-[20px]" id="join">
            <div className="m-v relative overflow-hidden rounded-[32px] [background:linear-gradient(120deg,_#2E2E26_0%,_#565449_60%,_#6E6C5F_100%)] text-[#FAF4F0] p-[clamp(36px,_6vw,_72px)] flex flex-wrap items-center justify-between gap-[32px]">
              <div className="absolute right-[-120px] top-[50%] w-[520px] h-[520px] [transform:translate(-50%,_-50%)] rounded-[50%] [border:1px_solid_rgba(0,0,0,0.16)]" data-motion="ripple" aria-hidden="true" />
              <div className="relative [flex:1_1_520px] min-w-[0]">
                <p className="m-0 text-[13px] font-bold tracking-[1.6px] text-[#D8CFBC]">
                  YOU'VE SEEN IT ALL. NOW SAY HELLO.
                </p>
                <h2 className="m-[14px_0_14px] [font-family:'Bricolage_Grotesque'] font-bold [font-size:clamp(40px,_5vw,_68px)] leading-[0.98] tracking-[-1px]" data-motion="line-rise">
                  Your first step is one message away.
                </h2>
                <p className="m-0 max-w-[520px] text-[17px] leading-[1.55] text-[#FAF4F0]">
                  Join the official InteractUp WhatsApp — weekend debates, new competitions and every opening, the moment it drops.
                </p>
              </div>
              <div className="relative flex flex-col items-start gap-[14px]">
                <a className="tint-c inline-flex items-center gap-[12px] p-[22px_32px] rounded-[999px] [background:rgba(250,244,240,0.18)] text-[#FAF4F0] no-underline font-extrabold text-[18px]" href="#">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
                    <path d="M9 10h6M9 13.5h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  {" "}Join the WhatsApp community
                </a>
                <span className="text-[14px] text-[#FAF4F0]">
                  +91 83838 48516 · free · no spam
                </span>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
