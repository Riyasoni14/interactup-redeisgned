import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Privacy.css?inline';

export const title = "InteractUp – Privacy policy";

export default class Privacy extends React.Component {
  state = {};

  renderVals() {
    const s = [
      ['What we collect', 'Information you give us when you apply or contact us: your name, email, WhatsApp number, college or organisation, city, role and the programs you choose. If you use the Speaker Booth, audio is processed in your browser to show your scorecard. [Confirm whether any recordings are stored.]'],
      ['How we use it', 'To process your applications, send next steps and session reminders, run events and competitions, issue certificates, and improve our programs.'],
      ['Certificates & public profiles', 'If you earn a certificate, your name, the achievement and the issue date can be confirmed by anyone who enters its verification ID.'],
      ['Sharing', 'We do not sell your personal information. We share it only with program facilitators, partner institutions you apply through, and service providers who help us run the community. [List providers.]'],
      ['WhatsApp & communications', 'If you join our WhatsApp community or give us your number, we may message you about programs and events. You can leave or opt out at any time.'],
      ['Data retention', 'We keep your information for as long as you are a member or as needed for the purposes above. [Add retention period.]'],
      ['Your rights', 'You can ask to see, correct or delete your information at any time by contacting us.'],
      ['Contact', 'Questions about privacy? WhatsApp +91 83838 48516 or email [official email].']
    ];
    return { sections: s.map(([title, body], i) => ({ n: i + 1, id: 'p' + (i + 1), title, body })) };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Privacy" css={css} fonts={["https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] min-h-[100vh] [overflow-x:clip]">
          <Nav active="" />
          <section className="max-w-[1240px] m-[0_auto] p-[72px_48px_24px] max-md:px-[20px]">
            <p className="in m-0 text-[13px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              LEGAL
            </p>
            <h1 className="in d1 m-[14px_0_10px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold [font-size:clamp(42px,_5vw,_68px)] leading-[1.02] tracking-[-2px]">
              Privacy policy
            </h1>
            <p className="in d1 m-0 text-[15px] text-[#D8CFBC]">
              Last updated [Date] · Also see our{" "}
              <SmartLink className="text-[#5B7CFF] font-bold" href="/terms">
                Terms of use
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
                InteractUp ("we") is a student-led community. This policy explains, in plain language, what information we collect when you use our website, apply to programs or join events, and how we use and protect it.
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
