import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import css from '../styles/Verify.css?inline';

export const title = "InteractUp – Verify a certificate";

export default class Verify extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { id: '', result: '', shown: '', n: 0 }; }
  renderVals() {
    const { id, result, shown, n } = this.state;
    const run = (val) => { const v = (val || '').trim().toUpperCase(); if (!v) return; this.setState({ result: v === 'IU-2026-0001' ? 'found' : 'missing', shown: v, n: n + 1 }); };
    return {
      idVal: id, onId: (e) => this.setState({ id: e.target.value }),
      check: () => run(id), fillSample: () => { this.setState({ id: 'IU-2026-0001' }); run('IU-2026-0001'); },
      found: result === 'found', missing: result === 'missing', shownId: shown, resClass: n % 2 ? 'r-a' : 'r-b'
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Verify" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          <section className="max-w-[820px] m-[0_auto] p-[70px_24px_30px] text-center">
            <p className="in m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
              CERTIFICATE VERIFICATION{" "}
              <span className="text-[rgb(91,_124,_255)]">
                ·
              </span>
              {" "}
              <span className="text-[rgb(91,_124,_255)]">
                FOR RECRUITERS
              </span>
            </p>
            <h1 className="in d1 m-[14px_0_14px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[64px] tracking-[-2.2px] max-md:text-[44px] max-lg:text-[56px]">
              Is this certificate real?
            </h1>
            <p className="in d2 m-[0_auto_30px] max-w-[560px] text-[16px] leading-[1.55] text-[#D8CFBC]">
              Every InteractUp certificate carries a unique verification ID. Enter it to confirm who earned it, for what, and when.
            </p>
            <div className="in d2 flex gap-[10px] p-[8px] rounded-[999px] [background:#1C1D17] [border:1px_solid_#33342C]">
              <input className="[flex:1] min-w-[0] min-h-[56px] p-[0_22px] [border:0] [background:transparent] text-[#FAF4F0] [font:700_20px_ui-monospace,_Menlo,_monospace] tracking-[2px] [outline-offset:4px]" type="text" aria-label="Verification ID" value={vals.idVal} onChange={vals.onId} placeholder="IU-2026-XXXX" />
              <button className="tint inline-flex items-center gap-[6px] min-h-[56px] p-[0_28px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.check}>
                Verify
              </button>
            </div>
            <p className="in d3 m-[14px_0_0] text-[14px] text-[#8F8B7C]">
              Preview: try the sample ID{" "}
              <button className="[border:0] [background:transparent] text-[#5b7cff] [font:700_14px_ui-monospace,_Menlo,_monospace] [text-decoration-line:underline] cursor-pointer" type="button" onClick={vals.fillSample} style={{ fontWeight: "700" }}>
                IU-2026-0001
              </button>
            </p>
          </section>
          <section className="max-w-[820px] m-[0_auto] p-[10px_24px_60px] min-h-[120px] relative">
            {vals.found ? (
              <>
                <div className="relative">
                  <div className="absolute left-[50%] top-[50%] w-[0] h-[0] pointer-events-none" aria-hidden="true">
                    <span className="rg absolute left-[-300px] top-[-300px] w-[600px] h-[600px] rounded-[50%] [border:1px_solid_rgba(250,244,240,0.16)]" />
                    <span className="rg [animation-delay:.1s] absolute left-[-420px] top-[-420px] w-[840px] h-[840px] rounded-[50%] [border:1px_solid_rgba(250,244,240,0.10)]" />
                    <span className="rg [animation-delay:.2s] absolute left-[-540px] top-[-540px] w-[1080px] h-[1080px] rounded-[50%] [border:1px_solid_rgba(91,124,255,0.18)]" />
                  </div>
                  <div className={`${vals.resClass ?? ''} relative z-[1] p-[44px] rounded-[10px] [background:#FAF4F0] text-[#11120D] [outline:1px_solid_#DACBC1] [outline-offset:-14px] text-center max-md:p-[24px]`}>
                    <p className="m-0 text-[11px] font-bold tracking-[2px] text-[#5A574C]">
                      INTERACTUP · CERTIFICATE OF ACHIEVEMENT
                    </p>
                    <p className="m-[22px_0_4px] text-[14px] text-[#5A574C]">
                      This certifies that
                    </p>
                    <p className="m-[0_0_14px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[44px] max-md:text-[32px]">
                      [Member name]
                    </p>
                    <p className="m-[0_auto] max-w-[480px] text-[16px] leading-[1.55]">
                      won{" "}
                      <strong>
                        {"Impromptu Debates & Stage Presence"}
                      </strong>
                      , reaching streak level{" "}
                      <strong>
                        Bronze 1
                      </strong>
                      .
                    </p>
                    <div className="flex justify-between mt-[30px] [font:600_13px_ui-monospace,_Menlo,_monospace] text-[#5A574C]">
                      <span>
                        Issued [Month Year]
                      </span>
                      <span>
                        ID · IU-2026-0001
                      </span>
                    </div>
                    <span className="stamp absolute right-[30px] top-[24px] p-[10px_14px] [border:3px_solid_#11120D] rounded-[10px] font-black text-[15px] tracking-[2px]">
                      ✓ VERIFIED
                    </span>
                  </div>
                </div>
              </>
            ) : null}
            {vals.missing ? (
              <>
                <div className={`${vals.resClass ?? ''} p-[28px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#33342C]`}>
                  <p className="m-[0_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[24px]">
                    No certificate found for “{vals.shownId}”
                  </p>
                  <p className="m-0 text-[15px] leading-[1.55] text-[#D8CFBC]">
                    Check the ID for typos (it looks like IU-YYYY-XXXX). If it still doesn't match, the certificate may not have been issued by InteractUp.{" "}
                    <SmartLink className="text-[#FAF4F0] font-bold" href="/contact">
                      Contact us
                    </SmartLink>
                    {" "}and we'll check manually.
                  </p>
                </div>
              </>
            ) : null}
          </section>
          <section className="[border-top:1px_solid_#2E2F27]">
            <div className="max-w-[1100px] m-[0_auto] p-[44px_24px_60px] grid grid-cols-[repeat(3,_1fr)] gap-[28px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
              <div>
                <p className="m-[0_0_6px] font-extrabold text-[17px]">
                  Where's the ID?
                </p>
                <p className="m-0 text-[14px] leading-[1.55] text-[#D8CFBC]">
                  At the bottom of every certificate, and on the member's public profile and LinkedIn post.
                </p>
              </div>
              <div>
                <p className="m-[0_0_6px] font-extrabold text-[17px]">
                  What it confirms
                </p>
                <p className="m-0 text-[14px] leading-[1.55] text-[#D8CFBC]">
                  The member's name, the competition or programme, the level reached and the issue date.
                </p>
              </div>
              <div>
                <p className="m-[0_0_6px] font-extrabold text-[17px]">
                  How they're earned
                </p>
                <p className="m-0 text-[14px] leading-[1.55] text-[#D8CFBC]">
                  By winning competitions and climbing the{" "}
                  <SmartLink className="text-[#FAF4F0] font-bold" href="/streak-ladder">
                    streak ladder
                  </SmartLink>
                  .
                </p>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }
}
