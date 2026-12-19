import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Contact.css?inline';

export const title = "InteractUp – Contact";

export default class Contact extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { topic: 'Joining', sent: false }; }
  renderVals() {
    const { topic, sent } = this.state;
    return {
      topics: ['Joining', 'A program', 'Events', 'Colleges', 'Partnerships', 'Something else'].map((label) => ({ label, on: String(label === topic), pick: () => this.setState({ topic: label }), bg: label === topic ? '#FAF4F0' : 'transparent', fg: label === topic ? '#11120D' : '#FAF4F0', line: label === topic ? '#FAF4F0' : '#565449' })),
      notSent: !sent, sent, send: () => this.setState({ sent: true })
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Contact" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          <section className="max-w-[1240px] m-[0_auto] p-[50px_48px_30px] max-md:px-[20px]">
            <h1 className="in m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[88px] leading-[.95] tracking-[-3px] text-[#faf4f0] max-md:text-[52px] max-lg:text-[68px]">
              Got something in mind?
              <br />
              <span>
                Tell us.
              </span>
            </h1>
            <p className="in d1 m-[16px_0_0] text-[17px] text-[#D8CFBC]">
              WhatsApp is fastest. For anything else, send a message below.
            </p>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[10px_48px_40px] max-md:px-[20px]">
            <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[12px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              <a className="lift in d1 p-[26px] rounded-[22px] [background:#F1E6DF] text-[#11120D] no-underline" href="#">
                <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#3550d9]">
                  WHATSAPP · FASTEST
                </p>
                <p className="m-[22px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[30px]">
                  +91 83838 48516
                </p>
                <p className="m-0 text-[14px] font-bold">
                  Chat with the team
                </p>
              </a>
              <a className="lift in d2 p-[26px] rounded-[22px] [background:#F1E6DF] text-[#11120D] no-underline" href="#">
                <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#3550d9]">
                  LINKEDIN
                </p>
                <p className="m-[22px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px]">
                  InteractUp
                </p>
                <p className="m-0 text-[13px] text-[#3A3830]">
                  {"Updates & live projects"}
                </p>
              </a>
              <a className="lift in d2 p-[26px] rounded-[22px] [background:#F1E6DF] text-[#11120D] no-underline" href="#">
                <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#3550d9]">
                  INSTAGRAM
                </p>
                <p className="m-[22px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px]">
                  @interactup
                </p>
                <p className="m-0 text-[13px] text-[#3A3830]">
                  Campus highlights
                </p>
              </a>
              <div className="in d3 p-[26px] rounded-[22px] [background:#F1E6DF] text-[#11120D] [border:1px_dashed_#CFC6B3]">
                <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#3550d9]">
                  EMAIL
                </p>
                <p className="m-[22px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px]">
                  [official email]
                </p>
                <p className="m-0 text-[13px] text-[#3A3830]">
                  For formal requests
                </p>
              </div>
            </div>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[20px_48px_72px] grid grid-cols-[1.4fr_1fr] gap-[24px] max-md:px-[20px] max-md:grid-cols-1">
            <div className="in p-[32px] rounded-[24px] [background:#1C1D17] [border:1px_solid_#2E2F27] max-md:p-[22px]">
              {vals.notSent ? (
                <>
                  <p className="m-[0_0_18px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                    Send us a message
                  </p>
                  <div className="grid grid-cols-[1fr_1fr] gap-[14px] max-md:grid-cols-1">
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#D8CFBC]">
                      Your name
                      <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#11120D] text-[#FAF4F0]" type="text" />
                    </label>
                    <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#D8CFBC]">
                      Email or WhatsApp
                      <input className="min-h-[50px] p-[0_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#11120D] text-[#FAF4F0]" type="text" />
                    </label>
                  </div>
                  <p className="m-[18px_0_8px] text-[13px] font-semibold text-[#D8CFBC]">
                    This is about
                  </p>
                  <div className="flex flex-wrap gap-[6px]">
                    {(vals.topics || []).map((t, $index) => (
                      <React.Fragment key={$index}>
                        <button className="min-h-[38px] p-[0_14px] rounded-[999px] [font:600_13px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={t.on} onClick={t.pick} style={{ border: `1px solid ${t.line ?? ''}`, background: t.bg, color: t.fg }}>
                          {t.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-[#D8CFBC] mt-[16px]">
                    Message
                    <textarea className="p-[12px_14px] rounded-[12px] [border:1px_solid_#33342C] [background:#11120D] text-[#FAF4F0] [resize:vertical]" rows="5" />
                  </label>
                  <button className="tint mt-[18px] inline-flex items-center gap-[6px] min-h-[52px] p-[0_26px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_15px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.send}>
                    Send message
                  </button>
                </>
              ) : null}
              {vals.sent ? (
                <>
                  <div className="p-[40px_0] text-center">
                    <div className="pop w-[80px] h-[80px] m-[0_auto] rounded-[50%] [background:#FAF4F0] text-[#11120D] flex items-center justify-center text-[38px] font-black">
                      ✓
                    </div>
                    <p className="m-[18px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                      Message sent
                    </p>
                    <p className="m-0 text-[15px] text-[#D8CFBC]">
                      We'll get back to you on email or WhatsApp.
                    </p>
                  </div>
                </>
              ) : null}
            </div>
            <div className="in d2 flex flex-col gap-[10px]">
              <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#5b7cff]">
                FASTER ROUTES
              </p>
              <SmartLink className="lift p-[18px_20px] rounded-[16px] [border:1px_solid_#2E2F27] text-[#FAF4F0] no-underline flex flex-col gap-[3px]" href="/join">
                <strong>
                  I want to join a program
                </strong>
                <span className="text-[13px] text-[#8F8B7C]">
                  One application for everything
                </span>
              </SmartLink>
              <SmartLink className="lift p-[18px_20px] rounded-[16px] [border:1px_solid_#2E2F27] text-[#FAF4F0] no-underline flex flex-col gap-[3px]" href="/colleges">
                <strong>
                  I represent a college
                </strong>
                <span className="text-[13px] text-[#8F8B7C]">
                  Request an Immersion proposal
                </span>
              </SmartLink>
              <SmartLink className="lift p-[18px_20px] rounded-[16px] [border:1px_solid_#2E2F27] text-[#FAF4F0] no-underline flex flex-col gap-[3px]" href="/partners">
                <strong>
                  I'm a brand or company
                </strong>
                <span className="text-[13px] text-[#8F8B7C]">
                  Sponsor, mentor or run a project
                </span>
              </SmartLink>
              <SmartLink className="lift p-[18px_20px] rounded-[16px] [border:1px_solid_#2E2F27] text-[#FAF4F0] no-underline flex flex-col gap-[3px]" href="/faq">
                <strong>
                  I have a quick question
                </strong>
                <span className="text-[13px] text-[#8F8B7C]">
                  Check the FAQ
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
