import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/SpeakerBooth.css?inline';

export const title = "InteractUp – 30-Second Speaker Booth";

export default class SpeakerBooth extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { idx: 0, secs: 30, running: false, done: false, mode: '', result: null, shuffling: false, flick: 0 };
    this.topics = ['The best advice you ever ignored', 'Should college attendance be optional?', 'A small thing that makes your city great', 'Pitch your favourite snack to an investor', 'The skill every student should learn by 20', 'What would you change about exams?', '30 seconds on your hometown'];
  }
  componentWillUnmount() { clearInterval(this.timer); clearInterval(this.shuf); this.stopAudio(); }
  setLevel(v) { const el = document.querySelector('[data-motion=mic-stage]'); if (el) el.style.setProperty('--lvl', v.toFixed(3)); }
  async startAudio() {
    const token = (this.tok = (this.tok || 0) + 1);
    this.stats = { frames: 0, voiced: 0, pauses: 0, silentRun: 0, inPause: false, words: '' };
    let analyser = null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (token !== this.tok) { stream.getTracks().forEach((t) => t.stop()); return; }
      this.stream = stream;
      this.actx = new (window.AudioContext || window.webkitAudioContext)();
      analyser = this.actx.createAnalyser(); analyser.fftSize = 512;
      this.actx.createMediaStreamSource(stream).connect(analyser);
      this.setState({ mode: 'live' });
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) { try { this.srOk = true; this.stats.base = ''; this.stats.cur = ''; const rec = new SR(); this.rec = rec; rec.continuous = true; rec.interimResults = true; rec.lang = 'en-IN'; rec.onresult = (e) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; this.stats.cur = t; this.stats.words = this.stats.base + ' ' + t; }; rec.onend = () => { this.stats.base += ' ' + this.stats.cur; this.stats.cur = ''; if (this.rec === rec && token === this.tok) { try { rec.start(); } catch (e2) {} } }; rec.onerror = (e) => { if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) this.srOk = false; }; rec.start(); } catch (err) { this.rec = null; this.srOk = false; } } else { this.srOk = false; }
    } catch (err) { this.setState({ mode: 'demo' }); }
    const buf = analyser ? new Uint8Array(analyser.fftSize) : null;
    let smooth = 0; const t0 = performance.now();
    const loop = () => {
      if (token !== this.tok) return;
      let v;
      if (analyser) { analyser.getByteTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) { const d = (buf[i] - 128) / 128; s += d * d; } v = Math.min(1, Math.sqrt(s / buf.length) * 5); }
      else { const t = (performance.now() - t0) / 1000; v = 0.25 + 0.55 * Math.abs(Math.sin(t * 6.3) * Math.sin(t * 2.1 + 1)) + 0.15 * Math.random(); }
      const st = this.stats; st.frames++;
      if (v > 0.12) { st.voiced++; st.silentRun = 0; st.inPause = false; } else { st.silentRun++; if (st.silentRun > 36 && !st.inPause) { st.pauses++; st.inPause = true; } }
      smooth = smooth * 0.6 + v * 0.4; this.setLevel(smooth);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stopAudio() {
    this.tok = (this.tok || 0) + 1; cancelAnimationFrame(this.raf);
    if (this.rec) { try { this.rec.stop(); } catch (e) {} this.rec = null; }
    if (this.stream) { this.stream.getTracks().forEach((t) => t.stop()); this.stream = null; }
    if (this.actx) { try { this.actx.close(); } catch (e) {} this.actx = null; }
    this.setLevel(0);
  }
  finish() {
    const st = this.stats || { frames: 1, voiced: 0, pauses: 0, words: '' };
    this.stopAudio();
    const noMic = this.state.mode !== 'live';
    const secsUsed = Math.max(5, Math.min(30, Math.round((performance.now() - (this.tStart || performance.now())) / 1000)));
    const talk = noMic ? 0 : Math.round((st.voiced / Math.max(1, st.frames)) * 100);
    const text = ((st.base || '') + ' ' + (st.cur || '') + ' ' + (st.base || st.cur ? '' : (st.words || ''))).replace(/\s+/g, ' ').trim();
    this.setState({ done: true, running: false, secs: 0, result: { noMic, talk, pauses: noMic ? 0 : st.pauses, text, heard: !!this.srOk && text.length > 0, srOk: !!this.srOk, secsUsed } });
  }
  review(r, topic) {
    const STOP = new Set('a an the and or but so to of in on at for with is are was were be been it its this that these those i im me my we our you your he she they them their there here what which who how why when do does did have has had not no yes just very can could would should will about from as by if then than also into out up down more most some any all one two get got make made think thing things'.split(' '));
    const FILL = ['um', 'umm', 'uh', 'uhh', 'like', 'basically', 'actually', 'literally', 'you know', 'i mean', 'kind of', 'sort of'];
    const out = { good: [], fix: [], next: '', stats: [], verdict: '' };
    if (r.noMic) {
      out.verdict = 'We couldn\'t use your microphone, so there is nothing to review yet. Allow microphone access in your browser and give it another go.';
      return out;
    }
    const lower = r.text.toLowerCase();
    const words = lower.replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean);
    const n = words.length;
    const wpm = r.heard ? Math.round(n * 60 / r.secsUsed) : null;
    const fillerHits = [];
    if (r.heard) FILL.forEach((f) => { const c = (lower.match(new RegExp('\\b' + f + '\\b', 'g')) || []).length; if (c) fillerHits.push([f, c]); });
    fillerHits.sort((a, b) => b[1] - a[1]);
    const fillers = fillerHits.reduce((t, x) => t + x[1], 0);
    out.stats.push({ label: 'Spoke for ' + r.talk + '% of the round' });
    if (r.heard) { out.stats.push({ label: n + ' words' }); out.stats.push({ label: '~' + wpm + ' words a minute' }); out.stats.push({ label: fillers + ' filler word' + (fillers === 1 ? '' : 's') }); }
    out.stats.push({ label: r.pauses + ' long pause' + (r.pauses === 1 ? '' : 's') });
    if (!r.heard) {
      if (r.talk >= 60) out.good.push({ text: 'You kept your voice going for most of the round. That is the hardest part for most people.' });
      if (r.talk < 40) out.fix.push({ text: 'You were quiet for most of the 30 seconds. Starting with one simple sentence, even an obvious one, gets you moving.' });
      if (r.pauses > 3) out.fix.push({ text: 'There were ' + r.pauses + ' long pauses. Try thinking of your next point while you finish the current one.' });
      if (!out.good.length) out.good.push({ text: 'You pressed start and spoke. Most people never get that far.' });
      if (!out.fix.length) out.fix.push({ text: 'From your voice alone, the flow sounded steady. We just couldn\'t check your words this time.' });
      out.next = 'Open with your answer in one line, then give a single example from your own life.';
      out.verdict = r.srOk ? 'We heard your voice but couldn\'t make out the words, so this review is based only on how much you spoke and paused.' : 'This browser doesn\'t share the words you say with us, so this review is based only on how much you spoke and paused. Chrome on a computer gives the full review.';
      return out;
    }
    const topicWords = topic.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)).sort((a, b) => b.length - a.length);
    const hit = topicWords.find((w) => words.some((x) => x.slice(0, 5) === w.slice(0, 5)));
    const counts = {}; words.forEach((w) => { if (w.length > 3 && !STOP.has(w) && !FILL.includes(w)) counts[w] = (counts[w] || 0) + 1; });
    const rep = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const first = words[0] || '', last = words[n - 1] || '';
    if (r.talk >= 70) out.good.push({ text: 'You kept going for most of the 30 seconds without stopping. That takes nerve.' });
    if (wpm >= 115 && wpm <= 165) out.good.push({ text: 'Your pace, about ' + wpm + ' words a minute, was easy to follow.' });
    if (fillers <= 1 && n >= 20) out.good.push({ text: 'You barely used filler words, so you sounded sure of what you were saying.' });
    if (hit) out.good.push({ text: 'You stayed on the topic. We heard you talk about “' + hit + '”.' });
    if (n >= 70) out.good.push({ text: 'You had plenty to say: ' + n + ' words in ' + r.secsUsed + ' seconds.' });
    if (n < 15) out.fix.push({ text: 'We only caught ' + n + ' word' + (n === 1 ? '' : 's') + '. Aim for three short sentences: your point, a reason, an example.' });
    if (r.talk < 50 && n >= 15) out.fix.push({ text: 'You were quiet for about half the round. It is fine to say your point twice in different words while you think.' });
    if (wpm > 170) out.fix.push({ text: 'You spoke fast, about ' + wpm + ' words a minute. Slow down a little so each point lands.' });
    if (wpm < 100 && n >= 15) out.fix.push({ text: 'Your pace was slow, about ' + wpm + ' words a minute. Lead with your main point and the rest will come faster.' });
    if (fillers >= 3) out.fix.push({ text: 'You said ' + fillerHits.slice(0, 2).map(([f, c]) => '“' + f + '” ' + c + (c === 1 ? ' time' : ' times')).join(' and ') + '. A short silent pause sounds more confident.' });
    if (rep && rep[1] >= 3) out.fix.push({ text: 'You used “' + rep[0] + '” ' + rep[1] + ' times. Try a different word now and then.' });
    if (!hit && n >= 15 && topicWords.length) out.fix.push({ text: 'We didn\'t hear the topic itself in your answer. Opening by repeating it in your own words keeps you on track.' });
    if (['so', 'um', 'umm', 'uh', 'okay', 'ok', 'like', 'well'].includes(first) && n >= 5) out.fix.push({ text: 'You opened with “' + first + '”. Try starting straight with your point.' });
    if (['and', 'so', 'but', 'um', 'uh', 'like'].includes(last) && n >= 5) out.fix.push({ text: 'You ended on “' + last + '…”. Finish with one clear closing line, then stop.' });
    if (r.pauses > 3) out.fix.push({ text: 'There were ' + r.pauses + ' long pauses. Plan your next point while you finish the current one.' });
    if (!out.good.length) out.good.push({ text: 'You pressed start and spoke on a topic you didn\'t choose. That is exactly how confidence starts.' });
    if (!out.fix.length) out.fix.push({ text: 'Honestly, not much. This was a clean round. Pick a harder topic next.' });
    const nexts = [
      [n < 15, 'Say your answer in the first sentence, then give one reason and one example. Three sentences is enough.'],
      [fillers >= 3, 'Each time you feel an “um” coming, close your mouth and pause for one second instead.'],
      [wpm > 170, 'Take one breath after every sentence. It will feel slow to you and sound right to everyone else.'],
      [!hit && topicWords.length > 0, 'Start with “When I think about ' + topic.toLowerCase().replace(/^30 seconds on /, '') + '…” and go from there.'],
      [r.pauses > 3, 'Before you start, pick your three points: a start, a middle and an end.'],
      [true, 'Try a topic you disagree with and argue for it anyway.']
    ];
    out.next = nexts.find((x) => x[0])[1];
    const g = out.good.length, f = out.fix.length;
    out.verdict = n < 15 ? 'A quiet round. Getting started is the hardest part, and you did it. Here is what we noticed.' : (f <= 1 ? 'A strong round. Here is what we noticed in what you said.' : (g >= f ? 'A good round with a couple of things to tighten. Here is what we noticed in what you said.' : 'A tough round, and that is completely normal. Here is what we noticed in what you said.'));
    return out;
  }
  start() {
    if (this.state.running) { clearInterval(this.timer); this.finish(); return; }
    this.tStart = performance.now(); this.setState({ running: true, done: false, secs: 30, result: null });
    this.startAudio();
    this.timer = setInterval(() => { const s = this.state.secs - 1; if (s <= 0) { clearInterval(this.timer); this.finish(); } else this.setState({ secs: s }); }, 1000);
  }
  spin() {
    clearInterval(this.timer); clearInterval(this.shuf); this.stopAudio();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.setState({ idx: (this.state.idx + 1) % this.topics.length, secs: 30, running: false, done: false }); return; }
    let n = 0; const target = (this.state.idx + 2 + Math.floor(Math.random() * (this.topics.length - 2))) % this.topics.length;
    this.setState({ shuffling: true, running: false, secs: 30, done: false });
    this.shuf = setInterval(() => {
      n++;
      if (n >= 9) { clearInterval(this.shuf); this.setState({ idx: target, shuffling: false, flick: this.state.flick + 1 }); }
      else this.setState({ idx: (this.state.idx + 1) % this.topics.length, flick: this.state.flick + 1 });
    }, 90);
  }
  micMove(e) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    el.style.setProperty('--tilt', (-dx * 7).toFixed(2) + 'deg');
  }
  micLeave(e) { e.currentTarget.style.setProperty('--tilt', '0deg'); }
  spotMove(e) {
    const el = e.currentTarget.querySelector('[data-motion=cursor-spot]'); if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--sx', (e.clientX - r.left) + 'px'); el.style.setProperty('--sy', (e.clientY - r.top) + 'px');
  }
  renderVals() {
    const { idx, secs, running, done, mode, result: r, shuffling, flick } = this.state;
    const topic = this.topics[idx];
    const rv = r ? this.review(r, topic) : { good: [], fix: [], next: '', stats: [], verdict: '' };
    return {
      topic, secs, done: done && !!r,
      runClass: running ? 'live' : '',
      topicClass: shuffling ? (flick % 2 ? 'sa' : 'sb') : (flick % 2 ? 'la' : 'lb'),
      spotMove: (e) => this.spotMove(e),
      micMove: (e) => this.micMove(e), micLeave: (e) => this.micLeave(e),
      dash: (163.4 * (1 - secs / 30)).toFixed(1),
      startLabel: running ? 'Stop & score' : (done ? 'Start again' : 'Start 30 seconds'),
      status: running ? (mode === 'live' ? 'Listening… the waves follow your voice' : 'Demo mode: allow microphone access to score your own voice') : 'Spin a topic, press start, then speak until the ring empties',
      start: () => this.start(), spin: () => this.spin(),
      again: () => this.spin(),
      barsL: [0.3, 0.55, 0.8, 1, 0.7, 0.45, 0.25], barsR: [0.25, 0.5, 0.75, 1, 0.85, 0.6, 0.35],
      verdict: rv.verdict, stats: rv.stats, good: rv.good.slice(0, 3), fix: rv.fix.slice(0, 3), next: rv.next,
      hasStats: !!r && !r.noMic, hasReview: !!r && !r.noMic, hasTranscript: !!r && r.heard, transcript: r ? (r.text.length > 320 ? r.text.slice(0, 320) + '…' : r.text) : '',
      shareHref: 'https://wa.me/?text=' + encodeURIComponent('I just spoke for 30 seconds on "' + topic + '" in the InteractUp Speaker Booth. Your turn: https://www.interactup.in/')
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="SpeakerBooth" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#070806] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] [overflow-x:clip]">
          <Nav active="booth" />
          {vals.done ? (
            <>
              <section className="[background:#F1E6DF] text-[#11120D]">
                <div className="up max-w-[1240px] m-[0_auto] p-[56px_48px] max-md:px-[20px]">
                  <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5A574C]">
                    YOUR REVIEW
                  </p>
                  <p className="m-[8px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[34px] leading-[1.15]">
                    “{vals.topic}”
                  </p>
                  <p className="m-[10px_0_0] max-w-[760px] text-[18px] leading-[1.55] text-[#3A3830]">
                    {vals.verdict}
                  </p>
                  {vals.hasStats ? (
                    <>
                      <div className="flex flex-wrap gap-[8px] mt-[18px]">
                        {(vals.stats || []).map((t, $index) => (
                          <React.Fragment key={$index}>
                            <span className="p-[8px_14px] rounded-[999px] [background:#FAF4F0] [border:1px_solid_#DACBC1] text-[14px] font-semibold text-[#3A3830]">
                              {t.label}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {vals.hasReview ? (
                    <>
                      <div className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-[16px] mt-[28px]">
                        <div className="p-[24px] rounded-[18px] [background:#FAF4F0] [border:1px_solid_#DACBC1]">
                          <p className="m-[0_0_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[20px]">
                            What worked
                          </p>
                          {(vals.good || []).map((g, $index) => (
                            <React.Fragment key={$index}>
                              <p className="m-[0_0_10px] text-[15px] leading-[1.5] text-[#3A3830]">
                                {g.text}
                              </p>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="p-[24px] rounded-[18px] [background:#FAF4F0] [border:1px_solid_#DACBC1]">
                          <p className="m-[0_0_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[20px]">
                            What to work on
                          </p>
                          {(vals.fix || []).map((f, $index) => (
                            <React.Fragment key={$index}>
                              <p className="m-[0_0_10px] text-[15px] leading-[1.5] text-[#3A3830]">
                                {f.text}
                              </p>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="p-[24px] rounded-[18px] [background:#11120D] text-[#FAF4F0]">
                          <p className="m-[0_0_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[20px]">
                            Try this next round
                          </p>
                          <p className="m-0 text-[15px] leading-[1.55] text-[#D8CFBC]">
                            {vals.next}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : null}
                  {vals.hasTranscript ? (
                    <>
                      <div className="mt-[16px] p-[22px_24px] rounded-[18px] [border:1px_dashed_#CFC6B3]">
                        <p className="m-[0_0_8px] text-[12px] font-bold tracking-[1.4px] text-[#5A574C]">
                          WHAT WE HEARD
                        </p>
                        <p className="m-0 text-[15px] leading-[1.6] text-[#3A3830]">
                          “{vals.transcript}”
                        </p>
                        <p className="m-[10px_0_0] text-[12px] text-[#5A574C]">
                          Speech recognition can mishear a word or two, so read this as a rough guide.
                        </p>
                      </div>
                    </>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-[12px] mt-[28px]">
                    <button className="p-[15px_26px] rounded-[999px] [border:0] [background:#11120D] text-[#FAF4F0] [font:800_15px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.again}>
                      Try another topic
                    </button>
                    <SmartLink className="p-[14px_24px] rounded-[999px] [border:1.5px_solid_#11120D] text-[#11120D] no-underline font-bold text-[15px]" href={vals.shareHref} target="_blank" rel="noopener">
                      Share on WhatsApp
                    </SmartLink>
                    <SmartLink className="ml-[auto] font-bold text-[15px] text-[#11120D]" href="/join">
                      Want real feedback from a coach? Join a Fluency batch (4 seats)
                    </SmartLink>
                  </div>
                </div>
              </section>
            </>
          ) : null}
          <section className="relative min-h-[1010px] max-lg:min-h-[900px] max-md:min-h-[720px] overflow-hidden [background:radial-gradient(ellipse_70%_60%_at_50%_0%,_#1C1D17_0%,_#070806_70%)]" data-motion="stage" onMouseMove={vals.spotMove}>
            <div className="spot" data-motion="cursor-spot" aria-hidden="true" />
            <div className="absolute left-[50%] bottom-[0] w-[1200px] h-[300px] [transform:translateX(-50%)] rounded-[50%] [background:#11120D] [border-top:1px_solid_#2E2F27]" aria-hidden="true" />
            <div className="absolute left-[50%] top-[200px] w-[1100px] h-[900px] [transform:translateX(-50%)] pointer-events-none [background:radial-gradient(closest-side,_rgba(255,240,215,0.10),_rgba(255,240,215,0)_70%),_radial-gradient(420px_circle_at_50%_62%,_rgba(91,124,255,0.10),_rgba(91,124,255,0)_70%)]" aria-hidden="true" />
            <div className={`${vals.runClass ?? ''} absolute left-[50%] top-[0] w-[560px] h-[640px] ml-[-280px] [transform-origin:50%_0] [scale:1.35] max-lg:[scale:1.1] max-md:[scale:0.62] z-[1]`} data-motion="mic-stage" onMouseMove={vals.micMove} onMouseLeave={vals.micLeave}>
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
            <div className="absolute left-[0] right-[0] bottom-[76px] z-[2] flex flex-col items-center gap-[12px] text-center p-[0_24px]">
              <div className="h-[40px] max-md:h-[60px] overflow-hidden max-w-[720px]">
                <p className={`${vals.topicClass ?? ''} m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px] max-md:text-[22px] leading-[1.3] whitespace-nowrap max-md:whitespace-normal overflow-hidden [text-overflow:ellipsis] text-[#faf4f0]`}>
                  {vals.topic}
                </p>
              </div>
              <div className="flex items-center gap-[14px] flex-wrap justify-center">
                <div className="relative w-[66px] h-[66px] [flex:none]">
                  <svg className="absolute inset-0 [transform:rotate(-90deg)]" width="66" height="66" viewBox="0 0 60 60" aria-hidden="true">
                    <circle cx="30" cy="30" r="26" fill="none" stroke="#33342C" strokeWidth="4" />
                    <circle data-motion="ring-progress" cx="30" cy="30" r="26" fill="none" stroke="#FAF4F0" strokeWidth="4" strokeLinecap="round" strokeDasharray="163.4" strokeDashoffset={vals.dash} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px]">
                    {vals.secs}
                  </span>
                </div>
                <button className="glow min-h-[64px] p-[0_40px] [border:0] rounded-[999px] [background:#5B7CFF] text-[#11120D] [font:800_18px_Inter,_sans-serif] cursor-pointer max-md:px-[20px]" type="button" onClick={vals.start}>
                  {vals.startLabel}
                </button>
                <button className="min-h-[56px] p-[0_22px] [border:1.5px_solid_#565449] rounded-[999px] [background:transparent] text-[#FAF4F0] [font:700_15px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.spin}>
                  Spin a topic
                </button>
              </div>
              <p className="m-0 text-[13px] text-[#8F8B7C]">
                {vals.status}
              </p>
            </div>
          </section>
          <section className="[background:#F2EAD7] [border-top:1px_solid_#DDD2BA]">
            <div className="max-w-[1240px] m-[0_auto] p-[35px_48px] flex flex-wrap items-center justify-between gap-[14px] max-md:px-[20px]">
              <p className="m-0 text-[16px] text-[#3A3830]">
                <strong className="text-[rgb(53,_80,_217)]">
                  Liked that?
                </strong>
                {" "}Small certified Fluency batches with Mrs. Shweta Shukla, capped at 4 people. Mon/Wed. Free.
              </p>
              <SmartLink className="tint-dk p-[11px_20px] inline-flex items-center gap-[6px] rounded-[999px] [background:#2B2C25] [border:1px_solid_#3A3B32] text-[#F1E6DF] no-underline font-extrabold text-[14px]" href="/join">
                Reserve my seat
              </SmartLink>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
