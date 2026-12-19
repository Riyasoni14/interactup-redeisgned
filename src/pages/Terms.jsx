import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Terms.css?inline';

export const title = "InteractUp – Terms of use";

export default class Terms extends React.Component {
  state = {};

  renderVals() {
    const s = [
      ['Who can take part', 'InteractUp is open to students, working professionals and founders. Some programs are invite-only or have eligibility rules, which are shown on each program or event.'],
      ['Free and paid offerings', 'Joining the community and all 13 programs is free. The University Immersion Programme for colleges is paid, and shows its price and terms before you commit.'],
      ['Community conduct', 'Be kind, supportive and respectful. No harassment, discrimination or sharing of other members\' personal information. We may remove anyone who makes the community unsafe.'],
      ['Competitions & prizes', 'Each competition has its own rules, judging and prize terms. Prizes and investment opportunities are subject to evaluation and the terms stated for that competition.'],
      ['Certificates', 'Certificates are issued only for genuine participation or wins and carry a verification ID. Misrepresenting or altering a certificate may lead to it being revoked.'],
      ['Your content', 'You keep ownership of what you create. By sharing work, photos or recordings in InteractUp spaces, you let us feature it to showcase the community. [Confirm wording.]'],
      ['Changes', 'We may update these terms from time to time. The date at the top shows the latest version.'],
      ['Contact', 'Questions about these terms? WhatsApp +91 83838 48516 or email [official email].']
    ];
    return { sections: s.map(([title, body], i) => ({ n: i + 1, id: 't' + (i + 1), title, body })) };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Terms" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] min-h-[100vh] [overflow-x:clip]">
          <Nav active="" />
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px_24px] max-md:px-[20px]">
            <p className="in m-0 text-[13px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              LEGAL
            </p>
            <h1 className="in d1 m-[14px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold [font-size:clamp(42px,_5vw,_68px)] leading-[1.02] tracking-[-2px]">
              Terms of use
            </h1>
            <p className="in d1 m-0 text-[15px] text-[#D8CFBC]">
              Last updated [Date] · Also see our{" "}
              <SmartLink className="text-[#5B7CFF] font-bold" href="/privacy">
                Privacy policy
              </SmartLink>
            </p>
            <p className="in d1 m-[20px_0_0] inline-block p-[10px_16px] rounded-[12px] [background:#24251E] [border:1px_solid_#565449] text-[14px] text-[#FAF4F0]">
              Draft template: have it reviewed and completed by InteractUp before publishing.
            </p>
          </section>
          <section className="max-w-[1240px] m-[0_auto] p-[24px_48px_96px] flex flex-wrap gap-[32px_72px] items-start max-md:px-[20px]">
            <nav className="toc [flex:0_1_240px] flex flex-col gap-[12px] p-[24px] rounded-[20px] [background:#F1E6DF] text-[#11120D] text-[14px] font-semibold" aria-label="On this page">
              <span className="text-[12px] font-extrabold tracking-[1.4px] text-[#5A574C]">
                ON THIS PAGE
              </span>
              {(vals.sections || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <SmartLink className="text-[#11120D] no-underline" href={`#${s.id ?? ''}`}>
                    {s.n}.{" "}{s.title}
                  </SmartLink>
                </React.Fragment>
              ))}
            </nav>
            <div className="[flex:1_1_560px] min-w-[0] max-w-[720px] flex flex-col gap-[36px]">
              <p className="rv m-0 text-[17px] leading-[1.7] text-[#D8CFBC]">
                These terms explain, in plain language, how InteractUp's website, programs, events and certificates work, and what we expect from everyone in the community. By using the site or joining a program, you agree to them.
              </p>
              {(vals.sections || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <div className="rv" id={s.id}>
                    <h2 className="m-[0_0_10px] [font-family:'DM_Sans',_Inter,_sans-serif] font-bold text-[26px]">
                      <span className="text-[#5B7CFF]">
                        {s.n}.
                      </span>
                      {" "}{s.title}
                    </h2>
                    <p className="m-0 text-[16px] leading-[1.7] text-[#D8CFBC]">
                      {s.body}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
