import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/FAQ.css?inline';

export const title = "InteractUp – FAQ";

export default class FAQ extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { cat: 'all', query: '' };
    this.items = [
      ['start', 'Is InteractUp really free?', 'Yes. Joining the community and its programs costs nothing. The only paid offering is the University Immersion Programme for colleges, and it is always clearly marked.'],
      ['start', 'Who can join?', 'Students from every discipline (Engineering, Medical, Law, Management, Commerce, Arts and Sciences), working professionals and founders across India.'],
      ['start', 'How do I join?', 'Fill in one short application on the Join page, pick the programs you want, and you\'re done. You can also join the official WhatsApp community.'],
      ['start', 'Do I need an account to apply?', 'No. Your Passport (log in) is optional. It just helps you track applications, sessions and certificates in one place.'],
      ['programs', 'I\'ve never spoken on stage. Where do I start?', 'Try the 30-Second Speaker Booth on your own first, then join a small Fluency batch. Batches are capped at 4 people, so it never feels like a big audience.'],
      ['programs', 'How do Fluency batches work?', 'Small certified batches led by Mrs. Shweta Shukla, with Mon/Wed slots and a maximum of 4 people per batch.'],
      ['programs', 'What is Mind Nutrients?', 'An invite-only peer group of 6–7 members. Each week everyone studies a modern topic and teaches it back in 10 minutes. Apply through the weekend showcase.'],
      ['programs', 'Not sure which program fits me?', 'Take the 3-question Find Your Circle quiz. It recommends 2–3 programs based on who you are, your goal and your time.'],
      ['events', 'How do I enter a competition?', 'Open the Events page, pick anything under Open now and apply. Every competition is free to enter.'],
      ['events', 'What happens if I lose a match?', 'Nothing bad. On the streak ladder, losses pause your progress but never reset it. Your next win picks up where you left off.'],
      ['events', 'How can someone check my certificate?', 'Every certificate has a verification ID. Anyone, including recruiters, can check it on the Verify page.'],
      ['partners', 'How can my college work with InteractUp?', 'Launch an official campus chapter, or bring a cohort to the University Immersion Programme in New Delhi (from ₹3,000 per student per day, all-inclusive). See For Colleges.'],
      ['partners', 'How can a company or brand partner?', 'Through sponsorship, mentoring, live projects (like audits and research) or co-hosted competitions. Start a conversation on the Partners page.']
    ];
  }
  renderVals() {
    const { cat, query } = this.state;
    const q = query.trim().toLowerCase();
    const qs = this.items.filter(([c, qq, a]) => (cat === 'all' || c === cat) && (!q || (qq + ' ' + a).toLowerCase().includes(q))).map(([c, qq, a]) => ({ q: qq, a }));
    return {
      query, onQuery: (e) => this.setState({ query: e.target.value }),
      cats: [['all', 'All'], ['start', 'Getting started'], ['programs', 'Programs'], ['events', 'Events & certificates'], ['partners', 'Colleges & partners']].map(([k, label]) => ({ label, on: String(k === cat), pick: () => this.setState({ cat: k }), bg: k === cat ? '#FAF4F0' : 'transparent', fg: k === cat ? '#11120D' : '#FAF4F0', line: k === cat ? '#FAF4F0' : '#565449' })),
      qs, none: qs.length === 0,
      listClass: (cat.length + q.length) % 2 ? 'l-a' : 'l-b'
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="FAQ" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          <section className="max-w-[900px] m-[0_auto] p-[60px_24px_72px]">
            <p className="in m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              FAQ
            </p>
            <h1 className="in d1 m-[12px_0_24px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[58px] leading-[1] tracking-[-2px] max-md:text-[38px]">
              Every question is a{" "}
              <span className="text-[rgb(91,_124,_255)]">
                <span className="text-[rgb(250,_244,_240)]">
                  fair
                </span>
                {" "}
                <span className="text-[rgb(250,_244,_240)]">
                  question.
                </span>
              </span>
            </h1>
            <label className="in d2 flex items-center gap-[12px] p-[0_20px] min-h-[62px] rounded-[999px] [background:#F1E6DF] text-[#11120D]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <span className="absolute w-[1px] h-[1px] overflow-hidden">
                Search questions
              </span>
              <input className="[flex:1] min-h-[60px] [border:0] [background:transparent] text-[#11120D] [outline:none]" type="search" value={vals.query} onChange={vals.onQuery} placeholder="Search: free, fluency, certificate…" />
            </label>
            <div className="in d2 flex flex-wrap gap-[6px] m-[16px_0_26px]" role="tablist" aria-label="FAQ topics">
              {(vals.cats || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <button className="min-h-[38px] p-[0_14px] rounded-[999px] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" role="tab" aria-selected={c.on} onClick={c.pick} style={{ border: `1px solid ${c.line ?? ''}`, background: c.bg, color: c.fg }}>
                    {c.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className={`${vals.listClass ?? ''} [border-top:1px_solid_#2E2F27]`}>
              {(vals.qs || []).map((q, $index) => (
                <React.Fragment key={$index}>
                  <details className="qa [border-bottom:1px_solid_#2E2F27] rounded-[4px]">
                    <summary className="flex justify-between gap-[16px] p-[22px_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-bold text-[20px]">
                      {q.q}
                      <span className="pm [flex:none] flex text-[#5B7CFF]" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </summary>
                    <p className="m-0 p-[0_12px_22px] max-w-[720px] text-[16px] leading-[1.6] text-[#D8CFBC]">
                      {q.a}
                    </p>
                  </details>
                </React.Fragment>
              ))}
            </div>
            {vals.none ? (
              <>
                <p className="m-[24px_0_0] text-[16px] text-[#D8CFBC]">
                  Nothing matches “{vals.query}”. Try another word, or{" "}
                  <SmartLink className="text-[#FAF4F0] font-bold" href="/contact">
                    ask us directly
                  </SmartLink>
                  .
                </p>
              </>
            ) : null}
            <p className="m-[34px_0_0] text-[15px] text-[#8F8B7C]">
              Still stuck? Message us on WhatsApp or use the{" "}
              <SmartLink className="text-[#FAF4F0] font-bold" href="/contact">
                contact page
              </SmartLink>
              .
            </p>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
