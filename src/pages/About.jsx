import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/About.css?inline';

export const title = "InteractUp – About";

export default class About extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { fan: 0 }; this.paused = false; }
  componentDidMount() {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
  }
  componentWillUnmount() { clearInterval(this.fanT); }
  scrollFilm(dir) {
    const el = document.querySelector('[data-motion=film-strip]');
    if (el) el.scrollBy({ left: dir * 516, behavior: 'smooth' });
  }
  teamScroll(dir) { const el = document.querySelector('[data-motion=team-strip]'); if (el) el.scrollBy({ left: dir * 476, behavior: 'smooth' }); }
  renderVals() {
    return {
      teamPrev: () => this.teamScroll(-1), teamNext: () => this.teamScroll(1),
      timeline: [
        ['Founding tenure', 'InteractUp begins', 'A founding team, the first members and the first impromptu speaking rounds.', '#11120D'],
        ['2024–26', 'The first committee tenures', 'National Core Committees for 2024–25 and 2025–26, with campus chapters and fluency batches growing alongside.', '#11120D'],
        ['May 2026', 'Crossed 5,000 confident builders', '400+ business casing outlines solved and 300+ students helped through stage anxiety.', '#11120D'],
        ['2026–27', 'A new National Core Committee', 'Led by President Megha, with core members from campuses across India.', '#11120D'],
        ['Today', '6,000+ members · 45+ campuses', '13 initiatives, national competitions, and still 100% free to join.', '#FAF4F0']
      ].map(([when, title, body, dot], i) => ({ when, title, body, dot, delay: (0.6 + i * 0.25) + 's' })),
      cvPause: () => { this.paused = true; }, cvPlay: () => { this.paused = false; },
      ...(() => { const f = this.state.fan; const o = {}; for (let i = 0; i < 10; i++) { let d = i - f; if (d > 5) d -= 10; if (d < -5) d += 10; const a = Math.abs(d); const x = [0, 235, 405][Math.min(a, 2)] * Math.sign(d); const sc = [1, 0.72, 0.6][Math.min(a, 2)]; const rot = [0, 14, 20][Math.min(a, 2)] * -Math.sign(d); o['k' + i] = { t: 'translateX(' + x + 'px) rotateY(' + rot + 'deg) scale(' + sc + ')', op: a <= 2 ? '1' : '0', z: String(10 - a), cur: a ? 'pointer' : 'default', pe: a <= 2 ? 'auto' : 'none', info: a ? '0' : '1', sh: a ? '0 18px 40px rgba(0,0,0,0.45)' : '0 0 0 1px rgba(91,124,255,0.55), 0 0 60px rgba(91,124,255,0.35), 0 30px 70px rgba(0,0,0,0.5)', pick: () => { if (d) this.setState({ fan: i }); } }; } return o; })(),
      fanDots: ['Megha', 'Farahan', 'Nishita', 'Indhuja', 'Deven', 'Sai', 'Ananya', 'Somyaditya', 'Vedika', 'Shreenithi S.'].map((n, i) => ({ label: 'Show ' + n, pick: () => this.setState({ fan: i }), w: i === this.state.fan ? '26px' : '8px', bg: i === this.state.fan ? '#5B7CFF' : '#33342C' })),
      fanPause: () => { this.paused = true; }, fanPlay: () => { this.paused = false; },
      filmPrev: () => this.scrollFilm(-1),
      filmNext: () => this.scrollFilm(1)
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="About" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] relative">
          <Nav active="about" />
          <section className="max-w-[1300px] m-[0_auto] p-[36px_30px_64px] max-md:p-[24px_20px_48px]">
            <div className="in flex flex-wrap gap-[6px_16px] justify-between items-baseline pb-[14px] [border-bottom:2px_solid_#FAF4F0]">
              <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[20px]">
                About InteractUp
              </p>
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                INDIA · STUDENT-LED · FREE TO JOIN
              </p>
            </div>
            <div className="grid grid-cols-[1.25fr_1fr_0.9fr] gap-[36px] pt-[30px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              <div className="in d1">
                <div className="h-[620px] max-lg:h-[480px] max-md:h-[360px] rounded-[6px] overflow-hidden [background:#24251E] [border:1px_solid_#2E2F27]">
                  <img className="block w-full h-full object-cover [object-position:50%_55%]" src="/img/community-meetup.jpg" alt="InteractUp members talking and laughing at a community meetup" />
                </div>
                <p className="m-[10px_0_0] text-[12px] text-[#8F8B7C]">
                  Members at an InteractUp community meetup.
                </p>
              </div>
              <div className="in d2">
                <h1 className="m-[0_0_22px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[54px] leading-[.98] tracking-[-1.8px] text-[#FAF4F0] max-md:text-[38px]">
                  Built by students, for anyone{" "}
                  <span className="text-[rgb(91,_124,_255)]">
                    who wants to be heard.
                  </span>
                </h1>
                <p className="drop m-[0_0_16px] text-[17px] leading-[1.7] text-[#D8CFBC]">
                  InteractUp started with one clear mission: remove stage anxiety, swap transactional networking for real trust and real skills, and give students from every stream, working professionals and founders across India a place to grow.
                </p>
                <p className="m-[0_0_16px] text-[17px] leading-[1.7] text-[#D8CFBC]">
                  The problem was everywhere. Capable people froze when they were called on, and most college clubs ran on ego and hierarchy. The first fix was small: two-minute impromptu topics with honest, kind feedback, in groups small enough that everyone gets to speak.
                </p>
                <p className="m-0 text-[17px] leading-[1.7] text-[#D8CFBC]">
                  Today it is a free, student-led community helping students, professionals and founders across India conquer stage fear, master real-world skills and build lifelong connections.
                </p>
                <p className="m-[22px_0_0] text-[14px] font-bold">
                  The InteractUp team
                </p>
              </div>
              <div className="in d3 relative">
                <p className="m-[0_0_18px] text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                  THE TIMELINE
                </p>
                <div className="relative pl-[28px]">
                  <div className="absolute left-[6px] top-[6px] bottom-[6px] w-[2px] [background:#5B7CFF]" aria-hidden="true" />
                  {(vals.timeline || []).map((t, $index) => (
                    <React.Fragment key={$index}>
                      <div className="relative pb-[26px]">
                        <span className="absolute left-[-28px] top-[4px] w-[14px] h-[14px] box-border rounded-[50%] [background:#FAF4F0] [border:2px_solid_#FAF4F0] [box-shadow:0_0_0_3px_rgba(91,124,255,0.18),_0_0_12px_2px_rgba(91,124,255,0.45)]" aria-hidden="true" />
                        <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[26px] leading-[1]">
                          {t.when}
                        </p>
                        <p className="m-[6px_0_4px] font-bold text-[15px]">
                          {t.title}
                        </p>
                        <p className="m-0 text-[14px] leading-[1.5] text-[#8F8B7C]">
                          {t.body}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section className="[background:#F1E6DF] text-[#11120D] overflow-hidden">
            <div className="rv max-w-[1100px] m-[0_auto] p-[42px_48px] text-center max-md:px-[20px]">
              <div className="relative">
                <span className="absolute left-[50%] top-[-58px] [translate:-50%_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[220px] leading-[1] text-[rgba(91,124,255,0.18)] pointer-events-none max-md:text-[72px] max-lg:text-[120px]" aria-hidden="true">
                  “
                </span>
              </div>
              <p className="relative m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[54px] leading-[1.18] tracking-[-1.6px] [text-decoration-line:none] italic text-[#3550d9] max-md:text-[38px]">
                A shaky voice is exactly where everyone starts.
              </p>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px] max-md:px-[20px]">
            <div className="grid grid-cols-[repeat(3,_1fr)] gap-[0] max-lg:grid-cols-1 max-lg:gap-[36px]">
              <div className="rv val p-[0_28px_0_0] max-lg:p-0 max-lg:[border-left:0]">
                <p className="rn m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[80px] leading-[1] text-[#5B7CFF] max-md:text-[52px] max-lg:text-[68px]">
                  I
                </p>
                <p className="m-[10px_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                  Speak fearlessly
                </p>
                <p className="m-0 text-[16px] leading-[1.6] text-[#D8CFBC]">
                  Small batches, 30-second rounds and friendly debates that make the stage feel safe.
                </p>
              </div>
              <div className="rv val p-[0_28px] [border-left:1px_solid_rgba(91,124,255,0.25)] max-lg:p-0 max-lg:[border-left:0]">
                <p className="rn m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[80px] leading-[1] text-[#5B7CFF] max-md:text-[52px] max-lg:text-[68px]">
                  II
                </p>
                <p className="m-[10px_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                  Connect authentically
                </p>
                <p className="m-0 text-[16px] leading-[1.6] text-[#D8CFBC]">
                  Peer circles where strangers become real friends and referrals flow without ego.
                </p>
              </div>
              <div className="rv val p-[0_0_0_28px] [border-left:1px_solid_rgba(91,124,255,0.25)] max-lg:p-0 max-lg:[border-left:0]">
                <p className="rn m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[80px] leading-[1] text-[#5B7CFF] max-md:text-[52px] max-lg:text-[68px]">
                  III
                </p>
                <p className="m-[10px_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                  Lead boldly
                </p>
                <p className="m-0 text-[16px] leading-[1.6] text-[#D8CFBC]">
                  Live projects, competitions and committee roles that turn practice into proof.
                </p>
              </div>
            </div>
          </section>
          <section className="relative p-[20px_0_72px] overflow-hidden">
            <div className="max-w-[760px] m-[0_auto] p-[0_24px] text-center">
              <p className="rv m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                NATIONAL CORE COMMITTEE · TENURE 2026–27
              </p>
              <h2 className="rv m-[10px_0_12px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[44px] tracking-[-1px] text-[#EBDCD2] max-md:text-[32px]">
                Meet the team behind InteractUp
              </h2>
              <p className="rv m-0 text-[15px] leading-[1.6] text-[#D8CFBC]">
                The people who make it happen, united by a shared purpose of empowering individuals and creating opportunities to grow.
              </p>
            </div>
            <div className="max-w-[1180px] m-[36px_auto_18px] p-[0_30px] flex justify-end gap-[10px]">
              <button className="tarr w-[48px] h-[48px] rounded-[50%] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:700_18px_Inter,_sans-serif] cursor-pointer" type="button" aria-label="Previous team members" onClick={vals.teamPrev}>
                ←
              </button>
              <button className="tarr w-[48px] h-[48px] rounded-[50%] [border:1px_solid_#565449] [background:transparent] text-[#FAF4F0] [font:700_18px_Inter,_sans-serif] cursor-pointer" type="button" aria-label="Next team members" onClick={vals.teamNext}>
                →
              </button>
            </div>
            <div className="tstrip max-w-[1180px] m-[0_auto] p-[6px_30px_8px] flex gap-[18px] overflow-x-auto [scroll-snap-type:x_mandatory] [scroll-behavior:smooth] [scroll-padding:0_30px]" data-motion="team-strip">
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/megha.jpg" alt="Megha, President" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Megha
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    President
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Compassionate guide | Turning ideas into actions!
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/nayna.jpg" alt="Nayna, General Secretary" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Nayna
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    General Secretary
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Stoic | Levelheaded optimistic voice | Resolute leader
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/farahan.jpg" alt="Farahan, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Farahan
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Curious Initiator | Vocal Visionary
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/nishita.jpg" alt="Nishita, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Nishita
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Driven Dreamer | Articulate Organizer
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/indhuja.jpg" alt="Indhuja, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Indhuja
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Dynamic Explorer | Tech Catalyst
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/deven.jpg" alt="Deven, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Deven
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Resourceful Strategist | Inspiring Collaborator
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/sai.jpg" alt="Sai, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Sai
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Meticulous Planner | Operational Anchor
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/ananya.jpg" alt="Ananya, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Ananya
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Eloquent Communicator | Community Builder
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/somyaditya.jpg" alt="Somyaditya, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Somyaditya
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Proactive Networker | Growth Catalyst
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/vedika.jpg" alt="Vedika, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Vedika
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Empathetic Mentor | Creative Thinker
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/shreenithi.jpg" alt="Shreenithi, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Shreenithi
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    New Energy
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/kritika.jpg" alt="Kritika, Founder’s Office" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Kritika
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Founder’s Office
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Smart and Responsible
                  </p>
                </figcaption>
              </figure>
              <figure className="tm [flex:0_0_220px] [scroll-snap-align:start] m-0 [background:#1C1D17] text-[#FAF4F0] [border:1px_solid_#2E2F27] rounded-[18px] overflow-hidden">
                <div className="h-[220px] overflow-hidden [background:#1F1D1B]">
                  <img className="block w-full h-full object-cover [object-position:50%_20%]" src="/img/team/nikhil.jpg" alt="Nikhil, Core Member" />
                </div>
                <figcaption className="p-[16px_18px_20px]">
                  <p className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[19px] leading-[1.15]">
                    Nikhil
                  </p>
                  <p className="m-[4px_0_0] text-[12px] font-bold tracking-[.3px] text-[#A3B4FF]">
                    Core Member
                  </p>
                  <p className="m-[8px_0_0] text-[13px] leading-[1.45] text-[#B8B09F]">
                    Energetic | People-oriented | Cultivated mind
                  </p>
                </figcaption>
              </figure>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[0_48px_72px] max-md:px-[20px]">
            <div className="rv grid grid-cols-[1fr_auto] gap-[28px] items-center p-[40px] rounded-[26px] [background:#F1E6DF] text-[#11120D] [border:1px_solid_#DACBC1] max-md:p-[24px]">
              <div>
                <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5b7cff]">
                  HOW WE STAY FREE
                </p>
                <p className="m-[10px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[36px] text-[#11120D]">
                  Joining costs ₹0. It always will.
                </p>
                <p className="m-0 max-w-[720px] text-[15px] leading-[1.6] text-[#3A3830]">
                  The community is run by student volunteers. Institutional programmes like the University Immersion, plus partnerships with brands and companies, help cover what it costs to run. The few paid offerings are always clearly marked.
                </p>
              </div>
              <SmartLink className="tint-dk inline-flex items-center gap-[6px] whitespace-nowrap p-[15px_26px] rounded-[999px] [background:#2B2C25] [border:1px_solid_#3A3B32] text-[#F1E6DF] no-underline font-extrabold text-[16px]" href="/join">
                Join free
              </SmartLink>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
