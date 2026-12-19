import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Footer from '../components/Footer.jsx';
import Nav from '../components/Nav.jsx';
import PhoneInput from '../components/PhoneInput.jsx';
import { phoneError, emailError, toE164, PHONE_PLACEHOLDER } from '../lib/phone.js';
import { withAuth, checkRegistration, sendEmailCode, verifyEmailCode } from '../lib/auth.jsx';
import { NOT_CONNECTED_MESSAGE } from '../lib/supabase.js';
import { isSafePath } from '../lib/returnPath.js';
import css from '../styles/Login.css?inline';

export const title = "InteractUp – Log in";

/*
  Log-in methods. WhatsApp codes need a paid WhatsApp provider (e.g. Twilio or MSG91),
  so only email is switched on. Set WHATSAPP_LOGIN to true once a provider is connected;
  the WhatsApp tab and number field below are kept ready for that.
*/
const WHATSAPP_LOGIN = false;
const NO_ACCOUNT = "We couldn't find an account with this email. New here? Create your account below.";

class Login extends React.Component {
  state = {};

  constructor(props) { super(props); this.state = { view: 'id', method: 'email', email: '', phone: '', error: '', code: '', codeError: '', busy: false }; }
  componentDidMount() { this.afterLogin(); }
  componentDidUpdate() { this.afterLogin(); }
  /**
   * Once logged in: a student who hasn't finished registering goes to the Join form;
   * one with programs waiting in their basket goes back to it; everyone else sees the dashboard.
   */
  afterLogin() {
    const { auth, navigate, location } = this.props;
    if (!auth.ready || !auth.session || this.redirected) return;
    let draft = null;
    try { draft = JSON.parse(window.localStorage.getItem('iu-apply') || 'null'); } catch (e) { /* ignore */ }
    const hasBasket = !!(draft && Array.isArray(draft.picks) && draft.picks.length);
    const from = location.state && location.state.from;
    if (!auth.profile || (this.justLoggedIn && (hasBasket || (isSafePath(from) && from.split(/[?#]/)[0] === '/join')))) {
      this.redirected = true;
      navigate('/join', { replace: true, state: from && from.split(/[?#]/)[0] !== '/join' ? { from } : undefined });
    }
  }
  /** Validate, check there's an account, then email a 6-digit code. */
  async sendCode() {
    const { method, email, phone, busy } = this.state;
    if (busy) return;
    const error = method === 'email' ? emailError(email) : phoneError(phone);
    if (error) { this.setState({ error }); return; }
    if (!this.props.auth.configured) { this.setState({ error: NOT_CONNECTED_MESSAGE }); return; }
    const to = email.trim();
    this.setState({ busy: true, error: '' });
    try {
      const { emailTaken } = await checkRegistration(to, '');
      if (!emailTaken) { this.setState({ busy: false, error: NO_ACCOUNT }); return; }
      await sendEmailCode(to, { createAccount: false });
      this.otpTarget = { channel: 'email', to };
      this.setState({ busy: false, view: 'code', email: to, code: '', codeError: '' });
    } catch (e) {
      this.setState({ busy: false, error: e.message });
    }
  }
  async verifyCode() {
    const { code, busy } = this.state;
    if (busy) return;
    if (!/^\d{6}$/.test(code)) { this.setState({ codeError: 'Enter the 6-digit code from the email.' }); return; }
    this.setState({ busy: true, codeError: '' });
    try {
      await verifyEmailCode(this.otpTarget.to, code);
      this.justLoggedIn = true;
      await this.props.auth.refresh();
      this.setState({ busy: false, view: 'id', code: '' });
    } catch (e) {
      this.setState({ busy: false, codeError: e.message });
    }
  }
  renderVals() {
    const { view, method, email, phone, error, code, codeError, busy } = this.state;
    const { auth } = this.props;
    const signedIn = !!(auth.session && auth.profile);
    const first = signedIn ? auth.profile.full_name.split(' ')[0] : '';
    const methods = [['email', 'Email'], ['whatsapp', 'WhatsApp']].filter(([k]) => k === 'email' || WHATSAPP_LOGIN);
    return {
      showLogin: !signedIn && auth.ready, showDash: signedIn, stepId: view === 'id', stepCode: view === 'code', checking: !auth.ready,
      showMethods: methods.length > 1,
      methods: methods.map(([k, label]) => ({ label, on: String(k === method), pick: () => this.setState({ method: k, error: '' }), bg: k === method ? '#FAF4F0' : 'transparent', fg: k === method ? '#11120D' : '#FAF4F0' })),
      fieldLabel: method === 'email' ? 'Email' : 'WhatsApp number', fieldType: method === 'email' ? 'email' : 'tel', fieldHint: method === 'email' ? 'you@example.com' : PHONE_PLACEHOLDER, isPhone: method === 'whatsapp', email, phone, error, busy,
      setEmail: (e) => this.setState({ email: e.target.value, error: '' }), setPhone: (d) => this.setState({ phone: d, error: '' }), channel: method === 'email' ? 'email' : 'WhatsApp',
      code, codeError, setCode: (e) => this.setState({ code: e.target.value.replace(/\D/g, '').slice(0, 6), codeError: '' }),
      sendCode: () => this.sendCode(), verifyCode: () => this.verifyCode(), backToId: () => this.setState({ view: 'id', code: '', codeError: '' }),
      logout: () => { this.redirected = false; this.justLoggedIn = false; auth.signOut(); },
      welcome: 'Welcome back, ' + first + '.'
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Login" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif]">
          <Nav active="" />
          {vals.showLogin ? (
            <>
              <section className="grid grid-cols-[1.1fr_1fr] min-h-[780px] max-md:min-h-0 max-md:grid-cols-1">
                <div className="relative p-[16px] max-md:min-h-[400px] max-md:p-[12px]">
                  <div className="absolute inset-[16px] max-md:inset-[12px] rounded-[28px] overflow-hidden [background:#24251E]">
                    <img className="block w-full h-full object-cover [object-position:50%_60%]" src="/img/members-after-session.jpg" alt="InteractUp members chatting outside a college building after a session" />
                  </div>
                  <div className="in absolute left-[44px] bottom-[44px] right-[44px] max-md:left-[32px] max-md:right-[32px] max-md:bottom-[32px] max-w-[460px] text-[#FAF4F0]">
                    <p className="m-[0_0_12px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[32px] leading-[1.1] text-[#FFFFFF] [text-shadow:0_2px_18px_rgba(0,0,0,.6)]">
                      Your space for applications, sessions and certificates.
                    </p>
                    <ul className="m-0 p-0 [list-style:none] grid grid-cols-[1fr_1fr] gap-[6px_14px] text-[15px] font-semibold text-[#F1E6DF] [text-shadow:0_1px_10px_rgba(0,0,0,.6)] max-md:grid-cols-1">
                      <li>
                        ✓ Track applications
                      </li>
                      <li>
                        ✓ Upcoming sessions
                      </li>
                      <li>
                        ✓ Verified certificates
                      </li>
                      <li>
                        ✓ Streaks that pause
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="relative flex items-center justify-center p-[48px] max-md:p-[36px_20px_56px] [background:radial-gradient(560px_circle_at_60%_40%,_rgba(91,124,255,0.10),_rgba(91,124,255,0)_70%),_radial-gradient(400px_circle_at_30%_80%,_rgba(255,251,244,0.04),_rgba(255,251,244,0)_70%)]">
                  <div className="w-full max-w-[420px]">
                    {vals.stepId ? (
                      <>
                        <div className="sw">
                          <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[48px] tracking-[-1.6px] max-md:text-[32px]">
                            Welcome{" "}
                            <span className="text-[#5B7CFF]">
                              back.
                            </span>
                          </h1>
                          <p className="m-[10px_0_26px] text-[15px] leading-[1.55] text-[#D8CFBC]">
                            {vals.showMethods ? 'Log in with the email or WhatsApp number you registered with. No password needed.' : 'Log in with the email you registered with. No password needed.'}
                          </p>
                          {vals.showMethods ? <div className="inline-flex gap-[4px] p-[4px] rounded-[999px] [border:1px_solid_#2E2F27] mb-[18px]" role="tablist" aria-label="Log in with">
                            {(vals.methods || []).map((m, $index) => (
                              <React.Fragment key={$index}>
                                <button className="min-h-[38px] p-[0_18px] [border:0] rounded-[999px] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" role="tab" aria-selected={m.on} onClick={m.pick} style={{ background: m.bg, color: m.fg }}>
                                  {m.label}
                                </button>
                              </React.Fragment>
                            ))}
                          </div> : null}
                          <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                            {vals.fieldLabel}
                            {vals.isPhone ? (
                              <PhoneInput className="min-h-[56px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" placeholder={vals.fieldHint} digits={vals.phone} onDigits={vals.setPhone} aria-invalid={!!vals.error} aria-describedby={vals.error ? 'login-err' : undefined} style={vals.error ? { borderColor: '#FF6B6B' } : undefined} />
                            ) : (
                              <input className="min-h-[56px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type={vals.fieldType} autoComplete="email" placeholder={vals.fieldHint} value={vals.email} onChange={vals.setEmail} onKeyDown={(e) => { if (e.key === 'Enter') vals.sendCode(); }} aria-invalid={!!vals.error} aria-describedby={vals.error ? 'login-err' : undefined} style={vals.error ? { borderColor: '#FF6B6B' } : undefined} />
                            )}
                          </label>
                          {vals.error ? <p id="login-err" className="m-[8px_0_0] text-[13px] leading-[1.4] font-semibold text-[#FF6B6B]" role="alert">{vals.error}</p> : null}
                          <button className="tint mt-[18px] w-full inline-flex items-center justify-center gap-[6px] min-h-[56px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.sendCode} disabled={vals.busy}>
                            {vals.busy ? 'Please wait…' : 'Send me a one-time code'}
                          </button>
                          <p className="m-[22px_0_0] text-[14px] text-[#8F8B7C]">
                            New here?{" "}
                            <SmartLink className="font-bold text-[rgb(91,_124,_255)]" href="/join">
                              Create your account
                            </SmartLink>
                          </p>
                        </div>
                      </>
                    ) : null}
                    {vals.stepCode ? (
                      <>
                        <div className="sw">
                          <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[44px] tracking-[-1.4px] max-md:text-[32px]">
                            Check your{" "}{vals.channel}
                          </h1>
                          <p className="m-[10px_0_24px] text-[15px] text-[#D8CFBC]">
                            Enter the 6-digit code we just sent to{" "}<strong className="text-[#FAF4F0] [overflow-wrap:anywhere]">{vals.email}</strong>.
                          </p>
                          <label className="block text-[13px] font-semibold text-[#D8CFBC]">
                            One-time code{" "}
                            <input className="block w-full box-border mt-[8px] min-h-[72px] p-[0_20px] rounded-[16px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [font:800_34px_ui-monospace,_Menlo,_monospace] tracking-[18px] text-center" type="text" inputMode="numeric" maxLength="6" autoComplete="one-time-code" placeholder="••••••" value={vals.code} onChange={vals.setCode} onKeyDown={(e) => { if (e.key === 'Enter') vals.verifyCode(); }} aria-invalid={!!vals.codeError} aria-describedby={vals.codeError ? 'login-code-err' : undefined} style={vals.codeError ? { borderColor: '#FF6B6B' } : undefined} />
                          </label>
                          {vals.codeError ? <p id="login-code-err" className="m-[8px_0_0] text-[13px] leading-[1.4] font-semibold text-[#FF6B6B]" role="alert">{vals.codeError}</p> : null}
                          <button className="tint mt-[18px] w-full inline-flex items-center justify-center gap-[6px] min-h-[56px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] [font:800_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.verifyCode} disabled={vals.busy}>
                            {vals.busy ? 'Please wait…' : 'Log in'}
                          </button>
                          <button className="mt-[10px] w-full min-h-[44px] [border:0] [background:transparent] text-[#D8CFBC] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.backToId}>
                            ← Use a different{" "}{vals.channel}
                          </button>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              </section>
            </>
          ) : null}
          {vals.showDash ? (
            <>
              <section className="max-w-[1240px] m-[0_auto] p-[40px_48px_72px] max-md:px-[20px]">
                <div className="in flex flex-wrap items-end justify-between gap-[16px] mb-[26px]">
                  <div>
                    <p className="m-0 text-[12px] font-bold tracking-[1.6px] text-[#8F8B7C]">
                      MEMBER DASHBOARD
                    </p>
                    <h1 className="m-[10px_0_0] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[50px] tracking-[-1.6px] max-md:text-[38px]">
                      {vals.welcome}
                    </h1>
                  </div>
                  <div className="flex gap-[10px]">
                    <SmartLink className="tint inline-flex items-center p-[13px_22px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[14px]" href="/programs">
                      + Join another program
                    </SmartLink>
                    <button className="tint-c min-h-[46px] p-[0_18px] rounded-[999px] [border:0] [background:rgba(241,230,223,0.14)] text-[#F1E6DF] [font:800_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.logout}>
                      Log out
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[2fr_1fr_1fr_1.3fr] gap-[14px] max-lg:grid-cols-[repeat(2,_minmax(0,_1fr))] max-md:grid-cols-1">
                  <div className="in d1 p-[24px] rounded-[20px] [background:#F1E6DF] text-[#11120D]">
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#5A574C]">
                      STREAK LEVEL
                    </p>
                    <p className="m-[8px_0_14px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[36px]">
                      Not started
                    </p>
                    <div className="h-[8px] rounded-[99px] [background:#DACBC1] overflow-hidden">
                      <div className="bar w-[0%] h-full rounded-[99px] [background:#11120D]" />
                    </div>
                    <p className="m-[10px_0_0] text-[13px] text-[#5A574C]">
                      No competitions yet · losses pause, never reset
                    </p>
                  </div>
                  <div className="in d2 lift p-[24px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27]">
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#8F8B7C]">
                      PROGRAMS
                    </p>
                    <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[44px] max-md:text-[32px]">
                      0
                    </p>
                    <p className="m-0 text-[13px] text-[#D8CFBC]">
                      No applications yet
                    </p>
                  </div>
                  <div className="in d2 lift p-[24px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27]">
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#8F8B7C]">
                      CERTIFICATES
                    </p>
                    <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[44px] max-md:text-[32px]">
                      0
                    </p>
                    <p className="m-0 text-[13px] text-[#D8CFBC]">
                      Each with a verification ID
                    </p>
                  </div>
                  <div className="in d3 lift p-[24px] rounded-[20px] [background:#565449]">
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#D8CFBC]">
                      NEXT UP
                    </p>
                    <p className="m-[8px_0_6px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[28px]">
                      Nothing yet
                    </p>
                    <p className="m-0 text-[13px] text-[#FAF4F0]">
                      Your sessions will show here
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-[1.4fr_1fr] gap-[14px] mt-[14px] max-md:grid-cols-1">
                  <div className="in d2 p-[24px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27]">
                    <div className="flex justify-between items-center mb-[10px]">
                      <p className="m-0 font-extrabold text-[18px]">
                        My applications
                      </p>
                      <SmartLink className="text-[13px] font-bold text-[#FAF4F0]" href="/join">
                        New application
                      </SmartLink>
                    </div>
                    <div className="flex justify-between items-center gap-[12px] p-[14px_0] [border-top:1px_solid_#2E2F27]">
                      <div>
                        <p className="m-0 font-bold text-[15px]">
                          No applications yet
                        </p>
                        <p className="m-[3px_0_0] text-[13px] text-[#8F8B7C]">
                          Programs you apply to will appear here with their status.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="in d3 p-[24px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27]">
                    <p className="m-[0_0_10px] font-extrabold text-[18px]">
                      Upcoming sessions
                    </p>
                    <div className="flex gap-[14px] items-center p-[12px_0] [border-top:1px_solid_#2E2F27]">
                      <div>
                        <p className="m-0 font-bold text-[15px]">
                          No sessions booked yet
                        </p>
                        <p className="m-[3px_0_0] text-[13px] text-[#8F8B7C]">
                          Sessions for your programs will appear here.
                        </p>
                      </div>
                    </div>
                    <SmartLink className="inline-block mt-[10px] text-[13px] font-bold text-[#FAF4F0]" href="/events">
                      See all events
                    </SmartLink>
                  </div>
                </div>
                <div className="in d4 grid grid-cols-[1.4fr_1fr] gap-[14px] mt-[14px] max-md:grid-cols-1">
                  <div className="lift p-[26px] rounded-[20px] [background:#FAF4F0] text-[#11120D] [border:1px_solid_#DACBC1]">
                    <p className="m-0 text-[11px] font-bold tracking-[1.4px] text-[#5A574C]">
                      CERTIFICATE OF ACHIEVEMENT
                    </p>
                    <p className="m-[8px_0_4px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[26px]">
                      No certificates yet
                    </p>
                    <p className="m-[0_0_16px] [font:600_13px_ui-monospace,_Menlo,_monospace] text-[#5A574C]">
                      ID · —
                    </p>
                    <div className="flex gap-[14px] text-[#5b7cff]">
                      <SmartLink className="text-[14px] font-bold text-[#11120D]" href="/verify">
                        Verify a certificate
                      </SmartLink>
                    </div>
                  </div>
                  <SmartLink className="lift p-[26px] rounded-[20px] [border:1px_dashed_#565449] text-[#FAF4F0] no-underline flex flex-col justify-center gap-[6px]" href="/events">
                    <span className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[22px]">
                      Your next certificate
                    </span>
                    <span className="text-[14px] text-[#D8CFBC]">
                      Win a competition to earn it
                    </span>
                  </SmartLink>
                </div>
              </section>
            </>
          ) : null}
          <Footer />
        </div>
      </>
    );
  }
}

export default withAuth(Login);
